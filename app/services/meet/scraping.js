const axios = require("axios");
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const { sendTextData } = require("../processChat.js");
const { assistantAgent } = require("../automate/utils.js");
const { connectDB } = require("../../controllers/utils");

// ===== FUNCIONES PARA TEMPLATES DINÁMICOS =====

// Guardar template en CouchDB
const saveTemplate = async (userId, template) => {
    try {
        const dbTemplates = await connectDB(`db_${userId}_templates`);
        
        // Si el template ya existe, actualizarlo
        if (template._id) {
            const existingTemplate = await dbTemplates.get(template._id);
            template._rev = existingTemplate._rev;
            template.updatedAt = new Date().toISOString();
        } else {
            template.createdAt = new Date().toISOString();
            template.updatedAt = new Date().toISOString();
        }
        
        const result = await dbTemplates.insert(template);
        return {
            success: true,
            template: { ...template, _id: result.id, _rev: result.rev }
        };
    } catch (error) {
        console.error('Error saving template:', error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Cargar templates del usuario
const loadTemplates = async (userId) => {
    try {
        const dbTemplates = await connectDB(`db_${userId}_templates`);
        const result = await dbTemplates.list({ include_docs: true });
        
        const templates = result.rows
            .map(row => row.doc)
            .filter(doc => doc && doc.type === 'scraping_template')
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
        
        return {
            success: true,
            templates
        };
    } catch (error) {
        console.error('Error loading templates:', error);
        return {
            success: false,
            error: error.message,
            templates: []
        };
    }
};

// Cargar template específico
const loadTemplate = async (userId, templateId) => {
    try {
        const dbTemplates = await connectDB(`db_${userId}_templates`);
        const template = await dbTemplates.get(templateId);
        
        return {
            success: true,
            template
        };
    } catch (error) {
        console.error('Error loading template:', error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Eliminar template
const deleteTemplate = async (userId, templateId) => {
    try {
        const dbTemplates = await connectDB(`db_${userId}_templates`);
        const template = await dbTemplates.get(templateId);
        await dbTemplates.destroy(templateId, template._rev);
        
        return {
            success: true
        };
    } catch (error) {
        console.error('Error deleting template:', error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Ejecutar template de scraping
const executeTemplate = async ({
    res,
    token,
    template,
    userId,
    agentId,
    chatId,
    conf
}) => {
    try {
        await sendTextData({
            res,
            data: {
                text: "🚀 Iniciando ejecución del template de scraping...",
                status: "executing"
            },
            type: 'scraping',
            conf
        });

        const results = [];
        const startTime = Date.now();

        // Configurar browser
        const browser = await chromium.launch({
            headless: true,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--disable-gpu'
            ]
        });

        const page = await browser.newPage();
        await page.setViewportSize({ width: 1920, height: 1080 });

        // Ejecutar pasos del template
        for (let i = 0; i < template.steps.length; i++) {
            const step = template.steps[i];
            
            await sendTextData({
                res,
                data: {
                    text: `📋 Ejecutando paso ${i + 1}/${template.steps.length}: ${step.name}`,
                    status: "step_progress",
                    currentStep: i + 1,
                    totalSteps: template.steps.length
                },
                type: 'scraping',
                conf
            });

            try {
                const stepResult = await executeStep(page, step, template.selectors);
                results.push({
                    stepId: step.id,
                    stepName: step.name,
                    success: true,
                    result: stepResult,
                    timestamp: new Date().toISOString()
                });
            } catch (stepError) {
                results.push({
                    stepId: step.id,
                    stepName: step.name,
                    success: false,
                    error: stepError.message,
                    timestamp: new Date().toISOString()
                });
            }
        }

        await browser.close();

        const executionTime = (Date.now() - startTime) / 1000;

        // Guardar resultados en la base de datos
        const dbChat = await connectDB(`db_${userId}_chat`);
        let chat = await dbChat.get(chatId);
        
        if (!chat.scrapingResults) {
            chat.scrapingResults = [];
        }
        
        const executionResult = {
            id: uuidv4(),
            templateId: template.id,
            templateName: template.name,
            results,
            executionTime,
            timestamp: new Date().toISOString()
        };
        
        chat.scrapingResults.push(executionResult);
        await dbChat.insert(chat);

        await sendTextData({
            res,
            data: {
                text: `✅ Template ejecutado exitosamente en ${executionTime.toFixed(2)}s`,
                results: executionResult,
                status: "completed"
            },
            type: 'scraping-result',
            conf
        });

    } catch (error) {
        console.error('Error executing template:', error);
        await sendTextData({
            res,
            data: {
                text: "❌ Error al ejecutar el template de scraping",
                error: error.message
            },
            type: 'error',
            conf
        });
    }
};

// Ejecutar un paso específico del template
const executeStep = async (page, step, selectors) => {
    switch (step.type) {
        case 'action':
            return await executeAction(page, step, selectors);
        case 'condition':
            return await executeCondition(page, step, selectors);
        case 'loop':
            return await executeLoop(page, step, selectors);
        case 'variable':
            return await executeVariable(page, step, selectors);
        default:
            throw new Error(`Tipo de paso no soportado: ${step.type}`);
    }
};

// Ejecutar acción (click, extract, wait, etc.)
const executeAction = async (page, step, selectors) => {
    const { action, parameters } = step;
    
    switch (action) {
        case 'navigate':
            await page.goto(parameters.url, { waitUntil: 'networkidle' });
            return { message: `Navegado a ${parameters.url}` };
            
        case 'click':
            const selector = selectors.find(s => s.id === parameters.selectorId);
            if (!selector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            await page.click(selector.selector);
            return { message: `Clic en ${selector.name}` };
            
        case 'extract':
            const extractSelector = selectors.find(s => s.id === parameters.selectorId);
            if (!extractSelector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            const text = await page.textContent(extractSelector.selector);
            return { 
                message: `Texto extraído de ${extractSelector.name}`,
                value: text,
                selector: extractSelector.name
            };
            
        case 'wait':
            await page.waitForTimeout(parameters.duration || 1000);
            return { message: `Esperado ${parameters.duration}ms` };
            
        case 'waitForElement':
            const waitSelector = selectors.find(s => s.id === parameters.selectorId);
            if (!waitSelector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            await page.waitForSelector(waitSelector.selector, { timeout: parameters.timeout || 10000 });
            return { message: `Elemento ${waitSelector.name} encontrado` };
            
        case 'type':
            const typeSelector = selectors.find(s => s.id === parameters.selectorId);
            if (!typeSelector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            await page.fill(typeSelector.selector, parameters.text);
            return { message: `Texto escrito en ${typeSelector.name}` };
            
        default:
            throw new Error(`Acción no soportada: ${action}`);
    }
};

// Ejecutar condición
const executeCondition = async (page, step, selectors) => {
    const { condition, parameters } = step;
    
    switch (condition) {
        case 'elementExists':
            const selector = selectors.find(s => s.id === parameters.selectorId);
            if (!selector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            const exists = await page.$(selector.selector) !== null;
            return { 
                message: `Condición verificada: ${selector.name} ${exists ? 'existe' : 'no existe'}`,
                result: exists
            };
            
        case 'textContains':
            const textSelector = selectors.find(s => s.id === parameters.selectorId);
            if (!textSelector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            const text = await page.textContent(textSelector.selector);
            const contains = text.includes(parameters.text);
            return { 
                message: `Condición verificada: ${textSelector.name} ${contains ? 'contiene' : 'no contiene'} "${parameters.text}"`,
                result: contains
            };
            
        case 'custom':
            // Ejecutar condición personalizada usando NLP
            const customResult = await evaluateCustomCondition(page, parameters.prompt, selectors);
            return {
                message: `Condición personalizada evaluada`,
                result: customResult
            };
            
        default:
            throw new Error(`Condición no soportada: ${condition}`);
    }
};

// Ejecutar bucle
const executeLoop = async (page, step, selectors) => {
    const { loopType, parameters, steps } = step;
    
    switch (loopType) {
        case 'forEach':
            const selector = selectors.find(s => s.id === parameters.selectorId);
            if (!selector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            const elements = await page.$$(selector.selector);
            const results = [];
            
            for (let i = 0; i < elements.length; i++) {
                const elementResult = await executeStepsOnElement(page, steps, elements[i], selectors);
                results.push(elementResult);
            }
            
            return {
                message: `Bucle ejecutado en ${elements.length} elementos`,
                results
            };
            
        case 'while':
            let iterations = 0;
            const maxIterations = parameters.maxIterations || 100;
            
            while (iterations < maxIterations) {
                const conditionResult = await executeCondition(page, parameters.condition, selectors);
                if (!conditionResult.result) break;
                
                await executeStepsOnElement(page, steps, null, selectors);
                iterations++;
            }
            
            return {
                message: `Bucle while ejecutado ${iterations} veces`,
                iterations
            };
            
        default:
            throw new Error(`Tipo de bucle no soportado: ${loopType}`);
    }
};

// Ejecutar variable
const executeVariable = async (page, step, selectors) => {
    const { variableType, parameters } = step;
    
    switch (variableType) {
        case 'extract':
            const selector = selectors.find(s => s.id === parameters.selectorId);
            if (!selector) throw new Error(`Selector no encontrado: ${parameters.selectorId}`);
            
            const value = await page.textContent(selector.selector);
            return {
                message: `Variable extraída: ${parameters.variableName} = "${value}"`,
                variableName: parameters.variableName,
                value
            };
            
        case 'set':
            return {
                message: `Variable establecida: ${parameters.variableName} = "${parameters.value}"`,
                variableName: parameters.variableName,
                value: parameters.value
            };
            
        default:
            throw new Error(`Tipo de variable no soportado: ${variableType}`);
    }
};

// Ejecutar pasos en un elemento específico
const executeStepsOnElement = async (page, steps, element, selectors) => {
    const results = [];
    
    for (const step of steps) {
        try {
            // Si tenemos un elemento específico, usarlo en lugar de buscar en toda la página
            if (element) {
                const result = await executeStepOnElement(element, step, selectors);
                results.push(result);
            } else {
                const result = await executeStep(page, step, selectors);
                results.push(result);
            }
        } catch (error) {
            results.push({
                stepId: step.id,
                success: false,
                error: error.message
            });
        }
    }
    
    return results;
};

// Ejecutar paso en un elemento específico
const executeStepOnElement = async (element, step, selectors) => {
    const { action, parameters } = step;
    
    switch (action) {
        case 'click':
            await element.click();
            return { message: 'Clic en elemento' };
            
        case 'extract':
            const text = await element.textContent();
            return { 
                message: 'Texto extraído del elemento',
                value: text
            };
            
        case 'type':
            await element.fill(parameters.text);
            return { message: `Texto escrito: "${parameters.text}"` };
            
        default:
            throw new Error(`Acción no soportada en elemento: ${action}`);
    }
};

// Evaluar condición personalizada usando NLP
const evaluateCustomCondition = async (page, prompt, selectors) => {
    try {
        // Extraer información de la página
        const pageInfo = await page.evaluate(() => {
            return {
                title: document.title,
                url: window.location.href,
                text: document.body.innerText.substring(0, 1000) // Primeros 1000 caracteres
            };
        });
        
        // Aquí podrías usar un modelo de NLP para evaluar la condición
        // Por ahora, simulamos una evaluación básica
        const conditionMet = prompt.toLowerCase().includes('existe') || 
                           prompt.toLowerCase().includes('visible') ||
                           prompt.toLowerCase().includes('presente');
        
        return conditionMet;
    } catch (error) {
        console.error('Error evaluating custom condition:', error);
        return false;
    }
};

// Función para generar UUID (si no tienes uuid instalado)
const uuidv4 = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

// ===== FUNCIONES EXISTENTES MODIFICADAS =====

const meetScraping = async ({
    res,
    token,
    prompt,
    type,
    conf
}) => {
    try {
        const {
            userId,
            agentId,
            chatId,
            scrapId
        } = conf;

        console.log('meetScraping - conf', scrapId)

        
        // Conectar a la base de datos del chat
        const dbChat = await connectDB(`db_${userId}_chat`);
        let chat = await dbChat.get(chatId);

        if (!chat) {
            return false;
        }

        console.log('meetScraping - chat', chat)

        // Inicializar el estado de scraping si no existe
        if (!chat.scrapingState) {
            chat.scrapingState = {
                step: 'initial',
                websiteUrl: null,
                websiteScreenshot: null,
                websitePdf: null,
                userScreenshot: null,
                userText: null,
                matchedComponent: null,
                extractedData: {},
                templates: [],
                currentTemplate: null
            };
            await dbChat.insert(chat);
        }

        const currentState = chat.scrapingState;

        // Paso 1: Si es el inicio, usar assistantAgent para pedir la URL
        if (currentState.step === 'initial') {
            await assistantAgent({
                res,
                token,
                prompt: "Necesito que me proporciones la URL de la página web que quieres que analice. Una vez que tenga la URL, podré hacer una captura de pantalla y extraer información para compararla con lo que me envíes después.",
                agent: {
                    tone: 70,
                    answer: 60,
                    formality: 60,
                    presicion: 80
                },
                userId,
                agentId,
                chatId,
                scrapId,
                data: {
                    websiteUrl: {
                        description: "¿Cuál es la URL de la página web que quieres analizar?",
                        type: "url",
                        required: true
                    }
                }
            });

            return;
        }

        // Paso 2: Si tenemos URL pero no screenshot, hacer scraping
        if (currentState.websiteUrl && !currentState.websiteScreenshot) {
            await performWebScraping({
                res,
                token,
                websiteUrl: currentState.websiteUrl,
                userId,
                agentId,
                chatId,
                conf
            });
            return;
        }

        // Paso 3: Si tenemos screenshot pero no datos del usuario, pedir información
        if (currentState.websiteScreenshot && !currentState.userScreenshot) {
            const userData = {
                userScreenshot: {
                    description: "Envía una captura de pantalla del elemento o sección que quieres que identifique en la página web",
                    type: "image",
                    required: true
                },
                userText: {
                    description: "Describe qué información o elemento específico estás buscando en la página",
                    type: "text",
                    required: true
                }
            };

            await assistantAgent({
                res,
                token,
                prompt: "Perfecto, ya tengo la captura de la página web. Ahora necesito que me envíes una captura de pantalla del elemento específico que quieres que identifique, junto con una descripción de lo que buscas.",
                agent: {
                    tone: 60,
                    answer: 70,
                    formality: 50,
                    presicion: 75
                },
                userId,
                agentId,
                chatId,
                scrapId,
                data: userData
            });
            return;
        }

        // Paso 4: Si tenemos todo, comparar y extraer información
        if (currentState.websiteScreenshot && currentState.userScreenshot && currentState.userText) {
            await compareAndExtract({
                res,
                token,
                websiteScreenshot: currentState.websiteScreenshot,
                userScreenshot: currentState.userScreenshot,
                userText: currentState.userText,
                websiteUrl: currentState.websiteUrl,
                userId,
                agentId,
                chatId,
                conf
            });
            return;
        }

    } catch (error) {
        console.error('Error in meetScraping:', error);
        await sendTextData({
            res,
            data: {
                text: "Lo siento, hubo un error durante el proceso de scraping. Por favor, intenta de nuevo.",
                error: error.message
            },
            type: 'scraping',
            conf: {
                userId: conf.userId,
                agentId: conf.agentId,
                chatId: conf.chatId
            }
        });
    }
};

// Función para realizar web scraping
const performWebScraping = async ({
    res,
    token,
    websiteUrl,
    userId,
    agentId,
    chatId,
    conf
}) => {
    try {
        await sendTextData({
            res,
            data: {
                text: "🔄 Iniciando análisis de la página web...",
                status: "scraping"
            },
            type: 'scraping',
            conf
        });

        // Configuración para entornos Linux sin interfaz gráfica
        const browser = await chromium.launch({
            headless: true,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--disable-gpu'
            ]
        });

        const page = await browser.newPage();
        
        // Configurar viewport para captura consistente
        await page.setViewportSize({ width: 1920, height: 1080 });
        
        // Navegar a la página
        await page.goto(websiteUrl, { waitUntil: 'networkidle' });

        // Tomar screenshot
        const screenshotBuffer = await page.screenshot({ 
            fullPage: true,
            type: 'png'
        });
        const screenshotBase64 = screenshotBuffer.toString('base64');

        // Generar PDF
        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true
        });
        const pdfBase64 = pdfBuffer.toString('base64');
        console.log('performWebScraping - pdfBase64', pdfBase64)

        // Extraer información básica de la página
        const pageInfo = await page.evaluate(() => {
            return {
                title: document.title,
                description: document.querySelector('meta[name="description"]')?.content || '',
                url: window.location.href,
                elements: {
                    buttons: document.querySelectorAll('button, input[type="button"], input[type="submit"], a.btn').length,
                    forms: document.querySelectorAll('form').length,
                    images: document.querySelectorAll('img').length,
                    links: document.querySelectorAll('a').length
                }
            };
        });

        await browser.close();

        // Actualizar estado en la base de datos
        const dbChat = await connectDB(`db_${userId}_chat`);
        let chat = await dbChat.get(chatId);
        
        chat.scrapingState = {
            ...chat.scrapingState,
            step: 'scraped',
            websiteScreenshot: screenshotBase64,
            websitePdf: pdfBase64,
            pageInfo: pageInfo
        };
        
        await dbChat.insert(chat);

        await sendTextData({
            res,
            data: {
                text: "✅ Análisis completado. He capturado la página web y estoy listo para recibir tu captura de pantalla específica.",
                screenshot: screenshotBase64,
                pageInfo: pageInfo,
                status: "ready"
            },
            type: 'scraping',
            conf
        });

    } catch (error) {
        console.error('Error in performWebScraping:', error);
        await sendTextData({
            res,
            data: {
                text: "❌ Error al analizar la página web. Verifica que la URL sea correcta y accesible.",
                error: error.message
            },
            type: 'scraping',
            conf
        });
    }
};

// Función para comparar imágenes y extraer información
const compareAndExtract = async ({
    res,
    token,
    websiteScreenshot,
    userScreenshot,
    userText,
    websiteUrl,
    userId,
    agentId,
    chatId,
    conf
}) => {
    try {
        await sendTextData({
            res,
            data: {
                text: "🔍 Analizando y comparando las imágenes...",
                status: "analyzing"
            },
            type: 'status',
            conf
        });

        // Usar GPT-4o-mini para comparar las imágenes
        const comparisonPrompt = `
        Analiza estas dos imágenes y responde en formato JSON:

        IMAGEN 1: Captura completa de la página web
        IMAGEN 2: Captura específica del usuario

        TEXTO DEL USUARIO: "${userText}"

        TAREA:
        1. Compara las dos imágenes para identificar si el elemento de la imagen 2 existe en la imagen 1
        2. Si existe, identifica:
           - Tipo de elemento (botón, enlace, texto, imagen, formulario, etc.)
           - Texto visible del elemento
           - Posición aproximada en la página
           - URL del elemento si es un enlace
           - Cualquier información adicional relevante
        3. Si no existe, indica por qué no se encuentra

        Responde en este formato JSON:
        {
          "match": true/false,
          "elementType": "tipo_de_elemento",
          "elementText": "texto_del_elemento",
          "position": "posición_aproximada",
          "url": "url_si_es_enlace",
          "confidence": 0-10,
          "explanation": "explicación_detallada",
          "additionalInfo": "información_adicional"
        }
        `;

        const comparisonResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
            model: "gpt-4o-mini",
            max_tokens: 1000,
            messages: [
                {
                    role: 'user',
                    content: [
                        {
                            type: 'text',
                            text: comparisonPrompt
                        },
                        {
                            type: 'image_url',
                            image_url: {
                                url: `data:image/png;base64,${websiteScreenshot}`
                            }
                        },
                        {
                            type: 'image_url',
                            image_url: {
                                url: `data:image/png;base64,${userScreenshot}`
                            }
                        }
                    ]
                }
            ]
        }, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            }
        });

        let comparisonResult;
        try {
            const responseText = comparisonResponse.data.choices[0].message.content;
            comparisonResult = JSON.parse(responseText);
        } catch (parseError) {
            console.error('Error parsing comparison result:', parseError);
            comparisonResult = {
                match: false,
                explanation: "Error al procesar la comparación de imágenes"
            };
        }

        // Actualizar estado en la base de datos
        const dbChat = await connectDB(`db_${userId}_chat`);
        let chat = await dbChat.get(chatId);
        
        chat.scrapingState = {
            ...chat.scrapingState,
            step: 'completed',
            matchedComponent: comparisonResult,
            extractedData: {
                websiteUrl: websiteUrl,
                userText: userText,
                comparison: comparisonResult,
                timestamp: new Date().toISOString()
            }
        };
        
        await dbChat.insert(chat);

        // Enviar resultado
        await sendTextData({
            res,
            data: {
                text: comparisonResult.match 
                    ? `✅ Elemento encontrado: ${comparisonResult.elementText || comparisonResult.elementType}`
                    : "❌ No se encontró el elemento especificado en la página web",
                comparison: comparisonResult,
                websiteUrl: websiteUrl,
                status: "completed"
            },
            type: 'comparison-result',
            conf
        });

    } catch (error) {
        console.error('Error in compareAndExtract:', error);
        await sendTextData({
            res,
            data: {
                text: "❌ Error al comparar las imágenes. Por favor, intenta de nuevo.",
                error: error.message
            },
            type: 'error',
            conf
        });
    }
};

// Función para procesar respuestas del assistantAgent
const processScrapingResponse = async ({
    res,
    token,
    prompt,
    conf,
    chat
}) => {
    try {
        const currentState = chat.scrapingState;

        // Procesar respuesta según el paso actual
        if (currentState.step === 'initial' && !currentState.websiteUrl) {
            // Extraer URL de la respuesta
            const urlMatch = prompt.match(/https?:\/\/[^\s]+/);
            if (urlMatch) {
                const websiteUrl = urlMatch[0];
                
                // Actualizar estado
                const dbChat = await connectDB(`db_${conf.userId}_chat`);
                chat.scrapingState.websiteUrl = websiteUrl;
                chat.scrapingState.step = 'url_received';
                await dbChat.insert(chat);

                // Continuar con el scraping
                await performWebScraping({
                    res,
                    token,
                    websiteUrl,
                    userId: conf.userId,
                    agentId: conf.agentId,
                    chatId: conf.chatId,
                    conf
                });
            }
        } else if (currentState.step === 'scraped' && !currentState.userScreenshot) {
            // Procesar captura de pantalla del usuario
            // Aquí se procesaría la imagen enviada por el usuario
            // Por ahora, asumimos que se envía como base64 en el prompt
            
            const dbChat = await connectDB(`db_${conf.userId}_chat`);
            chat.scrapingState.userScreenshot = prompt; // Asumiendo que es base64
            chat.scrapingState.userText = prompt; // Aquí debería ser el texto descriptivo
            await dbChat.insert(chat);

            // Continuar con la comparación
            await compareAndExtract({
                res,
                token,
                websiteScreenshot: currentState.websiteScreenshot,
                userScreenshot: prompt,
                userText: prompt,
                websiteUrl: currentState.websiteUrl,
                userId: conf.userId,
                agentId: conf.agentId,
                chatId: conf.chatId,
                conf
            });
        }

    } catch (error) {
        console.error('Error in processScrapingResponse:', error);
        await sendTextData({
            res,
            data: {
                text: "❌ Error al procesar la respuesta. Por favor, intenta de nuevo.",
                error: error.message
            },
            type: 'error',
            conf
        });
    }
};

// Función para reiniciar el estado de scraping
const resetScrapingState = async (userId, chatId) => {
    try {
        const dbChat = await connectDB(`db_${userId}_chat`);
        let chat = await dbChat.get(chatId);
        
        if (chat) {
            chat.scrapingState = {
                step: 'initial',
                websiteUrl: null,
                websiteScreenshot: null,
                websitePdf: null,
                userScreenshot: null,
                userText: null,
                matchedComponent: null,
                extractedData: {},
                templates: [],
                currentTemplate: null
            };
            await dbChat.insert(chat);
        }
    } catch (error) {
        console.error('Error resetting scraping state:', error);
    }
};

module.exports = {
    meetScraping,
    processScrapingResponse,
    resetScrapingState,
    // Nuevas funciones para templates
    saveTemplate,
    loadTemplates,
    loadTemplate,
    deleteTemplate,
    executeTemplate
};