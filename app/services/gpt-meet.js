const axios = require("axios");
const { v4: uuidv4 } = require('uuid');

const {
  extractCodeBlocks,
  assistantLanguage,
} = require("./automate/utils");


const { sendTextData, sendRealTime, updateAccount, updateAuth } = require('./processChat.js');

const {
  createApiScraping,
  cancelApiScraping,
  createTableFromApi,
  addDoc,
  openDoc,
  cancelDoc,
  addToken,
  cancelToken
} = require("./meet/fn");

const {
  meetComingSoon,
  meetAction,
  meetApi,
  meetScript,
  meetApp,
  meetExitAgent,
  meetAudio,
  meetAutomate,
  meetWorkflow,
  meetDoc,
  meetGraph,
  meetGym,
  meetDeliver,
  meetLocation,
  meetImage,
  meetOnline,
  meetScraping,
  meetOther,
  meetToken,
  meetTable,
  meetAddItem,
  meetDeleteItem,
  meetEditItem,
  meetSearchItem,
  meetHelper,
  meetTimer,
  meetClock
} = require("./meet");


const meetGPT = async ({
  id,
  res,
  token,
  agent,
  prompt,
  agentId,
  chatId,
  selectedWorkspace,
  selectedAutomate,
  timestamp,
  threadId,
  docId,
  appId,
  scrapId,
  imageId,
  replyId,
  isRAG,
  isHelper,
  type,
}) => {
  return new Promise(async (resolve, reject) => {
    try {

      const skProjRegex = /^sk-proj-[A-Za-z0-9-_]{100,}$/;
      const skClaudeRegex = /^sk-ant-api\d{2}-[A-Za-z0-9_-]{60,}$/;
      const skGeminiRegex = /^sk-gemini-[A-Za-z0-9_-]{60,}$/;


      if (skProjRegex.test(prompt) || skClaudeRegex.test(prompt) || skGeminiRegex.test(prompt)) {

        let tokenObject = {}
        skProjRegex.test(prompt) ? tokenObject = { token: prompt, type: "gpt" }
          : tokenObject = { token: prompt, type: "claudeAnthropic" }
        let text

        // const tokens = await getTokensById(id)

        const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);
        const auths = await dbAuth.find({ selector: { userId: id } });

        if (!auths?.auths?.find(tok => tok.token == tokenObject.token)) {

          await updatAuth({
            data: {
              ...auths,
              auths: [{ token: tokenObject.token, active: true, type: tokenObject.type }, ...(auths?.auths?.map(tok => { return { token: tok.token, active: false, type: tok.type } }) || [])],
            },
            id: selectedWorkspace
          })


          // const userData = await getUserById(id)

          const db = await connectDB("db_accounts");
          const result = await db.find({
            selector: {
              _id: { $regex: `${id}$` }
            },
            limit: 1,
          });
          const userData = result.docs[0];


          const updated = await updateAccount({
            data: {
              ...userData,
              tokenGPT: tokenObject.token
            },
          })

          text = `El token ha sido ingresado correctamente. ¡Acceso autorizado! 🎉`

        } else {
          text = `El token ya ha sido introducido`
        }



        await sendTextData({
          res,
          data: {
            text,
            status: 200
          },
          type: 'token'
        })

        resolve({
          success: false,
          text: text
        });

        return false
      }


      console.log('🎤 prompt', prompt)

      if (typeof prompt === 'string' && prompt?.startsWith('fn-')) {
        await fnPrompt({
          res,
          prompt,
          userId: id,
          agentId: agentId,
          chatId: chatId,
          selectedWorkspace: selectedWorkspace,
          threadId: threadId,
          docId: docId,
          token: token,
          timestamp: timestamp,
        })

        resolve({
          success: true,
          text: 'fn'
        })

      }


      if (!token || token === '' || token === undefined || token === null) {
        let text = `Parece que falta el token necesario para continuar. Asegúrate de ingresarlo correctamente. Si no tienes un token válido, es posible que necesites generar uno nuevo o revisar la configuración de autenticación. Si el problema persiste, revisa la documentación o contacta al soporte técnico para obtener asistencia.`

        sendTextData({
          res,
          data: {
            text,
            status: 401
          },
          type: 'token'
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

      let systemPromptChat = `
      Eres un agente que tiene que devolverme un JSON con el siguiente formato:

      {
        "type": "table" | "automate" | "action" | "graph" | "api" | "other" | "audio" | "image" | "online" | "edit-image" | "edit-docs" | "edit-assets" | "edit-contacts" | "edit-agents" | "add-docs" | "add-assets" | "add-contacts" | "add-agents" | "delete-agents" | "search-docs" | "search-assets" | "search-contacts" | "search-agents" | "exit-agent",
      
        "data": {
          "key": "value"
          "lyrics": "Extraer el texto de la cancion si es type audio",
          "scrapItem": "Si es type scraping, información sobre el scraping que se va a hacer,  obj obligatorio: { name, description, db_name }",
          "scrapVariables": "Si es type scraping, un array con todas las variables que puede detectar el scrap, ejemplo factura de la luz: cif, name.. añade hasta 10 si es posible, obj obligatorio: { name, title, description, type (text, number, date, boolean, array, object, etc..)}",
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
      - api: Si el usuario te pide una conexión api..
      - audio: Si el usuario te pide un audio o voz
      - image: Si el usuario te pide una imagen
      - scraping: Si el usuario te pide un scraping de una página web o catalogo
      - token: Si el usuario te pide configurar o añadir un token o quiere cambiarlo
      - other: Si no está buscando nada en especifico o no se puede determinar el tipo
      
      Ordenes:
      - exit-agent: Si el usuario quiere salir de una automatización, documento, scraping, etc.. diciendo cualquier tipo como "salir", "parar", "desconectar", "terminar", "cancelar", "stop", "exit", "quit", "end", "finish", "no más", "basta", "ya no", "detener", "interrumpir"
      
      - add-app: Si el usuario te pide crear una aplicación, web, app, sitio web, etc..
      - add-docs: Si el usuario te pide crear un documento, html, diseño, pdf, excel
      - add-assets: Si el usuario te pide agregar un activo
      - add-agents: Si el usuario te pide agregar un agente
      - add-contacts: Si el usuario te pide agregar un contacto
      - add-workspaces: Si el usuario te pide agregar un workspace
      - add-tables: Si el usuario te pide agregar una tabla
      
      - edit-docs: Si el usuario te pide editar un documento o parametro de él
      - edit-image: Si el usuario te pide editar una imagen
      - edit-assets: Si el usuario te pife editar un activo o parametro de él
      - edit-contacts: Si el usuario te pide editar un contacto o parametro de él
      - edit-agents: Si el usuario te pide editar un agente o parametro de él
      - edit-workspaces: Si el usuario te pide editar un workspace o parametro de él
      - edit-tables: Si el usuario te pide editar una tabla o parametro de él
      
      - search-docs: Si el usuario te pide un documento o quiere buscarlo
      - search-assets: Si el usuario te pide un activo, producto, servicio o quiere buscarlo
      - search-contacts: Si el usuario te pide un contacto o quiere buscarlo
      - search-agents: Si el usuario te pide un agente o quiere buscarlo
      - search-workspaces: Si el usuario te pide un workspace o quiere buscarlo
      - search-apps: Si el usuario te pide un workspace o quiere buscarlo
      - search-tables: Si el usuario te pide una tabla o quiere buscarla

      Especiales:
      - helper: Si el usuario te pide ayuda, o quiere saber más sobre algo de la plataforma.
      - location:  Si el usuario quiere una ubicación, quiere ver un mapa, o la ubicación de algo.
      - clock: Si el usuario quiere saber la hora, o la hora de una ciudad.
      - timer: Si el usuario quiere saber el tiempo, o la temperatura de una ciudad, cronometro, temporizador, alarma o cuenta atrás.
      - online: Si el usuario te pide una conexión online o buscar cualquier cosa en internet
      - food: Cuando hable del food, comida, etc..
      - gym: Cuando hable del 
      - script: Si el usuario te pide una conexión api, como whatsapp, email.. 
      - deliver: Si el usuario quiere pedir un delivery o un pedido, o en un restaurante.
      - news: Si el usuario quiere saber las noticias de algo.
      - analyze-image: Si el usuario te pide analizar una imagen
      - improve-image: Si el usuario te pide opciones de mejora para la una imagen o pregunta como puede mejorar una imagen
      - image-variation: Si el usuario te pide una variacion de la imagen
      - image-save: Si el usuario te pide que guardes una imagen o encuentras la orden explicitamente
      - image-generate: Si el usuario te pide que generes una imagen de alta calidad o encuentras la orden explicitamente
      
      - coming-soon: Cuando el usuario te hable sobre DEPORTEGPT, EDUGPT, EVENTOSGPT, LEGALGPT, TALENTO GPT, TURISMO GPT, GRÁFICAS
      - coming-soon: Cuando el usuario te hable sobre APPS, MAPA, CRONOMETRO y TEMPORIZADOR, BLUETOOTH, TAREAS, GENERAR DOCUMENTOS, TAREAS, CALENDAR CHAT
      ${promptRAG}
      
      Devuelveme el JSON completo, no me devuelvas nada más.
      `

      let systemPromptAutomate = `
      Eres un agente que tiene que devolverme un JSON con el siguiente formato:

      {
        "type": "action" | "other" || "automate-auth" | "automate-connect" | "automate-delete" | "automate-modify"
      
        "data": {
          "key": "value"
          "lyrics": "Extraer el texto de la cancion si es type audio",
        }
      }

      TYPE según la consulta del cliente:
      - action: Si el usuario te pide una acción
      - other: Si no está buscando nada en especifico o no se puede determinar el tipo
      - automate-auth-connect: Si el usuario te pide conectar el token, api, oauth2, cualquier cosa que sea de autenticación
      - automate-auth-help: Si el usuario te pide ayuda para conectar el token, api, oauth2, cualquier cosa que sea de autenticación
      - automate-connect: Si el usuario te pide conectar o crear una automatización o workflow
      - automate-help: Si el usuario te pide ayuda para conectar o crear una automatización o workflow
      - automate-delete: Si el usuario te pide eliminar una automatización o workflow
      - automate-modify: Si el usuario te pide modificar una automatización o workflow
      
      ${promptRAG}
      Devuelveme el JSON completo, no me devuelvas nada más.
      `
      


      let json_response = null


      if (isHelper) {
        await meetHelper({
          res,
          type: prompt,
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
            token: token,
          }
        })

        return false
      }

      if (!replyId && typeof prompt !== 'object') {
        let systemPrompt = systemPromptChat

        if (selectedAutomate) {
          systemPrompt = systemPromptAutomate
        }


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


      console.log('🎤 json_response', json_response)
      // console.log('🎤 type', type, selectedAutomate)
      // if(type == 'automate' && selectedAutomate) {
      // if (json_response?.type === 'automate' && selectedAutomate) {
      if (selectedAutomate && json_response?.type.startsWith('automate-')) {
        await meetAutomate({
          res,
          text: prompt,
          type: json_response.type,
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
            selectedAutomate: selectedAutomate,
            token: token,
          }
        })
        return false
      }



      if (json_response?.type === 'exit-agent') {
        await meetExitAgent({
          res,
          text: prompt,
          type: 'exit-agent',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
          }
        })

        resolve({
          success: true,
          text: 'Agente salido correctamente'
        })
        return false
      }

      if (json_response?.type === 'coming-soon') {
        await meetComingSoon({
          res,
          text: prompt,
          type: 'coming-soon',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
          }
        })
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
          selectedWorkspace,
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
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
            docId: docId,
            token: token,
            agent: agent,
          }
        })
      } else if (appId || json_response?.type === 'add-app') {

        await meetApp({
          res,
          prompt,
          type: 'add-app',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
            appId: appId || 'new-app'
          }
        })

      } else if (json_response?.type === 'deliver') {

        await meetDeliver({
          res,
          prompt,
          type: 'deliver',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })

      } else if (json_response?.type === 'gym') {
        await meetGym({
          res,
          text: prompt,
          type: 'gym',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'location') {
        await meetLocation({
          res,
          text: prompt,
          type: 'location',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'helper') {
        await meetHelper({
          res,
          text: prompt,
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            token: token,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'timer') {
        await meetTimer({
          res,
          text: prompt,
          type: 'timer',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'clock') {
        await meetClock({
          res,
          text: prompt,
          type: 'ubi',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type == 'script') {
        await meetScript({
          res,
          token,
          prompt,
          type: 'script',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            agent: agent,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type == 'api') {
        await meetApi({
          res,
          token,
          prompt,
          type: 'api',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            agent: agent,
            selectedWorkspace: selectedWorkspace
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
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })

      } else if (scrapId || json_response?.type === 'scraping') {

        await meetScraping({
          res,
          token,
          prompt: {
            ...json_response,
            prompt: prompt
          },
          type: 'scraping',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            scrapId: scrapId,
            selectedWorkspace: selectedWorkspace
          }
        })

      } else if (
        imageId ||
        json_response?.type === 'image' ||
        json_response?.type === 'edit-image' ||
        json_response?.type === 'improve-image' ||
        json_response?.type === 'image-variation' ||
        json_response?.type === 'image-save' ||
        json_response?.type === 'image-generate' ||
        json_response?.type === 'analyze-image') {

        await meetImage({
          res,
          token,
          prompt,
          type: json_response?.type ?? 'imageId',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            imageId: imageId,
            selectedWorkspace: selectedWorkspace
          }
        })

      } else if (json_response?.type === 'audio') {


        await meetAudio({
          res,
          token,
          prompt: json_response?.data,
          type: 'audio',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })

      } else if (json_response?.type === 'action') {
        await meetAction({
          res,
          token,
          text: prompt,
          type: 'action',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'worklow') {
        await meetWorkflow({
          res,
          text: prompt,
          type: 'worfklow',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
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
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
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
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'token') {
        await meetToken({
          res,
          token,
          agent,
          prompt,
          type: 'token',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })
      } else if (json_response?.type === 'other') {
        await meetOther({
          res,
          token,
          agent,
          prompt,
          type: 'other',
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace,
            selectedAutomate: selectedAutomate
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
      } else if (json_response?.type === 'search-docs' || json_response?.type === 'search-assets' || json_response?.type === 'search-contacts' || json_response?.type === 'search-agents' || json_response?.type === 'search-apps' || json_response?.type === 'search-workspaces' || json_response?.type === 'search-tables') {
        await meetSearchItem({
          res,
          prompt,
          data: json_response,
          type: json_response?.type,
          conf: {
            userId: id,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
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







const fnPrompt = async ({
  res,
  prompt,
  userId,
  agentId,
  chatId,
  selectedWorkspace,
  threadId,
  docId,
  token,
  timestamp
}) => {
  try {

    console.log('userId---', userId)
    // const id = userId._id.split('_')[1]
    const fn = prompt.split('-')[1]

    switch (fn) {
      case 'createApiScraping':
        createApiScraping({ res, userId, agentId, chatId, selectedWorkspace, timestamp, })
        break
      case 'cancelApiScraping':
        cancelApiScraping({ res, userId, chatId, selectedWorkspace, timestamp })
        break
      case 'createTableFromApi':
        createTableFromApi({ res, userId, agentId, chatId, selectedWorkspace, timestamp, })
        break

      case 'addDoc':
        addDoc({ res, userId, token, prompt, agentId, chatId, selectedWorkspace, timestamp, })
        break
      case 'openDoc':
        openDoc({ res, userId, chatId, selectedWorkspace, timestamp, })
        break
      case 'cancelDoc':
        cancelDoc({ res, userId, chatId, selectedWorkspace, timestamp, })
        break

      case 'addToken':
        addToken({ res, userId, token, prompt, agentId, chatId, selectedWorkspace, timestamp, })
        break
      case 'cancelToken':
        cancelToken({ res, userId, chatId, selectedWorkspace, timestamp, })
        break

    }

    // resolve({
    //   success: true,
    //   text: 'fn-' + fn
    // })

    return false
  } catch (error) {
    console.error('Error in fnPrompt:', error);
  }
}



const languageToLan = async ({ text, language = 'spanish', token }) => {
  try {

    if (!token) {
      throw new Error('Missing OpenAI token')
    }

    const languages = ['spanish', 'english', 'portuguese', 'italian', 'french', 'german', 'chinese', 'japanese']

    const translations = await Promise.all(languages.map(async (lang) => {
      if (lang === language) {
        return [lang, text]
      }
      try {
        const translated = await assistantLanguage({ text, language: lang, token })
        // console.log('translated', lang, translated);
        return [lang, JSON.parse(translated)]
      } catch (e) {
        console.error(`Error translating to ${lang}:`, e)
        return [lang, typeof text === 'object' ? { name: '', description: '' } : '']
      }
    }))

    const result = Object.fromEntries(translations)
    return result
  } catch (error) {
    console.error('Error in translateTo8Languages:', error)
    return {
      spanish: language === 'spanish' ? text : '',
      english: language === 'english' ? text : '',
      portuguese: language === 'portuguese' ? text : '',
      italian: language === 'italian' ? text : '',
      french: language === 'french' ? text : '',
      german: language === 'german' ? text : '',
      chinese: language === 'chinese' ? text : '',
      japanese: language === 'japanese' ? text : '',
    }
  }
}



const kanbanGPT = async (token, kanban, text) => {
  try {
    if (!token) {
      return { error: 'Missing OpenAI token' }
    }

    const organization = (kanban?.description || '').toLowerCase()
    const allowedColumns = Array.isArray(kanban?.data) ? kanban.data : []

    const systemPrompt = `Eres un Scrum Master experto en transformar texto libre en un backlog organizado en formato Kanban.
Debes devolver EXCLUSIVAMENTE un JSON dentro de un codeblock, sin texto adicional.

Instrucciones de organización:
- Organización solicitada: "${organization}"
- Los nombres de las columnas DEBEN ser únicamente estos (en este orden si aplica): ${allowedColumns.join(', ')}
- Si alguna columna no aplica, omítela. No inventes columnas.

Estructura JSON exacta a devolver (array de columnas tipo Trello):
[
  {
    "title": "<uno de ${allowedColumns.join(' | ')}>",
    "tasks": [
      {
        "title": "string",
        "status": 200 | 201 | 202 | 203 | 204,
        "priority": 200 | 201 | 202 | 203 | 204,
        "startAt": "ISO8601 | ''",
        "endAt": "ISO8601 | ''",
        "subtasks": [ { "title": "string", "done": false } ]
      }
    ]
  }
]

Reglas:
- Mapear estado/priority así: 200=pending, 201=in_progress, 202=paused, 203=review, 204=done.
- Detecta fechas si aparecen; si no, deja startAt/endAt en ''.
- Genera subtareas cuando el texto lo sugiera (checklist, pasos, requisitos...).
- No agregues propiedades distintas a las definidas.
- Si no puedes generar un JSON válido, devuelve en codeblock: [{"title":"${allowedColumns[0] || 'Backlog'}","tasks":[]}].`

    const conversation = [
      {
        role: 'user',
        content: [
          { type: 'text', text: systemPrompt },
          { type: 'text', text: `Texto a procesar:\n${text || ''}` }
        ]
      }
    ]

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        temperature: 0.5,
        max_tokens: 2048,
        messages: conversation
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const content = response?.data?.choices?.[0]?.message?.content || ''
    const blocks = extractCodeBlocks(content)

    let parsed
    try {
      parsed = JSON.parse(blocks?.[1] || blocks?.[0] || '[]')
    } catch (err) {
      return { error: 'Invalid JSON from model' }
    }

    if (!Array.isArray(parsed)) {
      return { error: 'Model did not return an array' }
    }

    return parsed
  } catch (error) {
    console.error('kanbanGPT error:', error)
    return { error: error?.message || 'error' }
  }
}

module.exports = {
  meetGPT,
  fnPrompt,
  languageToLan,
  kanbanGPT,
};
