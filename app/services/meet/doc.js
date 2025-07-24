const axios = require("axios");
const { sendTextData } = require("../processChat.js");


const meetDoc = async ({
    res,
    text,
    type,
    conf
}) => {
    try {
       // const thread = await connectDB(`db_${id}_thread`).get(threadId)
        // if(thread.data.info.end) {
        //   resolve({
        //     success: true,
        //     text: response.text
        //   })
        // }

        // if (json_response?.type === 'add-docs') {
            if (true) {
                console.log('add_docs - Generating HTML document')
      
                /*
                Esto se va a llamar plantillas
                isDoc = @id de la plantilla
                si la plantilla existe y el status no es 200 el asistente esta actualizandose
                si la plantilla no existe se cra la plantilal con 202
                si ocurre un error pasa al error 500
                si la plantilla existe y el status es 200 el asistente esta actualizado
                */
      
                console.log('threadIdthreadId', threadId)
                try {
                  const dbTemplate = await connectDB(`db_${id}_template`)
      
                  let template = null
                  console.log('docId!!!', docId)
                  // const template = await dbTemplate.get(isDoc.id)
      
                  if (!docId) {
                    console.log('efrtgrfecvt')
                    await assistantAgent({
                      res,
                      token,
                      agent,
                      prompt,
                      userId: id,
                      agentId,
                      chatId,
                      docId,
                      // threadId,
                      action: {
                        text: `Gracias por proporcionar la información. Ahora puedes generar el documento o realizar otras acciones.`,
                        view: 'minimized',
                        automate: [{
                          id: "add-doc",
                          icon: "📄",
                          title: "Generar documento",
                          description: "Crea un nuevo documento con los datos proporcionados",
                          prompt: `Generar documento con los datos configurados`,
                          fn: 'addDoc'
                        }, {
                          id: "open-doc",
                          icon: "📖",
                          title: "Abrir documento",
                          description: "Abre y visualiza un documento existente",
                          prompt: `Abrir documento existente para visualización`,
                          fn: 'openDoc'
                        }, {
                          id: "cancel-doc",
                          icon: "❌",
                          title: "Cancelar documento",
                          description: "Cancela la creación del documento actual",
                          prompt: `Cancelar la creación del documento`,
                          fn: 'cancelDoc'
                        }],
                      },
                      data: {
                        "nameDocument": {
                          "description": "Cómo quieres llamar al documento",
                          "required": true,
                          "type": "ejemplo.pdf"
                        },
                        // "hasModule": {
                        //   "description": "Pregunta si tiene o quiere un módulo de FacturaGPT",
                        //   "required": true,
                        //   "type": "true or false"
                        // },
                        // "module": {
                        //   "description": "Qué módulo es el que tiene FacturaGPT",
                        //   "required": true,
                        //   "end": true,
                        //   "has": "hasModule",
                        //   "type": "string"
                        // },
                        "themeDocument": {
                          "description": "Explicación corta del tema de estos documentos",
                          // "required": true,
                          "type": "string"
                        },
                        "pageDocument": {
                          "description": "El número de páginas que quieres que tenga el documento",
                          "default": 0,
                          "type": "0"
                        },
                      }
                    })
                  } else if (template && template.status == 200) {
                    // Verificar si hay un ID de documento existente para edición
                    const existingDocId = isDoc ? isDoc.id : null
                    const existingHtml = isDoc ? isDoc.html : null
      
      
                  } else if (template && template.status == 200 && template.completed) {
                    resolve({
                      success: true,
                      text: template.html
                    })
                  } else if (template && template.status == 202) {
                    await assistantAgent({
                      res,
                      token,
                      agent,
                      prompt,
                      userId: id,
                      agentId,
                      chatId
                    })
                  }
      
      
                  resolve({
                    success: true,
                    text: 'Funcion add doc'
                  })
                  return false
      
                } catch (error) {
                  console.error('Error generating document:', error)
      
                  await sendTextData({
                    res,
                    text: 'Error al generar el documento. Por favor, intenta de nuevo.',
                    type: 'text',
                    conf: {
                      userId: id,
                      agentId: agentId,
                      chatId: chatId
                    }
                  })
      
                  resolve({
                    success: false,
                    text: 'Error al generar el documento'
                  })
                  return false
                }
      
              }  
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    meetDoc
}