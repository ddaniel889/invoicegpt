const { default: axios } = require('axios');
const { chromium } = require('playwright');

const { connectDB } = require("../../controllers/utils");

const { extractCodeBlocks } = require("./utils");


const { sendTextData } = require("../processChat");



const scrapApi = async (req, res) => {
    try {
        console.log("scrapApi");
        const user = req.user
        const id = user._id.split("_").pop()
        const token = user.tokenGPT;

        const { web } = JSON.parse(req.body);
        // console.log("web", web);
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

        console.log("page", web);
        await page.goto(web);




        // Extrae todo el texto de la página
        const pageText = await page.evaluate(() => {
            return document.body.innerText;
        });

        // console.log("pageText", pageText);

        // Divide el texto en fragmentos de mínimo 150 caracteres
        const lines = [];
        let currentChunk = '';
        const words = pageText.slice(0, 10000).split(/\s+/);
        
        for (const word of words) {
            if ((currentChunk + ' ' + word).length >= 500) {
                if (currentChunk) {
                    lines.push(currentChunk.trim());
                }
                currentChunk = word;
            } else {
                currentChunk += (currentChunk ? ' ' : '') + word;
            }
        }
        
        // Agregar el último fragmento si no está vacío
        if (currentChunk.trim()) {
            lines.push(currentChunk.trim());
        }
        
        // Si no hay fragmentos, usar el texto completo
        if (lines.length === 0) {
            lines.push(pageText);
        }

        for (const line of lines) {
            // console.log("line", line);
            await sendTextData({
                res,
                text: line,
                type: 'text'
            })
        }

        const systemPrompt = `
        Eres un experto en análisis de APIs. Analiza el siguiente contenido de una página web que contiene documentación de una API y extrae TODA la información disponible.

        CONTENIDO A ANALIZAR:
        ${pageText}

        INSTRUCCIONES:
        1. Identifica TODOS los endpoints disponibles en la documentación
        2. Para cada endpoint, extrae TODA la información disponible
        3. Si falta información, indícalo claramente
        4. Devuelve un JSON estructurado con la siguiente estructura:

        {
          "name": "Nombre de la API",
          "baseUrl": "URL base de la API",
          "version": "Versión de la API",
          "description": "Descripción general de la API"
          "endpoints": [
            {
              "name": "Nombre del endpoint",
              "method": "GET|POST|PUT|DELETE|PATCH",
              "path": "/ruta/completa/del/endpoint",
              "description": "Descripción detallada del endpoint",
              "authentication": "Tipo de autenticación requerida (si aplica)",
              "parameters": {
                "path": [
                  {
                    "name": "nombre_parametro",
                    "type": "string|number|boolean|object|array",
                    "required": true|false,
                    "description": "Descripción del parámetro",
                    "example": "ejemplo_valor"
                  }
                ],
                "query": [
                  {
                    "name": "nombre_parametro",
                    "type": "string|number|boolean|object|array",
                    "required": true|false,
                    "description": "Descripción del parámetro",
                    "example": "ejemplo_valor"
                  }
                ],
                "body": {
                  "type": "object|array",
                  "schema": {
                    "properties": {
                      "campo1": {
                        "type": "string|number|boolean|object|array",
                        "required": true|false,
                        "description": "Descripción del campo",
                        "example": "ejemplo_valor"
                      }
                    }
                  }
                }
              },
              "responses": {
                "200": {
                  "description": "Respuesta exitosa",
                  "schema": {
                    "type": "object|array",
                    "properties": {
                      "campo1": {
                        "type": "string|number|boolean|object|array",
                        "description": "Descripción del campo"
                      }
                    }
                  },
                  "example": {
                    "campo1": "valor_ejemplo"
                  }
                },
                "400": {
                  "description": "Error de validación",
                  "schema": {
                    "type": "object",
                    "properties": {
                      "error": {
                        "type": "string",
                        "description": "Mensaje de error"
                      }
                    }
                  }
                }
              },
              "examples": [
                {
                  "name": "Ejemplo de uso",
                  "request": {
                    "method": "GET",
                    "url": "https://api.ejemplo.com/endpoint",
                    "headers": {
                      "Authorization": "Bearer token"
                    },
                    "body": {
                      "parametro": "valor"
                    }
                  },
                  "response": {
                    "status": 200,
                    "body": {
                      "resultado": "datos"
                    }
                  }
                }
              ]
            }
          ]
        }

        REGLAS IMPORTANTES:
        - NO omitas ningún endpoint que encuentres
        - Si no hay información para un campo, usa null o un objeto vacío
        - Mantén la estructura JSON válida
        - Incluye TODOS los métodos HTTP disponibles para cada endpoint
        - Extrae TODOS los parámetros (path, query, body) disponibles
        - Incluye TODAS las respuestas posibles (200, 400, 401, 403, 404, 500, etc.)
        - Si hay ejemplos de código, inclúyelos en el campo "examples"
        - Si hay información de autenticación, inclúyela
        - Si hay rate limits o límites de uso, inclúyelos en la descripción
        - Si hay headers requeridos, inclúyelos en los ejemplos

        Devuelve ÚNICAMENTE el JSON válido, sin texto adicional ni explicaciones.
        `;

        // console.log("pageText", pageText);

        const response = await axios.post("https://api.openai.com/v1/chat/completions", {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 12096,
            messages: [
                { role: "user", content: systemPrompt }
            ]
        }, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            }
        });


        const [codeType, cleanedCode] = await extractCodeBlocks(response.data.choices[0].message.content);

        console.log("cleanedCode", cleanedCode);

        let api = JSON.parse(cleanedCode)

        // api.endpoints = api.endpoints.filter(endpoint => {
        //     if (endpoint.Endpoint.length ||
        //         endpoint.Variables.length ||
        //         endpoint.Parámetros.length ||
        //         endpoint.Respuesta.length
        //     ) {
        //         return true
        //     }

        //     return false
        // })

        const dbApi = await connectDB(`db_${id}_api`)
        console.log("codeType", cleanedCode);

        const result = await dbApi.insert(api)

        console.log("result", result);

        api._id = result.id

        // await sendTextData({
        //     res,
        //     text: api,
        //     type: 'api'
        // })

        // return res.status(200).json({
        //     message: "Hello World",
        //     data: api
        // });

        return false


    } catch (error) {
        console.error('Error en testDemo:', error);
        // return res.status(500).json({
        //     message: error.message,
        //     stack: error.stack
        // });
        return false
    }
}

module.exports = {
    scrapApi
};