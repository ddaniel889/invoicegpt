const axios = require("axios");
// const { OpenAIStream, StreamingTextResponse } = require("ai");
const tiktoken = require("tiktoken");
// const fs = require('fs');
// const path = require('path');
const { v4: uuidv4 } = require('uuid');

const { extractCodeBlocks } = require("./automate/utils");
const { connectDB } = require("../controllers/utils");
const { updateAccount } = require('./user');

const { sendTextData } = require('./processChat.js');
const { fn } = require("jquery");

// const chartTemplates = {
//   flow: `
// \`\`\`mermaid
// graph TD
//     A[Inicio] --> B[Proceso]
//     B --> C[Fin]
// \`\`\``,

//   pie: `
// \`\`\`mermaid
// pie
//     title Distribución
//     "A" : 30
//     "B" : 70
// \`\`\``,

//   sequence: `
// \`\`\`mermaid
// sequenceDiagram
//     A->>B: Mensaje
//     B-->>A: Respuesta
// \`\`\``,

//   bar: `
// \`\`\`mermaid
// bar
//     title Valores
//     "A" : 20
//     "B" : 30
//     "C" : 50
// \`\`\``
// };


const meetGPT = async ({
  id,
  res,
  prompt,
  token,
  language,
  description,
  tone,
  answer,
  agentId,
  chatId,
  threadId,
  replyId
}) => {
  return new Promise(async (resolve, reject) => {
    try {
      const start = performance.now()

      const skProjRegex = /^sk-proj-[A-Za-z0-9-_]{100,}$/;
      if (skProjRegex.test(prompt)) {
        const userData = {
          id: id,
          tokenGPT: prompt
        }
        await updateAccount(userData);
        const text = `El token ha sido ingresado correctamente. ¡Acceso autorizado! 🎉`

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


      // INI MEET GPT
      const inputTokenPricePerThousand = 0.15 // $0.15 por 1,000,000 tokens
      const outputTokenPricePerThousand = 0.6 // $0.60 por 1,000,000 tokens
      const enc = tiktoken.encoding_for_model('gpt-4o-mini')


      let systemPrompt = `
      Eres un agente que tiene que devolverme un JSON con el siguiente formato:

      {
        "type": "table" | "automate" | "action" | "graph" | "api" | "other" | "audio" | "image" | "online" | "edit-doc" | "edit-active" | "edit-contact" | "edit-agent" | "add-doc" | "add-active" | "add-contact" | "add-agent" | "delete-doc" | "delete-active" | "delete-contact" | "delete-agent" | "search-doc" | "search-active" | "search-contact" | "search-agent",
      }

        TYPE según la consulta del cliente:
      - table: Si el usuario te pide una tabla
      - automate: Si el usuario te pide una automatización
      - action: Si el usuario te pide una acción
      - graph: Si el usuario te pide una gráfica
      - api: Si el usuario te pide una conexión api
      - audio: Si el usuario te pide un audio o voz
      - image: Si el usuario te pide una imagen
      - online: Si el usuario te pide una conexión online o buscar cualquier cosa en internet
      - other: Si no está buscando nada en especifico o no se puede determinar el tipo
       Especiales:
      - edit-docs: Si el usuario te pide editar un documento
      - edit-assets: Si el usuario te pide editar un activo
      - edit-contacts: Si el usuario te pide editar un contacto
      - edit-agents: Si el usuario te pide editar un agente
      - add-docs: Si el usuario te pide agregar un documento
      - add-assets: Si el usuario te pide agregar un activo
      - add-contacts: Si el usuario te pide agregar un contacto
      - add-agents: Si el usuario te pide agregar un agente
      - delete-docs: Si el usuario te pide eliminar un documento
      - delete-assets: Si el usuario te pide eliminar un activo
      - delete-contacts: Si el usuario te pide eliminar un contacto
      - delete-agents: Si el usuario te pide eliminar un agente
      - search-docs: Si el usuario te pide un documento o quiere buscarlo
      - search-assets: Si el usuario te pide un activo, producto, servicio o quiere buscarlo
      - search-contacts: Si el usuario te pide un contacto o quiere buscarlo
      - search-agents: Si el usuario te pide un agente o quiere buscarlo
      `


      let json_response = null

      // console.log('threadId', threadId)
      console.log('replyId', replyId)

      if (!threadId && !replyId) {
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


        const value_response = extractCodeBlocks(pre_response.data.choices[0].message.content)
        json_response = JSON.parse(value_response[1])
      }



      console.log('json_response', json_response)
      // json_response.sql.push(prompt)

      if (json_response?.type == 'api') {

        sendTextData({
          res,
          text: 'google',
          type: 'text'
        })

        resolve({
          success: true,
          text: 'Mira tu nueva api'
        })

        return false
      } else if (json_response?.type === 'online') {

        const systemPrompt = `
        Eres un agente que tiene que devolverme una respuesta sobre este tema:
        ${prompt}
        `
        // gpt-4o-mini-search-preview 
        // gpt-4o-search-preview

        const online = await axios.post(`https://api.openai.com/v1/chat/completions`, {
          model: "gpt-4o-mini-search-preview",
          // temperature: 0.7,
          max_tokens: 2096,
          web_search_options: {
            search_context_size: "low",
            user_location: {
              type: "approximate",
              approximate: {
                country: "GB",
                city: "London",
                region: "London"
              }
            }
          },
          messages: [{
            role: 'user',
            content: systemPrompt
          }]
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        // console.log('online', online.data.choices)

        const onlineText = online.data.choices[0].message.content
        const onlineAnnotations = online.data.choices[0].message.annotations

        console.log('onlineText', onlineText)
        console.log('onlineAnnotations', onlineAnnotations)
        sendTextData({
          res,
          data: {
            text: onlineText,
            annotations: onlineAnnotations
          },
          type: 'online',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

      } else if (json_response?.type === 'image') {

        const systemPrompt = `
        Eres un agente que tiene que devolverme una imagen con el siguiente prompt:
        ${prompt}
        `

        const image = await axios.post(`https://api.openai.com/v1/images/generations`, {
          prompt: systemPrompt,
          n: 1,
          size: "1024x1024"
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });


        sendTextData({
          res,
          data: image.data.data[0].url,
          type: 'image',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

      } else if (json_response?.type === 'audio') {


        const scriptPrompt = `
        Eres un guionista experto. Basándote en este prompt:
        "${prompt}"
        
        Genera un guion natural y conversacional que capture la esencia del mensaje. 
        El guion debe ser claro, conciso y sonar natural al ser leído en voz alta.
        No incluyas acotaciones ni indicaciones de guion, solo el texto a ser narrado.
        Limita la respuesta a 2-3 oraciones.`

        const scriptResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 256,
          messages: [{
            role: 'user',
            content: scriptPrompt
          }]
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          }
        });

        const script = scriptResponse.data.choices[0].message.content;
        // const systemPrompt = `
        // Eres un agente que tiene que devolverme un audio con el siguiente prompt:
        // ${prompt}
        // `
        const audio = await axios.post(`https://api.openai.com/v1/audio/speech`, {
          input: script,
          model: "tts-1",
          voice: "alloy",
          response_format: "mp3",
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          responseType: 'arraybuffer'
        });

        // Convertir el arraybuffer a base64
        const base64Audio = Buffer.from(audio.data).toString('base64');
        const audioBase64 = `data:audio/mp3;base64,${base64Audio}`;

        console.log('audio base64 length:', audioBase64.length);

        sendTextData({
          res,
          data: audioBase64,
          type: 'audio',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

        resolve({
          success: true,
          text: 'Mira tu nuevo audio'
        })
        return false

      } else if (json_response?.type === 'action' || json_response?.type === 'automate') {
        console.log('json_response.data automate | action', json_response.data)




        // console.log('systemPrompt', token)

        // const { success, text } = await sendRealTime({
        //   res,
        //   token,
        //   systemPrompt,
        //   userId: id,
        //   agentId,
        //   chatId
        // })


        // console.log('success', res1)

        // if (!success) {
        //   resolve({
        //     success: false,
        //     text: 'Error al procesar la solicitud'
        //   })
        //   return false
        // }




        // Ejecutar ambas llamadas en paralelo
        const systemPrompt1 = [{
          role: 'user',
          content: `Dame un texto de 20 palabras como respuesta a la siguiente pregunta:`
        }, {
          role: 'user',
          content: prompt
        }]

        console.log('systemPrompt1', systemPrompt1)

        const realtimeResult = await sendRealTime({
          res,
          token,
          systemPrompt: systemPrompt1,
          userId: id,
          agentId,
          chatId
        })

        if (!realtimeResult.success) {
          resolve({
            success: false,
            text: 'Error al procesar la solicitud'
          })
          return false
        }

        const systemPrompt2 = `
        Eres un agente y vas a devolverme una lista como sobre este
        tema: ${prompt}

        Basándote en esta respuesta previa: "${realtimeResult.text}"

        [{
          icon: "🔍",
          title: "titulo de la pregunta",
          text: "texto de la pregunta",
          sql: {
            selector: "codigo del selector couchdb"
          }
        }, ..]
        `

        sendTextData({
          res,
          text: 'e',
          type: 'pause'
        })

        const actionResult = await axios.post("https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 2096,
            messages: [{
              role: 'user',
              content: [{
                type: 'text',
                text: systemPrompt2
              }]
            }],
          }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });


        console.log('actionResult', actionResult.data)

        if (!actionResult.data.choices[0].message.content) {
          resolve({
            success: false,
            text: 'Error al procesar la solicitud'
          })
          return false
        }

        const value_response = extractCodeBlocks(actionResult.data.choices[0].message.content)
        const json_response_data = JSON.parse(value_response[1])



        console.log('json_response_data', json_response_data)
        await sendTextData({
          res,
          data: json_response_data,
          type: 'action',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
        // sendTextData({
        //   res,
        //   text: '',
        //   type: 'pause'
        // })

        resolve({
          success: true,
          text: 'Mira tu nueva automatizacion'
        })
        return false
      } else if (json_response?.type === 'graph') {

        const json_response = await axios.post("https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 2096,
            messages: [{
              role: 'user',
              content: [{
                type: 'text',
                text: `Analiza el siguiente texto y crea una visualización de datos apropiada:

${systemPrompt}

Basándote en el contenido, genera un JSON con la siguiente estructura:
{
  "type": "graph",
  "style": "pie|bar|flow|sequence", // Elige el estilo más apropiado para los datos
  "data": {
    "title": "Título descriptivo de la visualización",
    // Para gráficos de pie:
    "slices": [
      {"label": "Categoría 1", "value": 30},
      {"label": "Categoría 2", "value": 70}
    ],
    // Para gráficos de barras:
    "bars": [
      {"label": "Categoría 1", "value": 20},
      {"label": "Categoría 2", "value": 30}
    ],
    // Para diagramas de flujo:
    "nodes": [
      {"id": "A", "label": "Inicio"},
      {"id": "B", "label": "Proceso"},
      {"id": "C", "label": "Fin"}
    ],
    "edges": [
      {"from": "A", "to": "B"},
      {"from": "B", "to": "C"}
    ],
    // Para diagramas de secuencia:
    "participants": ["A", "B"],
    "messages": [
      {"from": "A", "to": "B", "text": "Mensaje"},
      {"from": "B", "to": "A", "text": "Respuesta"}
    ]
  }
}

Elige el tipo de visualización más apropiado basándote en los datos y el contexto proporcionado.`
              }],
            }],
          }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });


        console.log('json_response.data', json_response.data.choices[0].message.content)

        // const json_response_data = JSON.parse(json_response.data.choices[0].message.content)

        const value_response = extractCodeBlocks(json_response.data.choices[0].message.content)
        const json_response_data = JSON.parse(value_response[1])
        console.log('json_response_data', json_response_data)
        // for (let i = 0; i < 2; i++) {
        //   res.write(
        //     JSON.stringify({
        //       type: 'info',
        //       // timestamp: '',
        //       timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
        //       data: {
        //         id: '123',
        //         type: 'graph',
        //         text: json_response.data,
        //       },
        //     }) + '\n'
        //   )
        // }

        // console.log('json_response_data', json_response_data)

        sendTextData({
          res,
          data: json_response_data,
          type: 'graph',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })
        sendTextData({
          res,
          text: 'ee',
          type: 'pause'
        })
        resolve({
          success: true,
          text: 'Mira tu nueva grafica'
        })

        return false
      } else if (json_response?.type === 'table') {
        json_response.data = [{
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '123-456-7890',
        }, {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '123-456-7890',
        }, {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '123-456-7890',
        }, {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '123-456-7890',
        }]


        await sendTextData({
          res,
          data: json_response.data,
          type: 'table',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })

        // sendTextData(res, 'ee', 'pause')
        resolve({
          success: true,
          text: 'Mira tu nueva tabla'
        })

        return false
      } else if (json_response?.type === 'other') {

        let systemPrompt =
          `Eres un agente que tiene las siguientes reglas:

       Necesito que me respondas en este lenguaje: ${language || "español"}, 
      
      Adapta el **tono de la respuesta** según la siguiente escala:
      - 0 = Muy coloquial
      - 5 = Muy formal  
      Utiliza un tono nivel: ${tone || 3}.

  - **Extensión de la respuesta** (escala del 1 al 5):
    - 1 = Muy corta (una o dos frases)
    - 5 = Muy larga (respuesta detallada, varios párrafos si es necesario)
     Nivel de extensión solicitado: ${answer || 3}

      Ten en cuenta la siguiente configuración adicional para tu respuesta:
      ${description}
      

      ** Reglas importantes **
      El type solo puede ser: assets, contacts, docs, other, graph, api`


        systemPrompt = [{
          role: 'user',
          content: systemPrompt
        }, {
          role: 'user',
          content: prompt
        }]

        const { success, text } = await sendRealTime({
          res,
          token,
          systemPrompt,
          userId: id,
          agentId,
          chatId
        })

        console.log('success', success)
        console.log('text', text)

        resolve({
          success: true,
          text: text
        })

      }


      if(replyId){
        console.log('replyId', replyId)

        // const reply = await connectDB(`db_${id}_chat`)
        // const result = await reply.find({
        //   selector: {
        //     _id: chatId
        //   },
        //   limit: 1
        // })
        // const chat = result.docs[0]
        // console.log('chat', chat)
        // const message = chat.messages.find(message => message.timestamp === replyId)
        // console.log('message', message)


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
          // threadId: message.threadId
        })

        console.log('response', response)

        resolve({
          success: true,
          text: response.text
        })
        return false
        
        
      }

      if (threadId || json_response?.type === 'add-doc' || json_response?.type === 'add-active' || json_response?.type === 'add-contact' || json_response?.type === 'add-agent') {
        console.log('json_response assets', json_response)

        await assistantAgent({
          res,
          token,
          prompt,
          userId: id,
          agentId,
          chatId,
          data: {
            // "nombre": "Nombre de la persona",
            // "email": "email de la persona",
            // "telefono": "telefono de la persona",
            // "empresa": "nombre de la empresa",
            // "cargo": "cargo de la persona",
            // "descripcion": "descripcion de la persona",
           "coloreyes": "color de ojos"
            // "imagen": "imagen de la persona"
          }
        })

        // await sendTextData({
        //   res,
        //   data: {

        //   },
        //   type: 'assistant',
        //   conf: {
        //     userId: id,
        //     agentId: agentId,
        //     chatId: chatId
        //   }
        // })


        // const systemPrompt = [{
        //   role: 'user',
        //   content: `Dame una respuesta sobre este tema: ${prompt}`
        // }, {
        //   role: 'user',
        //   content: prompt
        // }]



        // await sendRealTime({
        //   res,
        //   token,
        //   systemPrompt,
        //   userId: id,
        //   agentId,
        //   chatId
        // })
        resolve({
          success: true,
          text: 'Mira tu nueva tabla'
        })
        return false

      } else if (json_response?.type === 'edit-doc' || json_response?.type === 'edit-active' || json_response?.type === 'edit-contact' || json_response?.type === 'edit-agent') {
        console.log('json_response --assets', json_response)

        await sendTextData({
          res,
          data: {

          },
          type: 'assistant',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })


        const systemPrompt = [{
          role: 'user',
          content: `Dame una respuesta sobre este tema: ${prompt}`
        }, {
          role: 'user',
          content: prompt
        }]



        await sendRealTime({
          res,
          token,
          systemPrompt,
          userId: id,
          agentId,
          chatId
        })
        resolve({
          success: true,
          text: 'Mira tu nueva tabla'
        })
        return false

      } else if (json_response?.type === 'delete-doc' || json_response?.type === 'delete-active' || json_response?.type === 'delete-contact' || json_response?.type === 'delete-agent') {
        console.log('json_response assets', json_response)

        await sendTextData({
          res,
          data: {

          },
          type: 'assistant',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId
          }
        })


        const systemPrompt = [{
          role: 'user',
          content: `Dame una respuesta sobre este tema: ${prompt}`
        }, {
          role: 'user',
          content: prompt
        }]



        await sendRealTime({
          res,
          token,
          systemPrompt,
          userId: id,
          agentId,
          chatId
        })
        resolve({
          success: true,
          text: 'Mira tu nueva tabla'
        })
        return false

      } else if (json_response?.type === 'search-docs' || json_response?.type === 'search-assets' || json_response?.type === 'search-contacts' || json_response?.type === 'search-agents') {
        console.log('search json_response assets', json_response)

        
        const type = json_response?.type.split('-')[1]

        const db = await connectDB(`db_${id}_${type}`)
        const result = await db.find({
          selector: {
            _id: json_response?.id
          },
          limit: 1
        })

        let doc = null
        if(result.docs.length > 0){
          doc = result.docs[0]
        }

        await sendTextData({
          res,
          data: {
            id: doc?._id,
            type: type,
            data: doc
          },
          type: 'viewer',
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



const sendRealTime = async ({
  res,
  token,
  systemPrompt,
  userId = null,
  agentId = null,
  chatId = null,
  threadId = null
}) => {
  return new Promise(async (resolve, reject) => {

    try {

      const response = await axios({
        method: 'post',
        url: 'https://api.openai.com/v1/chat/completions',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        data: {
          model: 'gpt-4o-mini',
          messages: systemPrompt,
          // messages: [{
          //   role: 'user',
          //   content: systemPrompt
          // }, {
          //   role: 'user',
          //   content: prompt
          // }],
          stream: true
        },
        responseType: 'stream'
      });

      let text = ''
      response.data.on('data', chunk => {
        const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

        // console.log('lines', lines)
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const jsonStr = line.replace('data: ', '');
            if (jsonStr === '[DONE]') return;

            try {
              const json = JSON.parse(jsonStr);
              const content = json.choices?.[0]?.delta?.content;
              // console.log('----content', content)
              sendTextData({
                res,
                text: content,
                type: 'text',
                conf: {
                  threadId: threadId
                }
              })
              text += content
              // if (content) process.stdout.write(content); // Muestra en consola
            } catch (err) {
              console.error('Error al parsear JSON:', err.message);
            }
          }
        }
      });

      response.data.on('end', () => {
        if (userId && agentId && chatId) {
          console.log('text', threadId, text)
          sendTextData({
            res,
            text: text,
            type: 'text',
            conf: {
              userId: userId,
              agentId: agentId,
              chatId: chatId,
              threadId: threadId
            }
          })
        }

        // resolve({
        //   success: true,
        //   text: text
        // })
        res.end();
        resolve({
          success: true,
          text: text
        })
      });

      response.data.on('error', err => {
        console.error('Error de stream:', err.message);
        reject({
          success: false,
          text: 'Error al procesar la solicitud2'
        })
      });
    } catch (error) {
      console.error('Error in sendRealTime:', error);
      reject({
        success: false,
        text: 'Error al procesar la solicitud1'
      })
    }
  })
}



// const sendTextData = async (res, text, type, conf = {}) => {
//   try {

//     const { tokenInput = 0, tokenInputCost = 0, tokenOutput = 0, tokenOutputCost = 0 } = conf

//     const enc = tiktoken.encoding_for_model('gpt-4o-mini')
//     const outputTokenPricePerThousand = 0.6

//     let textChunk = ''


//     if (type === 'action') {
//       textChunk = JSON.stringify(text)
//     } else if (type === 'graph') {
//       textChunk = text
//     } else if (type === 'automate') {
//       textChunk = JSON.stringify(text)
//     } else {
//       textChunk = text?.replace(/\n/g, '<br/>') || text;
//     }

//     // const tokenOutput = enc.encode(textChunk).length;
//     // const tokenOutputCost = (tokenOutput / 1000000) * outputTokenPricePerThousand;


//     for (let i = 0; i < 1; i++) {
//       res.write(
//         JSON.stringify({
//           type: 'info',
//           timestamp: 'ABC123DEF4567890XYZ'.repeat(1000),
//           data: {
//             id: '1234',
//             type: type,
//             input: {
//               token: 0,
//               price: 0,
//             },
//             output: {
//               token: tokenOutput,
//               price: tokenOutputCost,
//             },
//             text: textChunk,
//           },
//         }) + '\n'
//       );
//     }
//     // Add a 2 second delay
//     await new Promise(resolve => setTimeout(resolve, 2000));
//   } catch (error) {
//     console.error('Error sending text data:', error);
//   }
// };



const validateToken = async (token) => {
  try {

    //openai
    //llama
    //claude
    //mistral
    //gemini
    //grok

    await axios.get("https://api.openai.com/v1/models", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return true
  } catch (e) {
    return false
  }
}

const assistantAgent = async ({
  res,
  prompt,
  token,
  userId,
  agentId,
  chatId,
  data,
}) => {

  const fnAgent = async ({
    res,
    token,
    data,
    userId,
    agentId,
    chatId,
  }) => {
    try {
      const systemPrompt = [{
        role: 'user',
        content: `
      Actúa como un asistente amigable y profesional.

      Tengo esta información pendiente por recolectar:
      ${JSON.stringify(data)}

      Y esta es la información que ya tengo:
      ${JSON.stringify({ ...data, info: data.info })}

      Genera una pregunta natural y conversacional para obtener UNO de los datos faltantes.
      La pregunta debe:
      - Ser corta y directa (máximo 10 palabras)
      - Usar un tono amable y profesional
      - Enfocarse en obtener un solo dato específico
      - Aprovechar el contexto de la información ya recolectada
      - No usar lenguaje técnico ni mencionar variables

      Devuelve únicamente la pregunta, sin ningún texto adicional.
      `
      }]


      await sendRealTime({
        res,
        token,
        systemPrompt,
        userId,
        agentId,
        chatId,
        threadId
      })
    } catch (error) {
      console.error('Error in fnAgent:', error);
    }
  }

  return new Promise(async (resolve, reject) => {
    try {
      const dbChat = await connectDB(`db_${userId}_chat`)

      const result = await dbChat.find({
        selector: {
          _id: chatId,
        },
      });

      if (!result.docs || result.docs.length === 0) {
        return false
      }

      let chat = result.docs[0]
      const lastMessage = chat.messages[chat.messages.length - 1]

      console.log('!lastMessage', lastMessage)
      // Si no hay threadId, crear uno nuevo y guardar data inicial
      if (!lastMessage?.threadId) {
        threadId = uuidv4()
        chat.data = {
          info: data
        }

        // Guardar el chat actualizado
        await dbChat.insert(chat)

        // Obtener mensajes del thread actual
        // const messages = chat.messages.filter(message => message.threadId === threadId)

        // console.log('messages', messages)
        // Enviar respuesta en tiempo real
        await fnAgent({
          res,
          token,
          data: chat.data,
          userId,
          agentId,
          chatId,
        })

        resolve({
          success: true,
          threadId
        })
      } else {
        // Si hay threadId, obtener mensajes del thread
        threadId = lastMessage.threadId
        // const messages = chat.messages.filter(message => message.threadId === threadId)

        // Procesar la respuesta del usuario con la data guardada
        const systemPrompt = [{
          role: 'user',
          content: `
          Actúa como un asistente experto en procesamiento de datos.

          Tengo esta información guardada:
          ${JSON.stringify(chat.data.info)}

          El usuario me ha dado esta respuesta:
          {lastMessage.text}

          Analiza la respuesta y extrae:
          1. Qué campo/key está respondiendo el usuario
          2. El valor correspondiente

          Devuelve un JSON con un solo par key-value, donde:
          - La key debe coincidir con uno de los campos pendientes
          - El value debe ser el dato extraído de la respuesta

          Ejemplo:
          {"nombre": "Juan Pérez"}
          {"email": "juan@email.com"}

          Devuelve ÚNICAMENTE el JSON, sin texto adicional.
          `
        }, {
          role: 'user',
          content: prompt
        }]

        const response = await axios.post("https://api.openai.com/v1/chat/completions", {
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 2096,
          messages: systemPrompt
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          }
        });

        // Extraer y parsear la respuesta JSON
        const value_response = extractCodeBlocks(response.data.choices[0].message.content)
        const json_response = JSON.parse(value_response[1])

        console.log('json_response !! repsuesta', json_response)
        // Actualizar chat.data con la nueva información
        // chat.data = {
        //   ...chat.data,
        //   ...json_response
        // }

        console.log('chat', chat)

        chat = await dbChat.get(chat._id)

        chat.data = {
          ...chat.data,
          ...json_response
        }
        // Guardar el chat actualizado
        await dbChat.insert({
          ...chat,
        })


        let keys = Object.keys(chat.data.info || {})

        console.log('keys', keys)


        let isAllData = true
        for (const key of keys) {
          console.log('key', key)
          if (!chat.data[key]) {
            isAllData = false
          }
        }

        console.log('isAllData', isAllData)
        if (!isAllData) {
          // return false
          await fnAgent({
            res,
            token,
            data: chat.data,
            userId,
            agentId,
            chatId,
          })
        }else{
          await sendTextData({
            res,
            text: `Gracias por tu ayuda, ya tengo toda la información que necesito:
  ${Object.entries(chat.data || {}).filter(([key]) => key !== 'info').map(([key, value]) => `${key}: ${value}`).join('\n')}`,
            type: 'stream',
            conf: {
              userId: userId,
              agentId: agentId,
              chatId: chatId,
            }
          })
        }



        resolve({
          success: true,
          data: json_response
        })
      }

    } catch (error) {
      console.error('Error in assistantAgent:', error);
      reject({
        success: false,
        error: 'Error al procesar la solicitud'
      });
    }
  });
};

module.exports = {
  meetGPT,
  validateToken,
  // assistantAgent
}


// const calculateTokens = async (token, text, model, type) => {
//   try {
//     const tokenizer = tiktoken.encoding_for_model(model);
//     const maxWordsPerChunk = 8000;

//     const chunks = splitTextIntoChunksByTokens(text, maxWordsPerChunk);

//     let totalTokens = 0;
//     let totalPrice = 0;
//     const allEmbeddings = [];

//     let n = 0;
//     for (const chunk of chunks) {
//       const tokens = tokenizer.encode(chunk).length;

//       const response = await axios.post(
//         "https://api.openai.com/v1/embeddings",
//         {
//           model: "text-embedding-3-small",
//           input: chunk,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const tokensPerThousand = 1_000;
//       let costPerThousandTokens = 0;

//       if (type === "input") {
//         switch (model) {
//           case "gpt-4o":
//             costPerThousandTokens = 0.0025;
//             break;
//           case "gpt-4o-mini":
//             costPerThousandTokens = 0.00015;
//             break;
//           case "o1-preview":
//             costPerThousandTokens = 0.015;
//             break;
//           case "o1-mini":
//             costPerThousandTokens = 0.003;
//             break;
//           case "gpt-3.5-turbo":
//             costPerThousandTokens = 0.003;
//             break;
//           case "gpt-3.5-turbo-16k":
//             costPerThousandTokens = 0.003;
//             break;
//           case "gpt-4":
//             costPerThousandTokens = 0.03;
//             break;
//           default:
//             throw new Error("Unsupported model for input token pricing");
//         }
//       } else if (type === "output") {
//         switch (model) {
//           case "gpt-4o":
//             costPerThousandTokens = 0.01;
//             break;
//           case "gpt-4o-mini":
//             costPerThousandTokens = 0.0006;
//             break;
//           case "o1-preview":
//             costPerThousandTokens = 0.06;
//             break;
//           case "o1-mini":
//             costPerThousandTokens = 0.012;
//             break;
//           case "gpt-3.5-turbo":
//             costPerThousandTokens = 0.006;
//             break;
//           case "gpt-3.5-turbo-16k":
//             costPerThousandTokens = 0.004;
//             break;
//           case "gpt-4":
//             costPerThousandTokens = 0.06;
//             break;
//           default:
//             throw new Error("Unsupported model for output token pricing");
//         }
//       }

//       const price = (tokens / tokensPerThousand) * costPerThousandTokens;

//       totalTokens += tokens;
//       totalPrice += price;

//       allEmbeddings.push(...response.data.data.map((item) => item.embedding));
//     }

//     return {
//       token: totalTokens,
//       price: totalPrice.toFixed(10),
//     };
//   } catch (error) {
//     console.error(
//       "Error obtaining the embedding:",
//       error.response ? error.response.data : error.message
//     );
//     throw error;
//   }
// };
