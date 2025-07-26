const axios = require("axios");
const { v4: uuidv4 } = require('uuid');

const { 
  connectDB, 
  validateToken, 
  extractCodeBlocks, 
  assistantAgent,
  // generateReactApp
} = require("./automate/utils");


const { sendTextData, sendRealTime,getTokensById,getUserById,updateAccount,updateTokens } = require('./processChat.js');
// const { connectDB } = require("../controllers/utils");
const {
  createApiScraping,
  cancelApiScraping,
  createTableFromApi,
  addDoc,
  openDoc,
  cancelDoc
} = require("./meet/fn");

const {
  meetAction,
  meetApi,
  meetApp,
  meetExitAgent,
  meetAudio,
  meetAutomate,
  meetDoc,
  meetGraph,
  meetGym,
  meetImage,
  meetOnline,
  meetOther,
  meetTable,
  meetAddItem,
  meetDeleteItem,
  meetEditItem,
  meetSearchItem,
} = require("./meet");
const { Token } = require("aws-sdk");
// const { getTokensById } = require("../controllers/user.js");



const meetGPT = async ({
  id,
  res,
  token,
  agent,
  prompt,
  agentId,
  chatId,
  timestamp,
  threadId,
  docId,
  appId,
  replyId,
  isRAG,
}) => {
  return new Promise(async (resolve, reject) => {
    try {
      console.log('prompt', prompt)
      console.log('docId', docId)
      console.log('appId', appId)
      console.log('replyId', replyId)
      console.log('isRAG', isRAG)
      // console.log('meetGPT - prompt', prompt);


      const skProjRegex = /^sk-proj-[A-Za-z0-9-_]{100,}$/;
      const skClaudeRegex = /^sk-ant-api\d{2}-[A-Za-z0-9_-]{60,}$/;

      if (skProjRegex.test(prompt) || skClaudeRegex.test(prompt)) {

        let tokenObject = {}
        skProjRegex.test(prompt) ? tokenObject = {token: prompt, type:"gpt"} 
        : tokenObject = {token: prompt, type:"claudeAnthropic"}
        let text
        
        // console.log('esto es id', id)
        
        const tokens = await getTokensById(id)
        
        // console.log('esto es tokens', tokens)

        if(!tokens.tokens.find(tok => tok.token == tokenObject.token)){

        const userData = await getUserById(id)
        
        // console.log('esto es userData', userData)
        
        const updated =  await updateAccount({
          data: {
            ...userData,
            tokenGPT: tokenObject.token
          },
        })
        
        // console.log('esto es updated', updated)
        
        await updateTokens({
          data: {
            ...tokens,
            tokens: [{ token: tokenObject.token, active: true, type: tokenObject.type }, ...(tokens?.tokens?.map(tok => { return { token: tok.token, active: false, type:tok.type } }) || [])],
          },
          id
        })

         text = `El token ha sido ingresado correctamente. ¡Acceso autorizado! 🎉`
        
      } else {
         text = `El token ya ha sido introducido`
      }
      await sendTextData({
        res,
        text,
        type: 'text'
      })

      resolve({
        success: false,
        text: text
      });

      return false
      }
      


      if (typeof prompt === 'string' && prompt?.startsWith('fn-')) {
        await fnPrompt(prompt)
      }


      if (!token || token === '' || token === undefined || token === null) {
        let text = `Parece que falta el token necesario para continuar. Asegúrate de ingresarlo correctamente. Si no tienes un token válido, es posible que necesites generar uno nuevo o revisar la configuración de autenticación. Si el problema persiste, revisa la documentación o contacta al soporte técnico para obtener asistencia.`

        sendTextData({
          res,
          text,
          type: 'text'
        })

        resolve({
          success: false,
          text: text
        });
        return false
      }


      let promptRAG = ''
      if (isRAG) {
        promptRAG = `
        Items a analizar:
        ${JSON.stringify(isRAG)}

        Si hay dos o más items pon el primero que encuentres como docs, assets, contacts o agents
        
        *REGLAS*
        - Añade una variable "data" que sea un objeto con todos los parametros que se vayan a añadir donde [key] sera un camelcase
        y [value] será lo que diga el usuario, si faltan datos obvialos como key,value.
        - Todas las variables en ingles, camelcase y sin faltas de ortografia.
        - Añademe sólo cuando el usuario pide eliminar un campo o parametro dentro de "data"."removeField" con el campo o parametro que el usuario quiera eliminar.
        `
      }

      let systemPrompt = `
      Eres un agente que tiene que devolverme un JSON con el siguiente formato:

      {
        "type": "table" | "automate" | "action" | "graph" | "api" | "other" | "audio" | "image" | "online" | "edit-docs" | "edit-assets" | "edit-contacts" | "edit-agents" | "add-docs" | "add-assets" | "add-contacts" | "add-agents" | "delete-agents" | "search-docs" | "search-assets" | "search-contacts" | "search-agents" | "exit-agent",
      
        "data": {
          "key": "value"
          ... // añade todos los campos que el usuario quiera añadir, si no hay ninguno, no añadas nada.
              // si el usuario manda un nombre siempre sera contactName
              // si el usuario manda un email siempre sera contactEmail
        }
      }

        TYPE según la consulta del cliente:
      - table: Si el usuario te pide una tabla
      - automate: Si el usuario te pide una automatización
      - action: Si el usuario te pide una acción
      - graph: Si el usuario te pide una gráfica
      - api: Si el usuario te pide una conexión api, diciendo "crear", "añadir", "conectar", etc..
      - audio: Si el usuario te pide un audio o voz
      - image: Si el usuario te pide una imagen
      - online: Si el usuario te pide una conexión online o buscar cualquier cosa en internet
      - other: Si no está buscando nada en especifico o no se puede determinar el tipo
      Ordenes:
      - exit-agent: Si el usuario quiere salir de una automatización o documento diciendo cualquier tipo como "salir", "parar", "desconectar", "terminar", "cancelar", "stop", "exit", "quit", "end", "finish", "no más", "basta", "ya no", "detener", "interrumpir"
      Especiales:
      - add-app: Si el usuario te pide crear una aplicación, web, app, sitio web, etc..
      - add-docs: Si el usuario te pide crear un documento, html, diseño, pdf, excel
      - edit-docs: Si el usuario te pide editar un documento o parametro de él
      - edit-assets: Si el usuario te pife editar un activo o parametro de él
      - edit-contacts: Si el usuario te pide editar un contacto o parametro de él
      - edit-agents: Si el usuario te pide editar un agente o parametro de él
      - add-assets: Si el usuario te pide agregar un activo
      - add-contacts: Si el usuario te pide agregar un contacto
      - add-agents: Si el usuario te pide agregar un agente
      - search-docs: Si el usuario te pide un documento o quiere buscarlo
      - search-assets: Si el usuario te pide un activo, producto, servicio o quiere buscarlo
      - search-contacts: Si el usuario te pide un contacto o quiere buscarlo
      - search-agents: Si el usuario te pide un agente o quiere buscarlo
      - gym: Cuando hable del gimnasio
      
      ${promptRAG}
      
      Devuelveme el JSON completo, no me devuelvas nada más.
      `


      let json_response = null

      // Manejar operaciones de archivos cuando prompt es un objeto
      if (typeof prompt === 'object' && prompt.type) {
        console.log('🔄 Processing file operation:', prompt.type);
        
        // Extraer información del archivo para el sendTextData
        const fileInfo = {
          operation: prompt.type,
          path: prompt.text?.path || '',
          content: prompt.text?.content || '',
          appId: prompt.appId || appId,
          ...(prompt.text?.oldPath && { oldPath: prompt.text.oldPath }),
          ...(prompt.text?.newPath && { newPath: prompt.text.newPath })
        };

        // Enviar información del archivo que se está procesando
        await sendTextData({
          res,
          data: {
            text: `Procesando ${fileInfo.operation} en archivo: ${fileInfo.path}`,
            fileInfo: fileInfo
          },
          type: 'app',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            appId: fileInfo.appId
          }
        });

        // Procesar la operación de archivo
        await meetApp({
          res,
          prompt: prompt.text,
          type: prompt.type,
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        });

        resolve({
          success: true,
          text: `Operación ${fileInfo.operation} completada`
        });
        return false;
      }

      if (!replyId && typeof prompt !== 'object') {
        const pre_response = await axios.post("https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 2096,
            messages: [{
              role: 'user',
              content: [{
                type: 'text',
                text: systemPrompt
              },
              {
                type: 'text',
                text: prompt
              }]
            }],
          }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        console.log('pre_response', pre_response.data.choices[0].message.content)

        const value_response = extractCodeBlocks(pre_response.data.choices[0].message.content)

        json_response = JSON.parse(value_response[1])
      }

      if (replyId) {
        const systemPrompt = [{
          role: 'user',
          content: `Quiero saber más sobre esta pregunta: ${replyId.text}, ademas de eso quiero que me des una respuesta sobre el tema del usuario.	`
        }, {
          role: 'user',
          content: prompt
        }]

        const response = await sendRealTime({
          res,
          token,
          systemPrompt: systemPrompt,
          userId: id,
          agentId,
          chatId,
        })

        resolve({
          success: true,
          text: response.text
        })
        return false
      } else if (docId || json_response?.type === 'add-docs') {
        await meetDoc({
          res,
          text: prompt,
          type: 'add-docs',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (appId || json_response?.type === 'add-app') {
        // Usar assistantAgent para obtener detalles de la aplicación

        console.log('appId - 1234', appId)
        console.log('appId - prompt', prompt)
        const assistantResult = await assistantAgent({
          res,
          prompt: `Vamos a crear una aplicación React. Necesito que me ayudes a definir los detalles.`,
          token,
          agent,
          userId: id,
          agentId: agentId,
          chatId: chatId,
          // threadId: null,
          // docId: null,
          appId: appId || 'new-app',
          action: {
            text: 'Aplicación React creada exitosamente',
            automate: []
          },
          data: {
            appName: {
              description: "Nombre de la aplicación",
              type: "text",
              required: true
            },
            appDescription: {
              description: "Descripción de lo que hace la aplicación",
              type: "text",
              required: true
            },
            appType: {
              description: "Tipo de aplicación (web, dashboard, ecommerce, blog, portfolio, etc.)",
              type: "text",
              required: true
            },
            features: {
              description: "Características principales que debe tener la aplicación (separadas por comas)",
              type: "text",
              required: false
            },
            styling: {
              description: "Estilo visual preferido (moderno, minimalista, corporativo, colorido, etc.)",
              type: "text",
              required: false
            },
            components: {
              description: "Componentes específicos que debe incluir (navbar, sidebar, forms, tables, etc.)",
              type: "text",
              required: false
            }
          }
        });

        console.log('assistantResult', assistantResult)

        if (assistantResult.success && assistantResult.data?.type === 'end-process') {
          // Generar el código React basado en los datos obtenidos
          await generateReactApp({
            res,
            token,
            prompt,
            appData: assistantResult.data,
            conf: {
              userId: id,
              agentId: agentId,
              chatId: chatId,
              appId: appId || 'new-app'
            }
          });
        }
      } else if (json_response?.type === 'gym') {
        await meetGym({
          res,
          text: prompt,
          type: 'gym',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'exit-agent') {
        await meetExitAgent({
          res,
          text: prompt,
          type: 'exit-agent',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      }

      // else if (threadId && (json_response?.type === 'other' ||
      //   json_response?.type === 'api' ||
      //   json_response?.type === 'online' ||
      //   json_response?.type === 'search-docs' ||
      //   json_response?.type === 'search-assets' ||
      //   json_response?.type === 'search-contacts' ||
      //   json_response?.type === 'search-agents')
      // ) {
      //   console.log('jehfbrvgujmnhjmnunejdmik')
      //   await assistantAgent({
      //     res,
      //     token,
      //     agent,
      //     prompt,
      //     userId: id,
      //     agentId,
      //     chatId,
      //     threadId,
      //   })

      //   resolve({
      //     success: true,
      //     text: 'Mira tu nueva tabla'
      //   })
      //   return false
      // } 

      else if (json_response?.type == 'api') {
        await meetApi({
          res,
          token,
          prompt,
          type: 'api',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'online') {

        await meetOnline({
          res,
          token,
          prompt,
          type: 'online',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

      } else if (json_response?.type === 'image') {

        await meetImage({
          res,
          token,
          prompt,
          type: 'image',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'audio') {


        await meetAudio({
          res,
          token,
          prompt,
          type: 'audio',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

      } else if (json_response?.type === 'action') {
        await meetAction({
          res,
          text: prompt,
          type: 'action',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'automate') {
        await meetAutomate({
          res,
          text: prompt,
          type: 'automate',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })


      } else if (json_response?.type === 'graph') {

        await meetGraph({
          res,
          token,
          prompt,
          type: 'graph',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'table') {

        await meetTable({
          res,
          prompt,
          type: 'table',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'other') {

        // else if (threadId && (json_response?.type === 'other' ||
        //   json_response?.type === 'api' ||
        //   json_response?.type === 'online' ||
        //   json_response?.type === 'search-docs' ||
        //   json_response?.type === 'search-assets' ||
        //   json_response?.type === 'search-contacts' ||
        //   json_response?.type === 'search-agents')
        // ) {
        //   console.log('jehfbrvgujmnhjmnunejdmik')
        //   await assistantAgent({
        //     res,
        //     token,
        //     agent,
        //     prompt,
        //     userId: id,
        //     agentId,
        //     chatId,
        //     threadId,
        //   })

        //   resolve({
        //     success: true,
        //     text: 'Mira tu nueva tabla'
        //   })
        //   return false
        // } 


        await meetOther({
          res,
          token,
          agent,
          prompt,
          type: 'other',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'add-assets' || json_response?.type === 'add-contacts' || json_response?.type === 'add-agents') {
        await meetAddItem({
          res,
          prompt,
          data: json_response.data,
          type: 'add-assets',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (json_response?.type === 'search-docs' || json_response?.type === 'search-assets' || json_response?.type === 'search-contacts' || json_response?.type === 'search-agents') {
        await meetSearchItem({
          res,
          prompt,
          data: json_response,
          type: 'search-assets',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (isRAG && (json_response?.type === 'edit-docs' || json_response?.type === 'edit-assets' || json_response?.type === 'edit-contacts' || json_response?.type === 'edit-agents')) {

        await meetEditItem({
          res,
          prompt,
          type: 'edit-docs',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
      } else if (isRAG && (json_response?.type === 'delete-docs' || json_response?.type === 'delete-assets' || json_response?.type === 'delete-contacts' || json_response?.type === 'delete-agents')) {
        await meetDeleteItem({
          res,
          prompt,
          type: 'delete-docs',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

      } else if (!isRAG) {
        await sendTextData({
          res,
          text: 'No se encontro ninguna acción para realizar',
          type: 'text',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

        resolve({
          success: true,
          text: 'Mira tu nueva tabla'
        })

        return false
      }
    } catch (e) {
      console.error('Error in meetGPT:', e);
      resolve({
        success: false,
        text: 'Error al procesar la solicitud'
      });
    }
  })
}



// const sendRealTime = async ({
//   res,
//   token,
//   systemPrompt,
//   userId = null,
//   agentId = null,
//   chatId = null,
//   threadId = null,
//   docId = null
// }) => {
//   return new Promise(async (resolve, reject) => {

//     try {

//       const response = await axios({
//         method: 'post',
//         url: 'https://api.openai.com/v1/chat/completions',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         },
//         data: {
//           model: 'gpt-4o-mini',
//           messages: systemPrompt,

//           stream: true
//         },
//         responseType: 'stream'
//       });

//       let text = ''
//       let buffer = ''
//       const MIN_CHUNK_SIZE = 50

//       response.data.on('data', async chunk => {
//         const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

//         for (const line of lines) {
//           if (line.startsWith('data: ')) {
//             const jsonStr = line.replace('data: ', '');
//             if (jsonStr === '[DONE]') {
//               // Send any remaining buffer content
//               if (buffer.length > 0) {
//                 await sendTextData({
//                   res,
//                   text: buffer,
//                   type: 'text',
//                   conf: {
//                     threadId: threadId,
//                     docId: docId
//                   }
//                 })
//                 text += buffer
//                 buffer = ''
//               }
//               return;
//             }

//             try {
//               const json = JSON.parse(jsonStr);
//               const content = json.choices?.[0]?.delta?.content;

//               if (content) {
//                 buffer += content

//                 if (buffer.length >= MIN_CHUNK_SIZE) {
//                   await sendTextData({
//                     res,
//                     text: buffer,
//                     type: 'text',
//                     conf: {
//                       threadId: threadId,
//                       docId: docId
//                     }
//                   })
//                   text += buffer
//                   buffer = ''
//                 }
//               }
//             } catch (err) {
//               console.error('Error al parsear JSON:', err.message);
//             }
//           }
//         }
//       });

//       response.data.on('end', async () => {
//         if (userId && agentId && chatId) {
//           await sendTextData({
//             res,
//             text: text,
//             type: 'bot-end',
//             conf: {
//               userId: userId,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId,
//               docId: docId
//             }
//           })
//         }

//         res.end();
//         resolve({
//           success: true,
//           text: text
//         })
//       });

//       response.data.on('error', err => {
//         console.error('Error de stream:', err.message);
//         reject({
//           success: false,
//           text: 'Error al procesar la solicitud2'
//         })
//       });
//     } catch (error) {
//       console.error('Error in sendRealTime:', error);
//       reject({
//         success: false,
//         text: 'Error al procesar la solicitud1'
//       })
//     }
//   })
// }



const fnPrompt = async ({
  prompt,
  userId,
  agentId,
  chatId,
  threadId,
  docId
}) => {
  try {
    const fn = prompt.split('-')[1]

    switch (fn) {
      case 'createApiScraping':
        createApiScraping({ res, userId: id, agentId, chatId, timestamp, })
        break
      case 'cancelApiScraping':
        cancelApiScraping({ res, userId: id, chatId, timestamp })
        break
      case 'createTableFromApi':
        createTableFromApi({ res, userId: id, agentId, chatId, timestamp, })
        break
      case 'addDoc':
        addDoc({ res, userId: id, token, prompt, agentId, chatId, timestamp, })
        break
      case 'openDoc':
        openDoc({ res, userId: id, chatId, timestamp, })
        break
      case 'cancelDoc':
        cancelDoc({ res, userId: id, chatId, timestamp, })
        break
      case 'testFileWrite':
        // Test function to write a simple file to ./code/
        await meetApp({
          res,
          prompt: {
            path: 'test.js',
            content: 'console.log("Hello from test file!");'
          },
          type: 'writeToFileSystem',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        });
        break
    }

    resolve({
      success: true,
      text: 'fn-' + fn
    })

    return false
  } catch (error) {
    console.error('Error in fnPrompt:', error);
  }
}


// const assistantAgent = async ({
//   res,
//   prompt,
//   token,
//   agent,
//   userId,
//   agentId,
//   chatId,
//   threadId = null,
//   docId = null,
//   appId = null,
//   action = [],
//   data = null,
// }) => {

//   const fnAgent = async ({
//     res,
//     token,
//     // data,
//     prompt,
//     userId,
//     agentId,
//     chatId,
//     threadId,
//     docId
//   }) => {
//     try {
//       const {
//         tone = 50,
//         answer = 50,
//         ageOfInterlocutor = 50,
//         availability = 50,
//         useOfEmojis = 50,
//         inclusiveLanguage = 50,
//         formality = 50,
//         presicion = 50,
//         coherence = 50,
//         emotionalLanguage = 50,
//       } = agent || {}

//       const systemPrompt = [{
//         role: 'user',
//         content: `
// Eres un interlocutor que debe obtener un dato específico de un usuario a través de una pregunta.

// ${prompt}

// **CONFIGURACIÓN DE PERSONALIDAD DEL INTERLOCUTOR (Escala 0-100%, por defecto 50%)**

// - **Tono (${tone || 50}%)**: Ajusta el estilo general del lenguaje
//   - 0-20%: Muy directo y desenfadado
//   - 21-40%: Informal y cercano
//   - 41-60%: Equilibrado y natural
//   - 61-80%: Formal y estructurado
//   - 81-100%: Muy sobrio y profesional

// - **Respuesta (${answer || 50}%)**: Define el nivel de detalle
//   - 0-20%: Resumen básico (1-2 frases)
//   - 21-40%: Explicación concisa
//   - 41-60%: Respuesta equilibrada
//   - 61-80%: Explicación detallada
//   - 81-100%: Análisis profundo paso a paso

// - **Edad/Experiencia del interlocutor (${ageOfInterlocutor || 50}%)**: Adapta según el nivel de conocimiento
//   - 0-20%: Principiante (explicaciones muy básicas)
//   - 21-40%: Básico-intermedio
//   - 41-60%: Intermedio (equilibrado)
//   - 61-80%: Intermedio-avanzado
//   - 81-100%: Experto (conceptos avanzados)

// - **Disponibilidad (${availability || 50}%)**: Controla la disposición a ayudar
//   - 0-20%: Estilo neutro y distante
//   - 21-40%: Moderadamente disponible
//   - 41-60%: Equilibrado en disponibilidad
//   - 61-80%: Proactivo y cercano
//   - 81-100%: Muy acompañante y proactivo

// - **Uso de emojis (${useOfEmojis || 50}%)**: Cantidad de emojis en las respuestas
//   - 0-20%: Ningún emoji
//   - 21-40%: Emojis sutiles ocasionales
//   - 41-60%: Uso equilibrado de emojis
//   - 61-80%: Emojis frecuentes para énfasis
//   - 81-100%: Muchos emojis expresivos

// - **Lenguaje inclusivo (${inclusiveLanguage || 50}%)**: Atención a diversidad y neutralidad
//   - 0-20%: Lenguaje tradicional sin consideraciones especiales
//   - 21-40%: Inclusión básica
//   - 41-60%: Equilibrado en inclusión
//   - 61-80%: Lenguaje muy inclusivo
//   - 81-100%: Máxima atención a diversidad y neutralidad

// - **Formalidad (${formality || 50}%)**: Estilo relajado vs profesional
//   - 0-20%: Muy relajado y casual
//   - 21-40%: Informal
//   - 41-60%: Equilibrado entre formal e informal
//   - 61-80%: Profesional
//   - 81-100%: Muy formal y corporativo

// - **Precisión (${presicion || 50}%)**: Rigurosidad en datos y argumentos
//   - 0-20%: Aproximación general y flexible
//   - 21-40%: Precisión básica
//   - 41-60%: Precisión equilibrada
//   - 61-80%: Alta precisión
//   - 81-100%: Exactitud quirúrgica y rigurosa

// - **Coherencia (${coherence || 50}%)**: Conexión lógica en el discurso
//   - 0-20%: Simple y directo
//   - 21-40%: Coherencia básica
//   - 41-60%: Coherencia equilibrada
//   - 61-80%: Bien hilado y argumentado
//   - 81-100%: Máxima coherencia lógica y estructura

// - **Lenguaje emocional (${emotionalLanguage || 50}%)**: Componente emocional
//   - 0-20%: Frío y objetivo
//   - 21-40%: Poco emocional
//   - 41-60%: Equilibrado emocionalmente
//   - 61-80%: Cálido y humano
//   - 81-100%: Muy emocional y empático

// **La pregunta debe:**
// - Un texto plano
// - Reunir la personalidad del interlocutor 
// - Usar en todo momento la configuración de personalidad
// - No debe de contener ninguna bienvenida, es una conversación fluida
// - Sí es un booleano hazlo natural haciendo que el usuario conteste con "si" o "no" o una respuesta positiva o negativa.

// **Obligatorio:**
// - Usa la descripción y el tipo de respuesta, para aclarar
// la respuesta, muchas veces la información es vaga y requiere de aclaración,
// por eso necesito que la pregunta sea clara y descrptiva si es necesario, para que la
// entienda un joven de 7 años.


// `
//       }]

//       console.log('Calling sendRealTime from fnAgent...')
//       await sendRealTime({
//         res,
//         token,
//         systemPrompt,
//         userId,
//         agentId,
//         chatId,
//         threadId,
//         docId
//       })
//       console.log('fnAgent completed successfully')
//     } catch (error) {
//       console.error('Error in fnAgent:', error);
//     }
//   }

//   const dbChat = await connectDB(`db_${userId}_chat`)
//   let chat = await dbChat.get(chatId)

//   if (!chat) {
//     return false
//   }

//   return new Promise(async (resolve, reject) => {
//     try {
//       if (!chat.data?.info || (!threadId && typeof data === 'object')) {
//         threadId = uuidv4()
//         let iniData = {}
//         Object.keys(data || {}).map((item) => {
//           iniData[item] = {
//             ...data[item],
//             verified: false,
//             timestamp: null
//           }
//         })

//         const getAvailableKeys = (data, currentData = {}) => {
//           return Object.keys(data || {}).filter((key) => {
//             const field = data[key];

//             if (field.timestamp !== null) {
//               return false;
//             }

//             if (field.end === true) {
//               return false;
//             }

//             if (field.has) {
//               const dependencies = field.has.split('|');
//               return dependencies.every(dep => {
//                 if (typeof currentData[dep] === 'boolean') {
//                   return currentData[dep] === true;
//                 }
//                 return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
//               });
//             }

//             return true;
//           });
//         };

//         const availableKeys = getAvailableKeys(iniData, chat.data || {});
//         const requiredKeys = availableKeys.filter(key => iniData[key].required === true);
//         const nonRequiredKeys = availableKeys.filter(key => !iniData[key].required);

//         const keysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;
//         const key = keysToUse[Math.floor(Math.random() * keysToUse.length)]


//         const answerPrompt = () => {
//           return `**Información de la pregunta "${key}"** 
//           - Descripción de la pregunta: ${chat.data.info[key]?.description}
//           - Tipo de respuesta: ${chat.data.info[key]?.type}
//           `
//         }

//         console.log('anserprompt1')

//         chat.action = action || []

//         chat.data = {
//           info: {
//             ...iniData,
//             [key]: {
//               ...iniData[key],
//               verified: false,
//               timestamp: new Date().toISOString()
//             }
//           }
//         }

//         await dbChat.insert(chat)
//         await fnAgent({
//           res,
//           token,
//           prompt: answerPrompt(),
//           userId,
//           agentId,
//           chatId,
//           threadId,
//           docId
//         })

//         console.log('step3')

//         resolve({
//           success: true,
//           threadId
//         })
//       } else {
//         const info = Object.values(chat.data.info || {})
//           .map(item => item.timestamp).filter(Boolean)
//           .sort().pop()

//         const key = Object.keys(chat.data.info || {}).find(key => chat.data.info[key].timestamp === info)

//         const assistantSystemPrompt = [{
//           role: 'user',
//           content: `
// Actúa como un asistente experto en procesamiento de datos.     

// Devuelve un JSON con la siguiente estructura:
// {
//   "value": "valor del campo si es válido",
//   "accuracy": 8, // Nivel de acierto de 0-10 (0=totalmente incorrecto, 10=perfecto)
//   "confidence": 7, // Nivel de confianza de 0-10 (0=no sabe, 10=totalmente seguro)
//   "feedback": "breve explicación del nivel de acierto"
// }

// Formato de la pregunta:
// - ${prompt}

// Formato del tipo: 
//  - ${chat.data.info[key].type}

// Descripción del campo pendiente:	
//  - ${chat.data.info[key].description}

// CRITERIOS DE EVALUACIÓN:
// - accuracy 0-3: Respuesta completamente incorrecta o irrelevante
// - accuracy 4-6: Respuesta parcialmente correcta pero confusa
// - accuracy 7: Respuesta aceptable pero necesita aclaración
// - accuracy 8-10: Respuesta correcta y clara

// - confidence 0-3: Usuario no sabe o está muy confundido
// - confidence 4-6: Usuario está inseguro o necesita ayuda
// - confidence 7-10: Usuario está seguro de su respuesta

// IMPORTANTE: Si el usuario dice salir de la automatización | documento acompañado de "salir", "parar", "cancelar", "terminar", "desconectar", "no más", "basta", "ya no", "detener", "interrumpir", "abandonar", "dejar", "cesar", "finalizar", "concluir", "acabar", "cerrar", "no quiero continuar", "ya no quiero", "me aburro", "es suficiente", "ya está bien", "no más preguntas", "me aburro", "es suficiente", "ya está bien" 
// No confundir nunca con la respuesta si es un booleano.

// {
//   "type": "exit-automate",
//   "value": "exit",
//   "accuracy": 10,
//   "confidence": 10,
//   "feedback": "Usuario quiere salir de la automatización"
// }

// Devuelve ÚNICAMENTE el JSON, sin texto adicional.`
//         }, {
//           role: 'user',
//           content: prompt
//         }]

//         const assistantResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
//           model: "gpt-4o-mini",
//           temperature: 0.7,
//           max_tokens: 2096,
//           messages: assistantSystemPrompt
//         }, {
//           headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${token}`,
//           }
//         });

//         const value_response = extractCodeBlocks(assistantResponse.data.choices[0].message.content)


//         let json_response
//         try {
//           if (value_response && value_response.length >= 2) {
//             json_response = JSON.parse(value_response[1])
//           } else {
//             console.error('Invalid value_response structure:', value_response)
//             throw new Error('Invalid response structure')
//           }
//         } catch (parseError) {
//           console.error('Error parsing JSON response:', parseError)

//           await sendTextData({
//             res,
//             text: 'Lo siento, hubo un error procesando tu respuesta. Por favor, intenta de nuevo.',
//             type: 'text',
//             conf: {
//               userId: id,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId,
//               docId: docId
//             }
//           })

//           resolve({
//             success: false,
//             text: 'Error parsing response'
//           })
//           return
//         }

//         if (json_response?.type === 'exit-automate') {
//           try {
//             const dbChat = await connectDB(`db_${userId}_chat`)
//             const chat = await dbChat.get(chatId)

//             chat.data = {}
//             chat.action = {}
//             chat.threadId = null

//             await dbChat.insert(chat)
//           } catch (error) {
//             console.error('Error clearing chat automation data from assistantAgent:', error)
//           }

//           const exitMessages = [
//             '¡Perfecto! He salido del modo automatización. ¿En qué más puedo ayudarte?',
//             'Entendido, he terminado la automatización. ¿Hay algo más en lo que pueda asistirte?',
//             '¡Listo! Ya no estoy en modo automatización. ¿Qué te gustaría hacer ahora?',
//             'De acuerdo, he cancelado la automatización. ¿En qué puedo ayudarte?',
//             '¡Perfecto! He salido del proceso automatizado. ¿Qué necesitas ahora?',
//             'Entendido, he parado la automatización. ¿Hay algo más que quieras hacer?',
//             '¡Listo! He terminado con la automatización. ¿En qué más puedo ser útil?',
//             'De acuerdo, he desconectado del modo automatización. ¿Qué te gustaría hacer?'
//           ]

//           const randomMessage = exitMessages[Math.floor(Math.random() * exitMessages.length)]

//           await sendTextData({
//             res,
//             text: randomMessage,
//             type: 'text',
//             conf: {
//               userId: userId,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId
//             }
//           })

//           resolve({
//             success: true,
//             data: { type: 'exit-automate' }
//           })
//           return
//         }

//         const currentAttempts = chat.data.info[key]?.attempts || 0
//         const maxAttempts = 3

//         if (json_response.accuracy < 7) {
//           chat.data.info[key] = {
//             ...chat.data.info[key],
//             attempts: currentAttempts + 1,
//             lastResponse: json_response,
//             timestamp: new Date().toISOString()
//           }

//           await dbChat.insert(chat)

//           if (currentAttempts < maxAttempts) {
//             await generateGuidedQuestion({
//               res,
//               token,
//               key,
//               chat,
//               json_response,
//               userId,
//               agentId,
//               chatId,
//               threadId
//             })
//           } else {
//             await moveToNextQuestion({
//               res,
//               token,
//               chat,
//               userId,
//               agentId,
//               chatId,
//               threadId
//             })
//           }

//           resolve({
//             success: true,
//             data: json_response
//           })
//           return
//         }

//         chat.data = {
//           ...chat.data,
//           [key]: json_response.value,
//           info: {
//             ...chat.data.info,
//             [key]: {
//               ...chat.data.info[key],
//               verified: true,
//               attempts: 0,
//               accuracy: json_response.accuracy,
//               confidence: json_response.confidence
//             }
//           }
//         }

//         await dbChat.insert(chat)

//         chat = await dbChat.get(chat._id)
//         if (chat.data.info[key]?.end === true) {

//           chat.data = {
//             ...chat.data,
//             [key]: json_response.value,
//             info: {
//               ...chat.data.info,
//               [key]: {
//                 ...chat.data.info[key],
//                 verified: true,
//                 attempts: 0,
//                 accuracy: json_response.accuracy,
//                 confidence: json_response.confidence
//               }
//             }
//           }

//           await dbChat.insert(chat)

//           await sendTextData({
//             res,
//             data: {
//               text: chat.action.text || 'Proceso completado exitosamente',
//               variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//                 key,
//                 value,
//                 description: chat.data.info?.[key]?.description || '',
//                 type: chat.data.info?.[key]?.type || '',
//               })),
//               action: chat.action.automate || []
//             },
//             type: 'automate',
//             conf: {
//               userId: userId,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId
//             }
//           })

//           resolve({
//             success: true,
//             data: { type: 'end-process' }
//           })
//           return
//         }

//         const getAvailableKeysForNext = (info, currentData = {}) => {
//           return Object.keys(info || {}).filter((key) => {
//             const field = info[key];

//             if (field.timestamp !== null || field.verified === true) {
//               return false;
//             }

//             if (field.end === true) {
//               return false;
//             }

//             if (field.has) {
//               const dependencies = field.has.split('|');
//               return dependencies.every(dep => {
//                 if (typeof currentData[dep] === 'boolean') {
//                   return currentData[dep] === true;
//                 }
//                 return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
//               });
//             }

//             return true;
//           });
//         };

//         const availableKeys = getAvailableKeysForNext(chat.data.info, chat.data);

//         if (availableKeys.length === 0) {
//           await sendTextData({
//             res,
//             data: {
//               text: chat.action.text || 'Proceso completado exitosamente',
//               variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//                 key,
//                 value,
//                 description: chat.data.info?.[key]?.description || '',
//                 type: chat.data.info?.[key]?.type || '',
//               })),
//               action: chat.action.automate || []
//             },
//             type: 'automate',
//             conf: {
//               userId: userId,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId
//             }
//           })

//           resolve({
//             success: true,
//             data: { type: 'end-process' }
//           })
//           return
//         }

//         const hasDependentKeys = availableKeys.filter(key => {
//           const field = chat.data.info[key];
//           if (!field.has) return false;

//           const dependencies = field.has.split('|');
//           return dependencies.some(dep => {
//             const depField = chat.data.info[dep];
//             if (!depField) return false;

//             if (depField.timestamp) {
//               const depTime = new Date(depField.timestamp);
//               const now = new Date();
//               const diffSeconds = (now - depTime) / 1000;
//               return diffSeconds < 5;
//             }
//             return false;
//           });
//         });

//         const keysToUse = hasDependentKeys.length > 0 ? hasDependentKeys : availableKeys;

//         const requiredKeys = keysToUse.filter(key => chat.data.info[key].required === true);
//         const nonRequiredKeys = keysToUse.filter(key => !chat.data.info[key].required);

//         const finalKeysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;
//         const keyPrompt = finalKeysToUse[Math.floor(Math.random() * finalKeysToUse.length)];

//         if (!keyPrompt) {
//           await sendTextData({
//             res,
//             data: {
//               text: chat.action.text || 'Proceso completado exitosamente',
//               variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//                 key,
//                 value,
//                 description: chat.data.info?.[key]?.description || '',
//                 type: chat.data.info?.[key]?.type || '',
//               })),
//               action: chat.action.automate || []
//             },
//             type: 'automate',
//             conf: {
//               userId: userId,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId
//             }
//           })

//           resolve({
//             success: true,
//             data: { type: 'end-process' }
//           })
//           return
//         }

//         const answerPrompt = () => {
//           const fieldInfo = chat?.data?.info[keyPrompt];
//           if (!fieldInfo) {
//             console.error('Field info not found for key:', keyPrompt);
//             return 'Error: Información del campo no encontrada';
//           }
//           return ` - "${keyPrompt}" (${fieldInfo.type || 'text'}): ${fieldInfo.description || 'Sin descripción'}`
//         }

//         chat.data = {
//           ...chat.data,
//           [key]: json_response.value,
//           info: {
//             ...chat.data.info,
//             [key]: {
//               ...chat.data.info[key],
//               verified: true,
//               attempts: 0,
//               accuracy: json_response.accuracy,
//               confidence: json_response.confidence
//             },
//             [keyPrompt]: {
//               ...chat.data.info[keyPrompt],
//               verified: false,
//               timestamp: new Date().toISOString(),
//               attempts: 0
//             }
//           }
//         }

//         await dbChat.insert(chat)

//         let _keys = Object.keys(chat.data.info || {})
//         let isAllData = true

//         for (const key of _keys) {
//           const field = chat.data.info[key];

//           if (!field.has || (field.has && field.has.split('|').every(dep => {
//             if (typeof chat.data[dep] === 'boolean') {
//               return chat.data[dep] === true;
//             }
//             return chat.data[dep] !== undefined && chat.data[dep] !== null && chat.data[dep] !== '';
//           }))) {
//             if (field.required === true || !field.has) {
//               if (!chat.data[key] && key !== "undefined") {
//                 isAllData = false;
//               }
//             }
//           }
//         }

//         if (!isAllData) {
//           await fnAgent({
//             res,
//             token,
//             prompt: answerPrompt(),
//             userId,
//             agentId,
//             chatId,
//             threadId,
//             docId
//           })
//         } else {
//           await sendTextData({
//             res,
//             data: {
//               text: chat.action.text,
//               variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//                 key,
//                 value,
//                 description: chat.data.info?.[key]?.description || '',
//                 type: chat.data.info?.[key]?.type || '',
//               })),
//               action: chat.action.automate || []
//             },
//             type: 'automate',
//             conf: {
//               userId: userId,
//               agentId: agentId,
//               chatId: chatId,
//               threadId: threadId
//             }
//           })
//         }

//         resolve({
//           success: true,
//           data: json_response
//         })
//       }

//     } catch (error) {
//       reject({
//         success: false,
//         error: 'Error al procesar la solicitud'
//       });
//     }
//   });
// };

// const languageToLan = async ({ text, language = "español", token = null }) => {
//   try {
//     let systemPrompt = []

//     if (text.name && text.description) {
//       systemPrompt = [{
//         role: 'user',
//         content: `
//       Eres un experto en traducciones.
//       Traduceme el siguiente texto al ${language}:
//       Texto Name:${text.name}
//       Texto Description:${text.description}

//       *Reglas*
//       - Devuelve el texto traducido en el mismo idioma que el texto original

//       Devuelve en el formato: 

//       {
//         "name": "nombre traducido",
//         "description": "descripción traducida"
//       }
//       `}]
//     } else {
//       systemPrompt = [{
//         role: 'user',
//         content: `
//       Eres un experto en traducciones.
//       Traduceme el siguiente texto al ${language}:
//       Texto :${text}

//       *Reglas*
//       - Devuelve el texto traducido en el mismo idioma que el texto original
//       - No devuelvas nada más que el texto traducido
//       `}]
//     }


//     const response = await axios.post("https://api.openai.com/v1/chat/completions", {
//       model: "gpt-4o-mini",
//       temperature: 0.7,
//       max_tokens: 2096,
//       messages: systemPrompt
//     }, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${token}`,
//       }
//     });


//     const value_response = extractCodeBlocks(response.data.choices[0].message.content)

//     if (typeof value_response[1] === 'object') {
//       return JSON.parse(value_response[1])
//     } else {
//       return value_response[1]
//     }

//   } catch (error) {
//     console.error('Error in languageToLan:', error);
//     return "español"
//   }
// }

// const generateGuidedQuestion = async ({
//   res,
//   token,
//   key,
//   chat,
//   json_response,
//   userId,
//   agentId,
//   chatId,
//   threadId
// }) => {
//   try {
//     console.log('generateGuidedQuestion called with:', { key, accuracy: json_response.accuracy, confidence: json_response.confidence })

//     const currentAttempts = chat.data.info[key]?.attempts || 0
//     const accuracy = json_response.accuracy || 0
//     const confidence = json_response.confidence || 0
//     const feedback = json_response.feedback || ""

//     let guidanceLevel = "básico"
//     if (currentAttempts === 2) {
//       guidanceLevel = "muy específico"
//     } else if (currentAttempts === 1) {
//       guidanceLevel = "específico"
//     }

//     let toneLevel = "amable"
//     if (accuracy <= 3) {
//       toneLevel = "muy directo"
//     } else if (accuracy <= 6) {
//       toneLevel = "directo"
//     }

//     console.log('Generating guided question with:', { guidanceLevel, toneLevel, currentAttempts })

//     const systemPrompt = [{
//       role: 'user',
//       content: `
// Eres un asistente experto en ayudar a usuarios que están teniendo dificultades para responder preguntas.

// CONTEXTO:
// - Pregunta original: "${chat.data.info[key].description}"
// - Tipo de dato esperado: ${chat.data.info[key].type}
// - Nivel de acierto de la respuesta anterior: ${accuracy}/10
// - Nivel de confianza del usuario: ${confidence}/10
// - Feedback de la respuesta anterior: "${feedback}"
// - Número de intentos: ${currentAttempts}
// - Nivel de guía requerido: ${guidanceLevel}
// - Tono requerido: ${toneLevel}

// OBJETIVO:
// Genera una pregunta más específica y guiada que ayude al usuario a responder correctamente.

// REGLAS:
// - Si accuracy ≤ 3: El usuario está muy confundido, da ejemplos específicos
// - Si accuracy 4-6: El usuario entiende parcialmente, aclara el formato esperado
// - Si accuracy = 7: El usuario está cerca, solo necesita un pequeño ajuste
// - Si confidence ≤ 3: El usuario no está seguro, ofrece opciones o ejemplos
// - Si confidence 4-6: El usuario está inseguro, confirma que está en el camino correcto
// - Si confidence ≥ 7: El usuario está seguro pero se equivoca, corrige suavemente

// La pregunta debe ser:
// - Máximo 2 frases
// - Muy específica sobre qué necesitas
// - Incluir ejemplos si es necesario
// - Usar el tono apropiado según el nivel de acierto

// Devuelve ÚNICAMENTE la pregunta, sin texto adicional.`
//     }]

//     console.log('Calling OpenAI for guided question...')
//     const response = await axios.post("https://api.openai.com/v1/chat/completions", {
//       model: "gpt-4o-mini",
//       temperature: 0.7,
//       max_tokens: 256,
//       messages: systemPrompt
//     }, {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${token}`,
//       }
//     });

//     const guidedQuestion = response.data.choices[0].message.content
//     console.log('Generated guided question:', guidedQuestion)

//     console.log('Sending guided question to frontend...')
//     await sendTextData({
//       res,
//       text: guidedQuestion,
//       type: 'stream',
//       conf: {
//         userId: userId,
//         agentId: agentId,
//         chatId: chatId,
//         threadId: threadId
//       }
//     })

//     console.log('Guided question sent successfully')

//   } catch (error) {
//     console.error('Error in generateGuidedQuestion:', error);
//     // Fallback a pregunta simple
//     console.log('Using fallback question...')
//     await sendTextData({
//       res,
//       text: `Por favor, intenta responder de nuevo: ${chat.data.info[key].description}`,
//       type: 'text',
//       conf: {
//         userId: userId,
//         agentId: agentId,
//         chatId: chatId,
//         threadId: threadId
//       }
//     })
//   }
// }

// const moveToNextQuestion = async ({
//   res,
//   token,
//   // chat,
//   userId,
//   agentId,
//   chatId,
//   threadId
// }) => {
//   try {

//     const dbChat = await connectDB(`db_${userId}_chat`)

//     let chat = await dbChat.get(chatId)

//     // Marcar la pregunta actual como saltada
//     const currentKey = Object.keys(chat.data.info || {}).find(key =>
//       chat.data.info[key].timestamp && !chat.data.info[key].verified
//     )

//     if (currentKey) {
//       chat.data.info[currentKey] = {
//         ...chat.data.info[currentKey],
//         verified: true,
//         skipped: true,
//         attempts: chat.data.info[currentKey].attempts || 0
//       }
//     }


//     await dbChat.insert(chat)

//     // Buscar la siguiente pregunta disponible
//     const getAvailableKeysForNext = (info, currentData = {}) => {
//       return Object.keys(info || {}).filter((key) => {
//         const field = info[key];

//         if (field.timestamp !== null || field.verified === true) {
//           return false;
//         }

//         // Si el campo tiene .end = true, no está disponible (proceso terminado)
//         if (field.end === true) {
//           return false;
//         }

//         if (field.has) {
//           const dependencies = field.has.split('|');
//           return dependencies.every(dep => {
//             if (typeof currentData[dep] === 'boolean') {
//               return currentData[dep] === true;
//             }
//             return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
//           });
//         }

//         return true;
//       });
//     };

//     const availableKeys = getAvailableKeysForNext(chat.data.info, chat.data);

//     // Si no hay claves disponibles, finalizar el proceso
//     if (availableKeys.length === 0) {
//       console.log('No more available keys in moveToNextQuestion, finishing automation process');

//       await sendTextData({
//         res,
//         data: {
//           text: chat.action.text || 'Proceso completado exitosamente',
//           variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//             key,
//             value,
//             description: chat.data.info?.[key]?.description || '',
//             type: chat.data.info?.[key]?.type || '',
//           })),
//           action: chat.action.automate || []
//         },
//         type: 'automate',
//         conf: {
//           userId: userId,
//           agentId: agentId,
//           chatId: chatId,
//           threadId: threadId
//         }
//       })
//       return
//     }

//     // Priorizar campos con dependencias has que se acaban de contestar
//     const hasDependentKeys = availableKeys.filter(key => {
//       const field = chat.data.info[key];
//       if (!field.has) return false;

//       const dependencies = field.has.split('|');
//       return dependencies.some(dep => {
//         // Verificar si alguna dependencia se acaba de contestar (tiene timestamp reciente)
//         const depField = chat.data.info[dep];
//         if (!depField) return false;

//         // Si la dependencia se contestó en los últimos 5 segundos, priorizar este campo
//         if (depField.timestamp) {
//           const depTime = new Date(depField.timestamp);
//           const now = new Date();
//           const diffSeconds = (now - depTime) / 1000;
//           return diffSeconds < 5;
//         }
//         return false;
//       });
//     });

//     // Si hay campos dependientes recién contestados, usarlos primero
//     const keysToUse = hasDependentKeys.length > 0 ? hasDependentKeys : availableKeys;

//     // Filtrar por requeridos primero, luego no requeridos
//     const requiredKeys = keysToUse.filter(key => chat.data.info[key].required === true);
//     const nonRequiredKeys = keysToUse.filter(key => !chat.data.info[key].required);

//     const finalKeysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;

//     if (finalKeysToUse.length > 0) {
//       const nextKey = finalKeysToUse[Math.floor(Math.random() * finalKeysToUse.length)]

//       // Verificar que nextKey existe antes de usarlo
//       if (!nextKey) {
//         console.log('No valid nextKey found in moveToNextQuestion, finishing process');

//         await sendTextData({
//           res,
//           data: {
//             text: chat.action.text || 'Proceso completado exitosamente',
//             variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//               key,
//               value,
//               description: chat.data.info?.[key]?.description || '',
//               type: chat.data.info?.[key]?.type || '',
//             })),
//             action: chat.action.automate || []
//           },
//           type: 'automate',
//           conf: {
//             userId: userId,
//             agentId: agentId,
//             chatId: chatId,
//             threadId: threadId
//           }
//         })
//         return
//       }

//       chat.data.info[nextKey] = {
//         ...chat.data.info[nextKey],
//         verified: false,
//         timestamp: new Date().toISOString(),
//         attempts: 0
//       }

//       await dbChat.insert(chat)

//       const answerPrompt = () => {
//         const fieldInfo = chat?.data?.info[nextKey];
//         if (!fieldInfo) {
//           console.error('Field info not found for key:', nextKey);
//           return 'Error: Información del campo no encontrada';
//         }
//         return ` - "${nextKey}" (${fieldInfo.type || 'text'}): ${fieldInfo.description || 'Sin descripción'}`
//       }

//       console.log('anserprompt2')

//       await fnAgent({
//         res,
//         token,
//         prompt: answerPrompt(),
//         userId,
//         agentId,
//         chatId,
//         threadId
//       })
//     } else {
//       // No hay más preguntas, finalizar
//       await sendTextData({
//         res,
//         data: {
//           text: chat.action.text || 'Proceso completado exitosamente',
//           variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
//             key,
//             value,
//             description: chat.data.info?.[key]?.description || '',
//             type: chat.data.info?.[key]?.type || '',
//           })),
//           action: chat.action.automate || []
//         },
//         type: 'automate',
//         conf: {
//           userId: userId,
//           agentId: agentId,
//           chatId: chatId,
//           threadId: threadId
//         }
//       })
//     }

//   } catch (error) {
//     console.error('Error in moveToNextQuestion:', error);
//   }
// }

const generateReactApp = async ({ 
  res, 
  token, 
  prompt,
  appData, 
  conf,
  appId
}) => {
  try {
    const { userId, agentId, chatId, appId } = conf;

    // Extraer los datos de la aplicación
    const appName = appData.appName || 'ReactApp';
    const appDescription = appData.appDescription || 'Una aplicación React moderna';
    const appType = appData.appType || 'web';
    const features = appData.features || '';
    const styling = appData.styling || 'moderno';
    const components = appData.components || '';

    // Crear el prompt para generar el código React
    const reactPrompt = `
Genera una aplicación React completa basada en los siguientes requisitos:

**Información de la aplicación:**
- Nombre: ${appName}
- Descripción: ${appDescription}
- Tipo: ${appType}
- Características: ${features}
- Estilo: ${styling}
- Componentes: ${components}

**Requisitos técnicos:**
- Usa React 18+ con hooks
- Usa Tailwind CSS para estilos
- Crea una estructura de archivos organizada
- Incluye componentes reutilizables
- Usa TypeScript para mejor tipado
- Incluye un README.md con instrucciones
- Crea un package.json con dependencias necesarias

**Estructura de archivos requerida:**
- src/App.tsx (componente principal)
- src/components/ (carpeta de componentes)
- src/pages/ (carpeta de páginas)
- src/utils/ (carpeta de utilidades)
- src/types/ (carpeta de tipos TypeScript)
- public/index.html
- package.json
- README.md
- tailwind.config.js
- tsconfig.json

**Reglas importantes:**
- El código debe ser funcional y listo para usar
- Usa las mejores prácticas de React
- Incluye comentarios explicativos
- El diseño debe ser responsive
- Usa iconos de Heroicons o similar
- Incluye estados de carga y error
- Usa React Router para navegación si es necesario

Genera el código completo para cada archivo en formato JSON con la siguiente estructura:
{
  "files": {
    "src/App.tsx": "contenido del archivo",
    "src/components/Header.tsx": "contenido del archivo",
    ...
  }
}
`;

    // Llamar a OpenAI para generar el código
    // const response = await axios.post("https://api.openai.com/v1/chat/completions", {
    //   model: "gpt-4o-mini",
    //   temperature: 0.7,
    //   max_tokens: 4000,
    //   messages: [{
    //     role: 'user',
    //     content: reactPrompt
    //   }]
    // }, {
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `Bearer ${token}`,
    //     stream: true
    //   },
    //   responseType: 'stream'
    // });

    const response = await axios({
      method: 'post',
      url: 'https://api.openai.com/v1/chat/completions',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      data: {
        model: 'gpt-4o-mini',
        messages: [{
          role: 'user',
          content: reactPrompt
        }],

        stream: true
      },
      responseType: 'stream'
    });



    let text = ''
      let buffer = ''
      const MIN_CHUNK_SIZE = 50



    response.data.on('data', async chunk => {
      const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.replace('data: ', '');
          if (jsonStr === '[DONE]') {
            // Send any remaining buffer content
            if (buffer.length > 0) {
              await sendTextData({
                res,
                data: {
                  path: prompt.path,
                  buffer,
                },
                type: 'app',
                conf: {
                  // threadId: threadId,
                  // docId: docId
                  appId: appId
                }
              })
              text += buffer
              buffer = ''
            }
            return;
          }

          try {
            const json = JSON.parse(jsonStr);
            const content = json.choices?.[0]?.delta?.content;

            if (content) {
              buffer += content
             
              // Send chunk when it reaches minimum size
              if (buffer.length >= MIN_CHUNK_SIZE) {
                // sconsole.log('buffer', buffer)
                await sendTextData({
                  res,
                  data: {
                    path: prompt.path,
                    buffer,
                  },
                  type: 'app',
                  conf: {
                    // threadId: threadId,
                    // docId: docId
                    appId: appId
                  }
                })
                text += buffer
                buffer = ''
              }
            }
          } catch (err) {
            console.error('Error al parsear JSON:', err.message);
          }
        }
      }
    });

    response.data.on('end', async () => {
      
      // console.log('step6 generateReactApp', text)
      
      
      if (userId && agentId && chatId) {
        await sendTextData({
          res,
          data: {
            path: prompt.path,
            buffer: text,
          },
          type: 'app',
          conf: {
            userId: userId,
            agentId: agentId,
            chatId: chatId,
            // threadId: threadId,
            // docId: docId,
            appId: appId
          }
        })
      }

      res.end();
      return {
        success: true,
        text: text
      }
    });

    response.data.on('error', err => {
      console.error('Error de stream:', err.message);
      return {
        success: false,
        text: 'Error al procesar la solicitud2'
      }
    });

    // const generatedCode = response.data.choices[0].message.content;
    // console.log('generatedCode', generatedCode)
    // // Extraer el JSON del código generado
    // const codeMatch = generatedCode.match(/\{[\s\S]*\}/);
    // if (!codeMatch) {
    //   throw new Error('No se pudo extraer el código JSON');
    // }

    // const filesData = JSON.parse(codeMatch[0]);

    // console.log('filesData', filesData)
    // // Guardar los archivos en la base de datos
    // const dbApp = await connectDB(`db_${userId}_app`);

    // let doc;
    // try {
    //   doc = await dbApp.get(appId);
    // } catch (err) {
    //   if (err.statusCode === 404) {
    //     doc = { _id: appId, files: {} };
    //   } else {
    //     throw err;
    //   }
    // }

    // // Actualizar los archivos
    // doc.files = { ...doc.files, ...filesData.files };

    // await dbApp.insert(doc);

    // // Enviar la respuesta al frontend
    // await sendTextData({
    //   res,
    //   data: {
    //     files: doc.files,
    //     appName,
    //     appDescription,
    //     appType
    //   },
    //   type: 'app',
    //   conf: {
    //     userId,
    //     agentId,
    //     chatId,
    //     appId
    //   }
    // });

  } catch (error) {
    console.error('Error generating React app:', error);

    await sendTextData({
      res,
      text: 'Error al generar la aplicación React. Por favor, intenta de nuevo.',
      type: 'text',
      conf: {
        userId: conf.userId,
        agentId: conf.agentId,
        chatId: conf.chatId
      }
    });
  }
};

module.exports = {
  meetGPT,
  fnPrompt
};

// const cleanDataObject = (obj) => {
//   if (typeof obj !== 'object' || obj === null) {
//     return obj;
//   }

//   const cleaned = {};

//   for (const [key, value] of Object.entries(obj)) {
//     if (key === '_id' || key === '_rev') {
//       continue;
//     }

//     if (value === undefined || value === null || value === '') {
//       continue;
//     }

//     if (typeof value === 'object') {
//       continue;
//     }

//     cleaned[key] = value;
//   }

//   return cleaned;
// };

// Función para generar preguntas guiadas según el nivel de acierto

















// ------------------------------------------------------------
