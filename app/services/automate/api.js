const { default: axios } = require('axios');
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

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

    // Obtener el favicon y convertirlo a base64
    let faviconBase64 = null;
    let faviconMimeType = 'image/png'; // Por defecto

    try {
      // Intentar obtener el favicon de diferentes formas
      const faviconInfo = await page.evaluate(() => {
        // Buscar favicon en diferentes ubicaciones con prioridad
        const favicon = document.querySelector('link[rel="icon"][type*="png"]') ||
          document.querySelector('link[rel="icon"][type*="svg"]') ||
          document.querySelector('link[rel="icon"]') ||
          document.querySelector('link[rel="shortcut icon"]') ||
          document.querySelector('link[rel="apple-touch-icon"]');

        if (favicon) {
          // Determinar el tipo MIME basado en la extensión o el atributo type
          let mimeType = favicon.type || 'image/png';
          const url = favicon.href;

          if (url.includes('.svg')) {
            mimeType = 'image/svg+xml';
          } else if (url.includes('.ico')) {
            mimeType = 'image/x-icon';
          } else if (url.includes('.jpg') || url.includes('.jpeg')) {
            mimeType = 'image/jpeg';
          } else if (url.includes('.webp')) {
            mimeType = 'image/webp';
          }

          return {
            url: favicon.href,
            type: mimeType
          };
        }

        // Si no hay favicon en el HTML, intentar con la ruta por defecto
        return {
          url: '/favicon.ico',
          type: 'image/x-icon'
        };
      });

      console.log("Favicon encontrado:", faviconInfo);

      // Si encontramos una URL de favicon, descargarla
      if (faviconInfo.url && faviconInfo.url !== '/favicon.ico') {
        try {
          // Manejar URLs relativas convirtiéndolas a absolutas
          let faviconUrl = faviconInfo.url;
          if (faviconUrl.startsWith('/')) {
            faviconUrl = new URL(faviconUrl, web).href;
          } else if (!faviconUrl.startsWith('http')) {
            faviconUrl = new URL(faviconUrl, web).href;
          }

          const faviconResponse = await page.goto(faviconUrl);
          if (faviconResponse && faviconResponse.ok()) {
            const buffer = await faviconResponse.body();
            faviconBase64 = buffer.toString('base64');
            faviconMimeType = faviconInfo.type;
            console.log("Favicon obtenido desde URL:", faviconUrl);
          }
        } catch (error) {
          console.log("Error al obtener favicon desde URL:", error.message);
        }
      }

      // Si no se pudo obtener desde URL, intentar con la ruta por defecto
      if (!faviconBase64) {
        try {
          const faviconResponse = await page.goto(new URL('/favicon.ico', web));
          if (faviconResponse && faviconResponse.ok()) {
            const buffer = await faviconResponse.body();
            faviconBase64 = buffer.toString('base64');
            faviconMimeType = 'image/x-icon';
            console.log("Favicon obtenido desde ruta por defecto");
          }
        } catch (error) {
          console.log("Error al obtener favicon por defecto:", error.message);
        }
      }

      if (faviconBase64) {
        console.log("Favicon convertido a base64 exitosamente, tamaño:", faviconBase64.length);

        // Validar que el favicon no sea demasiado grande (límite de OpenAI: ~20MB)
        if (faviconBase64.length > 20 * 1024 * 1024) {
          console.log("Favicon demasiado grande, no se incluirá en la API");
          faviconBase64 = null;
        }
      } else {
        console.log("No se pudo obtener el favicon");
      }


    } catch (error) {
      console.log("Error general al obtener favicon:", error.message);
    }
    console.log("faviconBase64", faviconBase64);

    // Extrae todo el texto de la página de forma más completa
    const pageText = await page.evaluate(() => {
      // Función para extraer texto de todos los elementos
      function extractAllText(element) {
        let text = '';
        
        // Obtener texto directo del elemento
        if (element.textContent) {
          text += element.textContent + ' ';
        }
        
        // Obtener texto de atributos que pueden contener información importante
        const attributes = ['title', 'alt', 'placeholder', 'aria-label', 'data-content'];
        attributes.forEach(attr => {
          if (element.getAttribute(attr)) {
            text += element.getAttribute(attr) + ' ';
          }
        });
        
        // Obtener texto de elementos <pre> y <code> que suelen contener código de API
        const codeElements = element.querySelectorAll('pre, code, .code, .api-code, .endpoint, .method');
        codeElements.forEach(codeEl => {
          text += codeEl.textContent + ' ';
        });
        
        // Obtener texto de elementos de documentación
        const docElements = element.querySelectorAll('.documentation, .api-docs, .endpoint-docs, .parameter, .response');
        docElements.forEach(docEl => {
          text += docEl.textContent + ' ';
        });
        
        return text;
      }
      
      // Extraer texto del body completo
      const bodyText = extractAllText(document.body);
      
      // También obtener el texto usando innerText como respaldo
      const innerText = document.body.innerText || '';
      
      // Combinar ambos métodos para obtener la máxima información
      const combinedText = bodyText + ' ' + innerText;
      
      console.log("Texto extraído del body:", combinedText.substring(0, 500) + "...");
      return combinedText;
    });

    console.log("pageText !!!", pageText);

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
        - No invites o incluyas datos por defecto, solo lo que se encuentre en la documentación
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

    // console.log("pageText", systemPrompt);

    // Preparar el mensaje con o sin imagen según si tenemos favicon
    // let messages = [];


    const messages = [
      { role: "user", content: systemPrompt }
    ];


    

    const response = await axios.post("https://api.openai.com/v1/chat/completions", {
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 12096,
      messages: messages
    }, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }
    });


    const [codeType, cleanedCode] = await extractCodeBlocks(response.data.choices[0].message.content);

    console.log("cleanedCode", cleanedCode);

    let api = JSON.parse(cleanedCode)

    // Agregar el favicon al objeto API si se obtuvo exitosamente
    if (faviconBase64) {
      api.image = {
        data: faviconBase64,
        mimeType: faviconMimeType
      };
      console.log("Favicon agregado al objeto API");
    }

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

    // Crear el directorio automate/test si no existe
    const testDir = path.join(__dirname, 'test');
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }

    // Usar el nombre de la API para el archivo, con fallback al ID si no hay nombre
    const apiName = api.name ? api.name.replace(/[^a-zA-Z0-9]/g, '_') : `api_${id}`;
    const fileName = `${apiName}.json`;
    const filePath = path.join(testDir, fileName);

    const fsPromse = await fs.promises.writeFile(filePath, JSON.stringify(api, null, 2))

    const dbApi = await connectDB(`db_${id}_api`)
    // console.log("codeType", cleanedCode);

    const result = await dbApi.insert(api)

    console.log("result", result);

    api._id = result.id
    api.image = `data:${faviconMimeType};base64,${faviconBase64}`

    await sendTextData({
        res,
        data: api,
        type: 'stream'
    })

    // return res.status(200).json({
    //     message: "Hello World",
    //     data: api
    // });

    // return false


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