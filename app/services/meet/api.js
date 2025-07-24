const axios = require("axios");
const { sendTextData } = require("../processChat.js");
const { assistantAgent } = require("../automate/utils");


const meetApi = async ({
    res,
    token,
    prompt,
    type,
    conf
}) => {
    try {
        await assistantAgent({
            res,
            token,
            agent,
            prompt,
            userId: id,
            agentId,
            chatId,
            action: {
              text: `**Gracias por tu ayuda, ya tengo toda la información que necesito para crear la automatización:**\n`,
              automate: [{
                ini: true,
                id: "create-api-automation",
                icon: "🔗",
                title: "Crear API de Scraping",
                description: "Crea una automatización de API para scraping de datos",
                prompt: `Crear API de scraping con los parámetros configurados`,
                fn: 'createApiScraping'
              }, {
                id: "cancel-api-automation",
                icon: "❌",
                title: "Cancelar",
                description: "Cancelar la creación de API de scraping",
                prompt: `Cancelar la creación de API de scraping`,
                fn: 'cancelApiScraping'
              }, {
                id: "create-table-automation",
                icon: "📊",
                title: "Crear Tabla",
                description: "Crear una tabla con los datos de la API",
                prompt: `Crear una tabla con los datos extraídos de la API`,
                fn: 'createTableFromApi'
              }],
            },
            data: {
              "targetUrl": {
                "description": "URL del sitio web o API que quieres scrapear",
                "type": "string",
                "required": true
              },
              // "apiName": {
              //   "description": "Nombre descriptivo para identificar esta API de scraping",
              //   "type": "string",
              //   "required": true
              // },
              // "dataToExtract": {
              //   "description": "Qué datos específicos quieres extraer (ej: precios, títulos, fechas, etc.)",
              //   "type": "string",
              //   "required": true
              // },
              // "authentication": {
              //   "description": "¿La API o sitio web requiere autenticación?",
              //   "type": "boolean"
              // },
              // "authType": {
              //   "description": "Tipo de autenticación requerida",
              //   "has": "authentication",
              //   "type": "[api-key, oauth, basic-auth, bearer-token, cookies]"
              // },
              // "apiKey": {
              //   "description": "Clave de API si es necesaria",
              //   "has": "authentication|authType",
              //   "type": "string"
              // },
              // "username": {
              //   "description": "Nombre de usuario para autenticación",
              //   "has": "authentication|authType",
              //   "type": "string"
              // },
              // "password": {
              //   "description": "Contraseña para autenticación",
              //   "has": "authentication|authType",
              //   "type": "string"
              // },
              // "outputFormat": {
              //   "description": "Formato de salida para los datos",
              //   "type": "[json, csv, xml, excel, database-table]",
              //   "required": true
              // },
              // "dataTransformation": {
              //   "description": "¿Necesitas transformar o procesar los datos extraídos?",
              //   "type": "boolean"
              // },
              // "transformationRules": {
              //   "description": "Reglas de transformación para los datos",
              //   "has": "dataTransformation",
              //   "type": "string"
              // }
            }
          })
  
          console.log('apiiiii')
  
  
          resolve({
            success: true,
            text: '¡Perfecto! He configurado los parámetros para tu API de scraping. Ahora puedes definir todos los detalles necesarios para extraer los datos que necesitas.'
          })
  
          return false
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    meetApi
}
