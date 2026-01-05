const path = require('path');
const fs = require('fs')

const { PDFDocument } = require("pdf-lib");
const { fromPath } = require('pdf2pic');
const { v4: uuidv4 } = require("uuid");
const sharp = require('sharp');

// const { sendTextData, sendRealTime } = require('../processChat');

// const { ensureTableAndInsert } = require('../../controllers/user');
// const { ensureTableAndInsert } = require('../table.js');


const axios = require('axios');

const tiktoken = require('tiktoken');

const nano = require("nano")("http://admin:1234@127.0.0.1:5984");












const http = require("http");
const express = require("express");
const app = express();

const serverws = http.createServer(app);
const WebSocket = require("ws");
const wss = new WebSocket.Server({ server: serverws, path: "/ws" }); 



const wsRooms = new Map();
const wsClientState = new WeakMap();
const roomSeenMessageIds = new Map();
// Presence tracking per roomId
const presenceByRoom = new Map();

const MAX_SEEN_IDS_PER_ROOM = 2000;

function getOrCreateRoom(roomId) {
  if (!wsRooms.has(roomId)) wsRooms.set(roomId, new Set());
  return wsRooms.get(roomId);
}

function trackSeenMessage(roomId, messageId) {
  if (!roomSeenMessageIds.has(roomId)) roomSeenMessageIds.set(roomId, new Set());
  const set = roomSeenMessageIds.get(roomId);
  set.add(messageId);
  if (set.size > MAX_SEEN_IDS_PER_ROOM) {
    const trimmed = Array.from(set).slice(Math.floor(MAX_SEEN_IDS_PER_ROOM / 2));
    roomSeenMessageIds.set(roomId, new Set(trimmed));
  }
}

function hasSeenMessage(roomId, messageId) {
  const set = roomSeenMessageIds.get(roomId);
  return !!(set && set.has(messageId));
}

function getOrCreatePresence(roomId) {
  if (!presenceByRoom.has(roomId)) presenceByRoom.set(roomId, new Map());
  return presenceByRoom.get(roomId);
}

function buildPresenceSnapshot(roomId) {
  const roomPresence = presenceByRoom.get(roomId);
  if (!roomPresence) return [];
  return Array.from(roomPresence.values()).map(p => ({ ...p }));
}

function parseAgentName(userAgent) {
  const ua = (userAgent || '').toLowerCase();
  if (ua.includes('edg/')) return 'Edge';
  if (ua.includes('chrome') && !ua.includes('chromium') && !ua.includes('edg/')) return 'Chrome';
  if (ua.includes('firefox')) return 'Firefox';
  if (ua.includes('safari') && !ua.includes('chrome')) return 'Safari';
  if (ua.includes('chromium')) return 'Chromium';
  if (ua.includes('opera') || ua.includes('opr/')) return 'Opera';
  return 'Unknown';
}

function safeJsonParse(str) {
  try { return JSON.parse(str); } catch { return null; }
}

function broadcastToRoom(roomId, data, exceptWs) {
  const room = wsRooms.get(roomId);
  if (!room) return;
  const payload = JSON.stringify(data);
  room.forEach(client => {
    // console.log('client', client)

    // if (client !== exceptWs && client.readyState === WebSocket.OPEN) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}






















const connectDB = async (tableName) => {
  let db;
  try {
    await nano.db.get(tableName);
    db = nano.db.use(tableName);
    return db;
  } catch (error) {
    if (error.statusCode === 404) {
      try {
        await nano.db.create(tableName);
        db = nano.db.use(tableName);
        return db;
      } catch (createError) {
        console.error("Error al crear la base de datos:", createError);
        throw createError;
      }
    } else {
      console.error("Error al obtener información de la base de datos:", error);
    }
  }
};






const meetGPT = async ({
  id,
  res,
  token,
  agent,
  prompt,
  // agentId,
  chatId,
  selectedWorkspace,
  // selectedAutomate,
  timestamp,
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

        const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);
        const auths = await dbAuth.find({ selector: { userId: id } });

        if (!auths?.auths?.find(tok => tok.token == tokenObject.token)) {

          await updateAuth({
            data: {
              ...auths,
              auths: [{ token: tokenObject.token, active: true, type: tokenObject.type }, ...(auths?.auths?.map(tok => { return { token: tok.token, active: false, type: tok.type } }) || [])],
            },
            id: selectedWorkspace
          })

          const db = await connectDB("db_accounts");
          const result = await db.find({
            selector: {
              _id: { $regex: `${id}$` }
            },
            limit: 1,
          });
          const userData = result.docs[0];

          const updatedDoc = {
            ...userData,
            tokenGPT: tokenObject.token,
            _rev: userData._rev,
          };

          const resp = await db.insert(updatedDoc);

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


      if (typeof prompt === 'string' && prompt?.startsWith('fn-')) {
        await fnPrompt({
          res,
          prompt,
          userId: id,
          agent: agent,
          chatId: chatId,
          selectedWorkspace: selectedWorkspace,
          // threadId: threadId,
          // docId: docId,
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
      // if (isRAG) {
      if (agent.isRAG) {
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
        "type": "table" | "automate" | "action" | "graph" | "api" | "other" | "audio" | "image" | "media" | "online" | "edit-image" | "edit-docs" | "edit-assets" | "edit-contacts" | "edit-agents" | "add-docs" | "add-assets" | "add-contacts" | "add-agents" | "delete-agents" | "search-docs" | "search-assets" | "search-contacts" | "search-agents" | "exit-agent",
      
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
      - media: Si te pide generar un video o crear un video o editar la imagen sin una orden especifica, si especifica que quiere editar devolver edit-image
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


      // if (isHelper) {
      if (true) {
        await meetHelper({
          res,
          type: prompt,
          conf: {
            userId: id,
            agentId: agent,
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







const ensureTable = async ({
  selectedWorkspace,
  tableId,
  tableName,
  type,
  headers,
  data,
}) => {
  const tableDbName = `db_${selectedWorkspace}_table`;
  const tableDb = await connectDB(tableDbName);

  console.log('!!tableDbName', tableDbName)

  // Resolve currentTableId by provided tableId or by tableName/type
  let currentTableId = tableId || null;

  if (!currentTableId) {
    console.log('!!currentTableId', currentTableId)
    let mainDocument = null;

    if (tableName) {
      const byName = await tableDb.find({ selector: { name: tableName } });
      mainDocument = byName.docs && byName.docs.length > 0 ? byName.docs[0] : null;
    }


    // if (!mainDocument && type) {
    //   const byType = await tableDb.find({ selector: { type } });
    //   mainDocument = byType.docs && byType.docs.length > 0 ? byType.docs[0] : null;
    // }

    console.log('!!mainDocument', mainDocument)
    if (!mainDocument) {
      // Create base table document
      const newTable = {
        _id: uuidv4(),
        createdAt: new Date().toISOString(),
        name: tableName,
        headers: Array.isArray(headers) ? headers : [],
        type: type || "contacts",
      };
      await tableDb.insert(newTable);
      currentTableId = newTable._id;

      // Create per-table main doc with variables and initial headers
      // const variablesDefault = await resolveVariablesDefaultsByType(selectedWorkspace, newTable.type);
      // const defaultHeaders = buildHeadersFromVariables(variablesDefault);
      const variablesDefault = [];
      // const defaultHeaders = buildHeadersFromVariables(Object.keys(data).map( (item) => ({
      //   type: 'text',
      //   title: item,
      // })))

      const defaultHeaders = Object.keys(data)
        .map((variable) => ({
          key: variable,
          label: variable,
          type: 'textBox',
          title: variable,
          selected: false,
        }));

      const dataDbName = `db_${selectedWorkspace}_table_${currentTableId}`;
      const dataDb = await connectDB(dataDbName);

      const uploadHeaders = [...defaultHeaders, ...newTable.headers]

      console.log('headers', uploadHeaders)

      await dataDb.insert({
        _id: uuidv4(),
        createdAt: new Date().toISOString(),
        name: newTable.name,
        headers: uploadHeaders,
        type: newTable.type,
        main: true,
        variables: variablesDefault || [],
        tableId: currentTableId,
      });

      return { tableId: currentTableId, dataDbName };
    }

    currentTableId = mainDocument._id;
  }

  return { tableId: currentTableId, dataDbName: `db_${selectedWorkspace}_table_${currentTableId}` };
};

const ensureTableAndInsert = async ({ selectedWorkspace, tableId, tableName, type, headers, data }) => {
  const { tableId: resolvedTableId, dataDbName } = await ensureTable({
    selectedWorkspace,
    tableId,
    tableName,
    type,
    headers,
    data,
  });

  console.log('!!dataDbName', dataDbName)

  const dataDb = await connectDB(dataDbName);


  // console.log('data', dataDb)
  if (Array.isArray(data) && data.length > 1) {
    await dataDb.bulk({ docs: data });
  } else if (Array.isArray(data) && data.length === 1) {
    await dataDb.insert(data[0]);
  } else if (data && !Array.isArray(data)) {
    console.log('inserttt, data')
    await dataDb.insert(data);
  }


  return { tableId: resolvedTableId, dataDbName };
};



const convertToNumber = (input) => {
  const number = parseFloat(input);

  if (isNaN(number)) {
    return 0;
  }

  return parseFloat(number.toFixed(2));
};

const mergeResults = (resultsArray) => {
  const mergedResult = {};

  resultsArray.forEach((result) => {
    for (const key in result) {
      if (Array.isArray(result[key])) {
        mergedResult[key] = mergedResult[key] || [];
        mergedResult[key] = [...mergedResult[key], ...result[key]];
        mergedResult[key] = removeDuplicatesFromArray(mergedResult[key]);
      } else if (typeof result[key] === "object" && result[key] !== null) {
        mergedResult[key] = mergedResult[key] || {};
        mergedResult[key] = { ...mergedResult[key], ...result[key] };
      } else {
        if (!mergedResult[key]) {
          mergedResult[key] = result[key];
        }
      }
    }
  });

  return mergedResult;
};

const removeDuplicatesFromArray = (array) => {
  const seen = new Set();
  return array.filter((item) => {
    const serializedItem = JSON.stringify(item);
    return seen.has(serializedItem) ? false : seen.add(serializedItem);
  });
};


const replaceNotFoundWithEmptyString = (obj) => {
  for (const key in obj) {
    if (obj[key] === "NOT FOUND" || obj[key] === "notfound") {
      obj[key] = "";
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      obj[key] = replaceNotFoundWithEmptyString(obj[key]);
    }
  }
  return obj;
};






const saveNotificationData = async ({ selectedWorkspace }) => {
  try {
    const dbNotifications = await connectDB(`db_${selectedWorkspace}_notifications`);

    let price = 0
    let dataCategory = []
    let dataOptions = []
    let icon = "https://facturagpt.com/assets/icon/logo.svg"
    let location = 'path>subpath'
    let email = 'me'

    const notifications = [{
      email,
      type: 'file',
      text: "Archivo encontrado",
      value: 10,
      location,
      category: [
        "excepcional",
        "current_lost",
        "social_security",
        "compensations"
      ],
      options: ["Compartir"]
    }, {
      email,
      type: 'data',
      text: "Datos procesados",
      value: 10,
      location,
      category: [
        "salary",
        "services",
        "supplies",
        "publicity",
        "banking",
      ],
      options: ["Compartir"]
    }, {
      email,
      type: 'auto',
      text: "Automatización procesada",
      value: 2,
      location,
      category: [],
      options: ["Compartir"]
    }]


    const dataNotification = notifications.map((item, index) => {
      price += item.value

      dataCategory = [...new Set([...dataCategory, item.category])];
      dataOptions = [...new Set([...dataOptions, item.options])];

      let icon = ''

      if (item.type == 'file') {
        icon = 'https://facturagpt.com/assets/icon/file.svg'
      } else if (item.type == 'data') {
        icon = 'https://facturagpt.com/assets/icon/data.svg'
      } else if (item.type == 'auto') {
        icon = 'https://facturagpt.com/assets/icon/auto.svg'
      }

      return {
        email,
        location,
        icon,
        text: item.text,
        value: item.value,
        category: item.category,
        options: item.options,
      }
    });


    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const currentDate = new Date();
    const day = currentDate.getDate().toString().padStart(2, "0");
    const month = currentDate.toLocaleString("en-US", { month: "short" });
    const year = currentDate.getFullYear();
    const hours = currentDate.getHours();
    const minutes = currentDate.getMinutes();
    const period = hours >= 12 ? "PM" : "AM";

    const notificationId = uuidv4();

    await dbNotifications.createIndex({
      index: {
        fields: ["createdAt"],
      },
    });



    dbNotifications.insert({
      id: notificationId,
      title: "Document procesado con éxito",
      date: `${day} ${month} ${year}`,
      time: `${hours}:${minutes} ${period}`,
      month: `${currentMonth}-${currentYear}`,
      icon: icon,
      notifications: dataNotification,
      options: dataOptions,
      category: dataCategory,
      type: "pay",
      value: price,
      currency: "EUR",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

  } catch (err) {

  }
}


const saveAttachmentData = async ({ docId, data, user }) => {
  try {

    let contactId = uuidv4();

    let doc = {
      ...(docId && { _id: docId }),
      status: 'processed',
      statusAt: new Date().toISOString(),
      name: data?.name || "factuaaa.pdf",
      mymeType: 'pdf',
      contactId: contactId,
      date: data?.invoiceDate,
      year: data?.invoiceDate,
      month: data?.invoiceDate,
      day: data?.invoiceDate,
      number: data?.numberDocument,
      total: data?.totalAmount,
      discount: data?.discountAmount,
      partial: data?.partialAmount,
    };

    let contact = {
      _id: contactId,

      contactName: data?.clientName || "",
      companyEmail: "",
      type: data?.type || "",
      companyPhoneNumber: data?.clientPhoneNumber ? [data?.clientPhoneNumber] : [],
      codeCountry: "",
      webSite: "",
      billingEmail: "",
      contactZip: "",
      country: "",
      contactCif: data?.clientCif || "",
      preferredCurrency: "",
      cardNumber: "",
      companyAddress: data?.clientAddress || "",
      companyCity: "",
      companyProvince: "",
      companyCountry: "",
      infoBill: [],
      paymethod: [],

    };


    let assets = [];

    data.productList?.map(async (asset, index) => {
      let assetDoc = {
        _id: uuidv4(),
        docId: docId,
        contactId: contactId,
        ref: asset?.productRef,
        name: "",
        type: "other",
        category: "other",
        taxe: "",
        provider_default: "",
        cost_production: "",
        retail_price: "",
        supplement: "",
        name_store: "",
        sku: "",
        tags: [],
        parameters: [],
        description: asset?.productDescription,
        code: asset?.code,
        generated: asset?.generated,
        maxPrice: asset?.maxPrice,
        minPrice: asset?.minPrice,
        averagePrice: asset?.averagePrice,
        supplier_name: asset?.supplier_name,
        supplier_address: asset?.supplier_address,
        quantity: asset?.productQuantity,
        unit: asset?.productUnit,
        partial: asset?.productPartial,
        import: asset?.productImport,
        discount: asset?.productDiscount,
        rate: asset?.productDiscountRate,
        partial: asset?.productPartial,
      };

      assets.push(assetDoc);
    });


    try {
      const { tableId: resolvedTableId, dataDbName } = await ensureTableAndInsert({
        selectedWorkspace: user.selectedWorkspace,
        // tableId: 'null',
        tableName: 'automate_docs',
        headers: [],
        data: doc,
        type: 'docs', // assets, contacts, docs
      });

    } catch (err) {
      console.error("err doc", err.description);
    }

    try {
      const { tableId: resolvedTableId, dataDbName } = await ensureTableAndInsert({
        selectedWorkspace: user.selectedWorkspace,
        // tableId: 'null',
        tableName: 'automate_contacts',
        headers: [],
        data: contact,
        type: 'contacts', // assets, contacts, docs
      });

      // console.log(`\nresolvedTableId ${resolvedTableId}`);
    } catch (err) {
      console.error("err contact", err.description);
    }

    try {
      const { tableId: resolvedTableId, dataDbName } = await ensureTableAndInsert({
        selectedWorkspace: user.selectedWorkspace,
        // tableId: 'null',
        tableName: 'automate_assets',
        headers: [],
        data: assets,
        type: 'assets', // assets, contacts, docs
      });

      // console.log(`\nresolvedTableId ${resolvedTableId}`);
    } catch (err) {
      console.error("err assets", err.description);
    }


  } catch (err) {
    console.error("err", err);
  }
}


const validateToken = async (token) => {
  try {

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



const assistantPrompt = async ({
  res,
  type,
  prompt,
  conf
}) => {
  try {

    const {
      token,
      userId,
      agentId,
      chatId,
      selectedWorkspace,
      selectedAutomate,
      threadId,
      docId,
      appId,
      scrapId,
    } = conf



    const num = prompt?.num || 20

    const interlocutors = prompt?.interlocutors || ['PDF', 'Tu del futuro']

    const kpis = prompt?.kpis || []

    const systemPrompt = [{
      role: 'system',
      content: `
      Eres un asistente experto en crear guiones de conversación. Genera un guión en formato JSON con la siguiente estructura:
      {
        "duration": number, // Duración en segundos calculada como: (palabras_totales * 0.5) + (num_interlocutores * 2)
        "interlocutors": [
          {
            "name": string,
            "role": string,
            "temperature": number, // Entre 0 y 1, donde 0 es muy formal/frío y 1 es muy casual/emotivo
            "personality": string
          }
        ],
        "conversation": [
          {
            "speaker": string,
            "text": string,
            "emotion": string,
            "timestamp": number
          }
        ]
      }

      Utiliza el formato de guión profesional y asegúrate de que la conversación sea natural y fluida.
      Los timestamps deben ser coherentes con la duración total calculada.

      Número máximo de mensajes: ${num}

      Interlocutores:
      ${interlocutors.map((interlocutor) => `- ${interlocutor}`).join('\n')}

      El tema de la conversación es sobre:
      ${kpis.map((kpi) => `- ${kpi}`).join('\n')}
      `
    }]

    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: systemPrompt,
      max_tokens: 6000,
      temperature: 0.5,
    }, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }
    })


    const content_value = extractCodeBlocks(response.data.choices[0].message.content)

    const value = JSON.parse(content_value[1])

    await sendTextData({
      res,
      type: type || 'script',
      data: {
        data: value,
        status: 200
      },
      conf: {
        userId,
        agentId,
        chatId,
        selectedWorkspace,
        selectedAutomate,
        scrapId,
      }
    })


  } catch (error) {
    console.error('Error in assistantPrompt:', error);
  }
}



const assistantPromptAgent = async ({
  res,
  prompt,
  conf,
  data = null,
}) => {

  const fnAgent = async ({
    res,
    prompt,
    conf
  }) => {
    try {
      const arr = []

      const {
        token,
        selectedWorkspace,
        selectedAutomate,
        chatId
      } = conf


      const systemPrompt = [{
        role: 'user',
        content: `
Eres un interlocutor que debe obtener un dato específico de un usuario a través de una pregunta.

${prompt}

**CONFIGURACIÓN DE PERSONALIDAD DEL INTERLOCUTOR (Escala 0-100%, por defecto 50%)**

${arr}

**La pregunta debe:**
- Un texto plano
- Reunir la personalidad del interlocutor 
- Usar en todo momento la configuración de personalidad
- No debe de contener ninguna bienvenida, es una conversación fluida
- Sí es un booleano hazlo natural haciendo que el usuario conteste con "si" o "no" o una respuesta positiva o negativa.

**Obligatorio:**
- Usa la descripción y el tipo de respuesta, para aclarar
la respuesta, muchas veces la información es vaga y requiere de aclaración,
por eso necesito que la pregunta sea clara y descrptiva si es necesario, para que la
entienda un joven de 7 años.


`
      }]



      await sendRealTime({
        res,
        token,
        systemPrompt: systemPrompt,
        selectedWorkspace,
        selectedAutomate,
        userId,
        agentId,
        chatId,
      })
    } catch (error) {
      console.error('Error in fnAgent:', error);
    }
  }

  const fnScript = async ({
    res,
    type,
    prompt,
    conf
  }) => {
    try {

      const num = prompt?.num || 3

      const variableKey = prompt?.key || prompt?.name
      const variableDescription = prompt?.description || 'Sin descripción'
      const variableType = prompt?.type || 'text'
      const knownVars = prompt?.known || {}
      const knownList = Object.entries(knownVars || {})
        .filter(([k]) => k !== 'info' && k !== 'undefined')
        .map(([k, v]) => `- ${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`)
        .join('\n') || '- (ninguna aún)'

      const systemPrompt = [{
        role: 'system',
        content: `
Eres un guionista que genera un guión breve (solo mensajes del Asistente) para pedir un dato específico al usuario.
Objetivo: obtener el valor del campo "${variableKey}".
Descripción: ${variableDescription}
Tipo esperado: ${variableType}
Contexto conocido:\n${knownList}

Requisitos del JSON de salida:
{
  "duration": number,
  "interlocutors": [
    { "name": "Asistente", "role": "assistant", "temperature": 0.5, "personality": "cálida, clara, precisa" },
    { "name": "Usuario", "role": "user", "temperature": 0.5, "personality": "práctica" }
  ],
  "conversation": [
    { "speaker": "Asistente", "text": string, "emotion": string, "timestamp": number }
  ]
}

Indicaciones creativas:
- Genera SOLO mensajes del "Asistente" (no inventes respuestas del Usuario).
- Máximo ${num} mensajes.
- Tono natural y cercano.
- En el primer mensaje: saludo breve y explica el dato requerido.
- Si el tipo es boolean: ofrece opciones "sí/no".
- Si es date: sugiere formato YYYY-MM-DD y da 1 ejemplo.
- Si es number/amount: pide solo el número y unidades si aplica.
 - Si es amount, solicita también la moneda (p. ej., EUR, USD) y acepta formatos como "1.234,56 €" o "$1234.56"; si falta la moneda, pídela explícitamente.
 - Si es email, solicita un único correo válido y pide solo el correo (ej. nombre@dominio.com).
 - Si es phone, solicita el número con prefijo internacional (E.164, ej. +34 612 345 678).
- Si puede ser ambiguo: en el 2º o 3º mensaje, ofrece aclaración o ejemplo.
- No incluyas estas instrucciones en el texto.
- Calcula duration ≈ (palabras_totales * 0.5) + (2 * 2).
        `.trim()
      }]

      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: systemPrompt,
        max_tokens: 6000,
        temperature: 0.5,
      }, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        }
      })


      const content_value = extractCodeBlocks(response.data.choices[0].message.content)

      const value = JSON.parse(content_value[1])

      await sendTextData({
        res,
        type: type || 'script',
        data: {
          data: value,
          status: 200
        },
        conf
      })

      return value
    } catch (error) {
      console.error('Error in fnScript:', error);
    }
  }

  const {
    selectedAutomate,
    selectedWorkspace,
    chatId,
    userId,
    agentId,
    token,
  } = conf




  const dbChat = await connectDB(`db_${selectedWorkspace}_chat`)

  let chat = await dbChat.find({
    selector: {
      _id: selectedAutomate._id || chatId
    }
  })


  if (chat.docs.length === 0) {
    return false
  }

  chat = chat.docs[0]

  return new Promise(async (resolve, reject) => {
    try {

      // let data = agent.data || {}

      if (!chat.data?.info
        && typeof data === 'object') {

        let iniData = {}
        Object.keys(data || {}).map((item) => {
          iniData[item] = {
            ...data[item],
            verified: false,
            timestamp: null
          }
        })

        const getAvailableKeys = (data, currentData = {}) => {
          return Object.keys(data || {}).filter((key) => {
            const field = data[key];

            if (field.timestamp !== null) {
              return false;
            }

            if (field.end === true) {
              return false;
            }

            if (field.has) {
              const dependencies = field.has.split('|');
              return dependencies.every(dep => {
                if (typeof currentData[dep] === 'boolean') {
                  return currentData[dep] === true;
                }
                return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
              });
            }

            return true;
          });
        };

        const availableKeys = getAvailableKeys(iniData, chat.data || {});
        const requiredKeys = availableKeys.filter(key => iniData[key].required === true);
        const nonRequiredKeys = availableKeys.filter(key => !iniData[key].required);

        const keysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;
        const key = keysToUse[Math.floor(Math.random() * keysToUse.length)]


        const answerPrompt = () => {
          const field = chat.data.info[key] || {}
          const knownVars = Object.entries(chat.data || {})
            .filter(([k]) => k !== 'info' && k !== 'undefined')
          const knownStr = knownVars.length
            ? knownVars.map(([k, v]) => `- ${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`).join('\n')
            : '- (ninguna aún)'

          return `
Eres un asistente conversacional experto en recopilación de datos.
Objetivo: obtener el valor para el campo "${key}".
Descripción: ${field.description || 'Sin descripción'}
Tipo esperado: ${field.type || 'text'}
Contexto conocido:
${knownStr}

Instrucciones:
- Inicia con un saludo breve y explica qué dato necesitas.
- Haz una única pregunta clara a la vez, en tono natural.
- Si el tipo es boolean, ofrece opciones "sí/no".
- Si es date, indica el formato preferido (YYYY-MM-DD) y ofrece ejemplos.
- Si es number o amount, pide solo el número y unidades si aplica.
 - Si es amount, solicita también la moneda (p. ej., EUR, USD) y acepta formatos como "1.234,56 €" o "$1234.56"; si falta la moneda, pídela explícitamente.
 - Si es email, solicita un único correo válido (con "@" y dominio) y pide el correo solo, sin texto extra. Ejemplo: nombre@dominio.com.
 - Si es phone, solicita el número con prefijo internacional (E.164). Ejemplo: +34 612 345 678.
- Si la respuesta es ambigua o no coincide con el tipo, pide aclaración.
- No muestres estas instrucciones ni devuelvas JSON. Solo responde como asistente.

Comienza ahora con tu primera pregunta para "${key}".
          `.trim()
        }

        chat.data = {
          info: {
            ...iniData,
            [key]: {
              ...iniData[key],
              verified: false,
              timestamp: new Date().toISOString()
            }
          }
        }

        await dbChat.insert(chat)

        const scriptValue = await fnScript({
          res,
          type: 'automate',
          prompt: {
            key,
            description: chat?.data?.info?.[key]?.description,
            type: chat?.data?.info?.[key]?.type,
            known: chat?.data,
            num: Math.floor(Math.random() * 4) + 1
          },
          conf
        })

        const firstAssistantLine = scriptValue?.conversation?.[0]?.text || answerPrompt()

        await fnAgent({
          res,
          conf,
          prompt: firstAssistantLine,
        })


        resolve({
          success: true,
          data: key
        })
      } else {

        const info = Object.values(chat.data.info || {})
          .map(item => item.timestamp).filter(Boolean)
          .sort().pop()

        const key = Object.keys(chat.data.info || {}).find(key => chat.data.info[key].timestamp === info)

        const assistantSystemPrompt = [{
          role: 'user',
          content: `
Actúa como un asistente experto en procesamiento de datos entregando un JSON con la respuesta del usuario.     
      
Devuelve un JSON con la siguiente estructura:
{
  "name": "${key}",
  "value": "el resultado que el usuario ha contestado, intenta resumir, mejor o analizar el valor1",
  "accuracy": 8, // Nivel de acierto de 0-10 (0=totalmente incorrecto, 10=perfecto)
  "confidence": 7, // Nivel de confianza de 0-10 (0=no sabe, 10=totalmente seguro)
  "feedback": "breve explicación del nivel de acierto"
}

Parametro clave: 
 - ${key}

Formato del tipo: 
 - ${chat.data.info[key].type}

Descripción del campo pendiente:	
 - ${chat.data.info[key].description}

El usuario ha contestado:
- ${prompt}

CRITERIOS DE EVALUACIÓN:
- accuracy 0-3: Respuesta completamente incorrecta o irrelevante
- accuracy 4-6: Respuesta parcialmente correcta pero confusa
- accuracy 7: Respuesta aceptable pero necesita aclaración
- accuracy 8-10: Respuesta correcta y clara

- confidence 0-3: Usuario no sabe o está muy confundido
- confidence 4-6: Usuario está inseguro o necesita ayuda
- confidence 7-10: Usuario está seguro de su respuesta

VALIDACIÓN Y NORMALIZACIÓN POR TIPO (aplicar si corresponde):
- boolean: acepta sí/no, true/false; normaliza value a "sí" o "no".
- date: acepta variantes comunes; normaliza value a formato YYYY-MM-DD.
- number: extrae un único número (punto decimal "."); value debe ser solo el número (ej. "1234.56").
- amount: extrae cantidad y moneda (EUR, USD, etc.); normaliza a "<cantidad> <MONEDA>" (ej. "1234.56 EUR"). Si falta moneda, indícalo en feedback y pon solo la cantidad en value.
- email: valida que incluya "@" y dominio; normaliza en minúsculas y sin espacios (ej. "nombre@dominio.com").
- phone: normaliza a E.164 con prefijo internacional (ej. "+34612345678"); elimina espacios y guiones.

IMPORTANTE: Si el usuario dice salir de la automatización | documento acompañado de "salir", "parar", "cancelar", "terminar", "desconectar", "no más", "basta", "ya no", "detener", "interrumpir", "abandonar", "dejar", "cesar", "finalizar", "concluir", "acabar", "cerrar", "no quiero continuar", "ya no quiero", "me aburro", "es suficiente", "ya está bien", "no más preguntas", "me aburro", "es suficiente", "ya está bien" 
No confundir nunca con la respuesta si es un booleano.

{
  "type": "exit-automate",
  "value": "exit",
  "accuracy": 10,
  "confidence": 10,
  "feedback": "Usuario quiere salir de la automatización"
}

Devuelve ÚNICAMENTE el JSON, sin texto adicional.`
        }, {
          role: 'user',
          content: prompt
        }]

        const assistantResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 2096,
          messages: assistantSystemPrompt
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          }
        });

        const value_response = extractCodeBlocks(assistantResponse.data.choices[0].message.content)

        let json_response
        try {
          if (value_response && value_response.length >= 2) {
            json_response = JSON.parse(value_response[1])
          } else {
            console.error('Invalid value_response structure:', value_response)
            throw new Error('Invalid response structure')
          }
        } catch (parseError) {
          console.error('Error parsing JSON response:', parseError)

          await sendTextData({
            res,
            text: 'Lo siento, hubo un error procesando tu respuesta. Por favor, intenta de nuevo.',
            type: 'text',
            conf: buildConf(currentIdInfo)
          })

          resolve({
            success: false,
            text: 'Error parsing response'
          })
          return
        }

        if (json_response?.type === 'exit-automate') {
          try {
            const dbChat = await connectDB(`db_${userId}_chat`)
            const chat = await dbChat.get(chatId)

            chat.data = {}
            chat.action = {}
            chat.threadId = null

            await dbChat.insert(chat)
          } catch (error) {
            console.error('Error clearing chat automation data from assistantAgent:', error)
          }

          const exitMessages = [
            '¡Perfecto! He salido del modo automatización. ¿En qué más puedo ayudarte?',
            'Entendido, he terminado la automatización. ¿Hay algo más en lo que pueda asistirte?',
            '¡Listo! Ya no estoy en modo automatización. ¿Qué te gustaría hacer ahora?',
            'De acuerdo, he cancelado la automatización. ¿En qué puedo ayudarte?',
            '¡Perfecto! He salido del proceso automatizado. ¿Qué necesitas ahora?',
            'Entendido, he parado la automatización. ¿Hay algo más que quieras hacer?',
            '¡Listo! He terminado con la automatización. ¿En qué más puedo ser útil?',
            'De acuerdo, he desconectado del modo automatización. ¿Qué te gustaría hacer?'
          ]

          const randomMessage = exitMessages[Math.floor(Math.random() * exitMessages.length)]

          await sendTextData({
            res,
            text: randomMessage,
            type: 'text',
            conf: buildConf(currentIdInfo)
          })

          resolve({
            success: true,
            data: { type: 'exit-automate' }
          })
          return
        }


        const currentAttempts = chat.data.info[key]?.attempts || 0
        const maxAttempts = 3

        if (json_response.accuracy < 7) {
          chat.data.info[key] = {
            ...chat.data.info[key],
            attempts: currentAttempts + 1,
            lastResponse: json_response,
            timestamp: new Date().toISOString()
          }

          await dbChat.insert(chat)

          if (currentAttempts < maxAttempts) {
            await generateGuidedQuestion({
              res,
              key,
              chat,
              json_response,
              conf
            })
          } else {
            await moveToNextQuestion({
              res,
              fnAgent,
              chat,
              conf
            })
          }

          resolve({
            success: true,
            data: json_response
          })
          return
        }

        chat.data = {
          ...chat.data,
          [key]: json_response.value,
          info: {
            ...chat.data.info,
            [key]: {
              ...chat.data.info[key],
              verified: true,
              attempts: 0,
              accuracy: json_response.accuracy,
              confidence: json_response.confidence
            }
          }
        }

        await dbChat.insert(chat)

        chat = await dbChat.get(chat._id)
        if (chat.data.info[key]?.end === true) {

          chat.data = {
            ...chat.data,
            [key]: json_response.value,
            info: {
              ...chat.data.info,
              [key]: {
                ...chat.data.info[key],
                verified: true,
                attempts: 0,
                accuracy: json_response.accuracy,
                confidence: json_response.confidence
              }
            }
          }

          await dbChat.insert(chat)

          if (typeof chat.action == 'object') {
            await sendTextData({
              res,
              data: {
                text: chat.action.text || 'Proceso completado exitosamente',
                variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                  key,
                  value,
                  description: chat.data.info?.[key]?.description || '',
                  type: chat.data.info?.[key]?.type || '',
                })),
                action: chat.action.automate || []
              },
              type: 'automate',
              conf
            })


            resolve({
              success: true,
              data: { type: 'end-process' }
            })
          } else if (chat.action) {
            resolve({
              success: true,
              value: json_response.value,
              action: chat.action
            })
          }
          return
        }

        const getAvailableKeysForNext = (info, currentData = {}) => {
          return Object.keys(info || {}).filter((key) => {
            const field = info[key];

            if (field.timestamp !== null || field.verified === true) {
              return false;
            }

            if (field.end === true) {
              return false;
            }

            if (field.has) {
              const dependencies = field.has.split('|');
              return dependencies.every(dep => {
                if (typeof currentData[dep] === 'boolean') {
                  return currentData[dep] === true;
                }
                return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
              });
            }

            return true;
          });
        };

        const availableKeys = getAvailableKeysForNext(chat.data.info, chat.data);

        if (availableKeys.length === 0) {

          if (typeof chat.action == 'object') {
            await sendTextData({
              res,
              data: {
                text: chat.action.text || 'Proceso completado exitosamente',
                variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                  key,
                  value,
                  description: chat.data.info?.[key]?.description || '',
                  type: chat.data.info?.[key]?.type || '',
                })),
                action: chat.action.automate || []
              },
              type: 'automate',
              conf
            })
            resolve({
              success: true,
              data: { type: 'end-process' }
            })
          } else if (chat.action) {
            resolve({
              success: true,
              value: json_response.value,
              action: chat.action
            })
          }

          return
        }

        const hasDependentKeys = availableKeys.filter(key => {
          const field = chat.data.info[key];
          if (!field.has) return false;

          const dependencies = field.has.split('|');
          return dependencies.some(dep => {
            const depField = chat.data.info[dep];
            if (!depField) return false;

            if (depField.timestamp) {
              const depTime = new Date(depField.timestamp);
              const now = new Date();
              const diffSeconds = (now - depTime) / 1000;
              return diffSeconds < 5;
            }
            return false;
          });
        });

        const keysToUse = hasDependentKeys.length > 0 ? hasDependentKeys : availableKeys;

        const requiredKeys = keysToUse.filter(key => chat.data.info[key].required === true);
        const nonRequiredKeys = keysToUse.filter(key => !chat.data.info[key].required);

        const finalKeysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;
        const keyPrompt = finalKeysToUse[Math.floor(Math.random() * finalKeysToUse.length)];

        if (!keyPrompt) {
          if (typeof chat.action == 'object') {
            await sendTextData({
              res,
              data: {
                text: chat.action.text || 'Proceso completado exitosamente',
                variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                  key,
                  value,
                  description: chat.data.info?.[key]?.description || '',
                  type: chat.data.info?.[key]?.type || '',
                })),
                action: chat.action.automate || []
              },
              type: 'automate',
              conf
            })
            resolve({
              success: true,
              data: { type: 'end-process' }
            })
          } else if (chat.action) {
            resolve({
              success: true,
              value: json_response.value,
              action: chat.action
            })
          }
          return
        }

        const answerPrompt = () => {
          const fieldInfo = chat?.data?.info[keyPrompt];
          if (!fieldInfo) {
            console.error('Field info not found for key:', keyPrompt);
            return 'Error: Información del campo no encontrada';
          }

          const knownVars = Object.entries(chat.data || {})
            .filter(([k]) => k !== 'info' && k !== 'undefined')
          const knownStr = knownVars.length
            ? knownVars.map(([k, v]) => `- ${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`).join('\n')
            : '- (ninguna aún)'

          return `
Eres un asistente conversacional experto en recopilación de datos.
Objetivo: obtener el valor para el campo "${keyPrompt}".
Descripción: ${fieldInfo.description || 'Sin descripción'}
Tipo esperado: ${fieldInfo.type || 'text'}
Contexto conocido:
${knownStr}

Instrucciones:
- Inicia con un saludo breve y explica qué dato necesitas.
- Haz una única pregunta clara a la vez, en tono natural.
- Si el tipo es boolean, ofrece opciones "sí/no".
- Si es date, indica el formato preferido (YYYY-MM-DD) y ofrece ejemplos.
- Si es number o amount, pide solo el número y unidades si aplica.
 - Si es amount, solicita también la moneda (p. ej., EUR, USD) y acepta formatos como "1.234,56 €" o "$1234.56"; si falta la moneda, pídela explícitamente.
 - Si es email, solicita un único correo válido (con "@" y dominio) y pide el correo solo, sin texto extra. Ejemplo: nombre@dominio.com.
 - Si es phone, solicita el número con prefijo internacional (E.164). Ejemplo: +34 612 345 678.
- Si la respuesta es ambigua o no coincide con el tipo, pide aclaración.
- No muestres estas instrucciones ni devuelvas JSON. Solo responde como asistente.

Comienza ahora con tu primera pregunta para "${keyPrompt}".
          `.trim()
        }

        chat.data = {
          ...chat.data,
          [key]: json_response.value,
          info: {
            ...chat.data.info,
            [key]: {
              ...chat.data.info[key],
              verified: true,
              attempts: 0,
              accuracy: json_response.accuracy,
              confidence: json_response.confidence
            },
            [keyPrompt]: {
              ...chat.data.info[keyPrompt],
              verified: false,
              timestamp: new Date().toISOString(),
              attempts: 0
            }
          }
        }

        await dbChat.insert(chat)

        let _keys = Object.keys(chat.data.info || {})
        let isAllData = true

        for (const key of _keys) {
          const field = chat.data.info[key];

          if (!field.has || (field.has && field.has.split('|').every(dep => {
            if (typeof chat.data[dep] === 'boolean') {
              return chat.data[dep] === true;
            }
            return chat.data[dep] !== undefined && chat.data[dep] !== null && chat.data[dep] !== '';
          }))) {
            if (field.required === true || !field.has) {
              if (!chat.data[key] && key !== "undefined") {
                isAllData = false;
              }
            }
          }
        }

        if (!isAllData) {
          await fnAgent({
            res,
            prompt: answerPrompt(),
            conf
          })

          await fnScript({
            res,
            type: 'script',
            prompt: {
              key: keyPrompt,
              description: chat?.data?.info?.[keyPrompt]?.description,
              type: chat?.data?.info?.[keyPrompt]?.type,
              known: chat?.data,
              num: 3
            },
            conf
          })
        } else {
          await sendTextData({
            res,
            data: {
              text: chat.action.text,
              variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                key,
                value,
                description: chat.data.info?.[key]?.description || '',
                type: chat.data.info?.[key]?.type || '',
              })),
              action: chat.action.automate || []
            },
            type: 'automate',
            conf: buildConf(currentIdInfo)
          })
        }

        resolve({
          success: true,
          data: json_response
        })
      }

    } catch (error) {
      reject({
        success: false,
        error: 'Error al procesar la solicitud',
        err: error
      });
    }
  });
};

const assistantAgent = async ({
  res,
  prompt,
  token,
  agent,
  userId,
  agentId,
  chatId,
  selectedWorkspace,
  threadId = null,
  docId = null,
  appId = null,
  scrapId = null,
  action = [],
  data = null,
}) => {

  const getCurrentId = () => {
    if (threadId) return { id: threadId, type: 'threadId' };
    if (docId) return { id: docId, type: 'docId' };
    if (appId) return { id: appId, type: 'appId' };
    if (scrapId) return { id: scrapId, type: 'scrapId' };
    return { id: uuidv4(), type: 'threadId' };
  };

  const buildConf = (currentIdInfo) => {
    return {
      userId: userId,
      agentId: agentId,
      chatId: chatId,
      threadId: currentIdInfo.type === 'threadId' ? currentIdInfo.id : null,
      docId: currentIdInfo.type === 'docId' ? currentIdInfo.id : null,
      appId: currentIdInfo.type === 'appId' ? currentIdInfo.id : null,
      scrapId: currentIdInfo.type === 'scrapId' ? currentIdInfo.id : null,
      selectedWorkspace: selectedWorkspace
    };
  };

  const fnAgent = async ({
    res,
    token,
    prompt,
    userId,
    agentId,
    chatId,
    threadId,
    docId,
    appId,
    scrapId,
    selectedWorkspace
  }) => {
    try {
      const {
        tone = 50,
        answer = 50,
        ageOfInterlocutor = 50,
        availability = 50,
        useOfEmojis = 50,
        inclusiveLanguage = 50,
        formality = 50,
        presicion = 50,
        coherence = 50,
        emotionalLanguage = 50,
      } = agent || {}


      const arr = []

      const systemPrompt = [{
        role: 'user',
        content: `
Eres un interlocutor que debe obtener un dato específico de un usuario a través de una pregunta.

${prompt}

**CONFIGURACIÓN DE PERSONALIDAD DEL INTERLOCUTOR (Escala 0-100%, por defecto 50%)**

${arr}
- **Tono (${tone || 50}%)**: Ajusta el estilo general del lenguaje
  - 0-20%: Muy directo y desenfadado
  - 21-40%: Informal y cercano
  - 41-60%: Equilibrado y natural
  - 61-80%: Formal y estructurado
  - 81-100%: Muy sobrio y profesional

- **Respuesta (${answer || 50}%)**: Define el nivel de detalle
  - 0-20%: Resumen básico (1-2 frases)
  - 21-40%: Explicación concisa
  - 41-60%: Respuesta equilibrada
  - 61-80%: Explicación detallada
  - 81-100%: Análisis profundo paso a paso

- **Edad/Experiencia del interlocutor (${ageOfInterlocutor || 50}%)**: Adapta según el nivel de conocimiento
  - 0-20%: Principiante (explicaciones muy básicas)
  - 21-40%: Básico-intermedio
  - 41-60%: Intermedio (equilibrado)
  - 61-80%: Intermedio-avanzado
  - 81-100%: Experto (conceptos avanzados)

- **Disponibilidad (${availability || 50}%)**: Controla la disposición a ayudar
  - 0-20%: Estilo neutro y distante
  - 21-40%: Moderadamente disponible
  - 41-60%: Equilibrado en disponibilidad
  - 61-80%: Proactivo y cercano
  - 81-100%: Muy acompañante y proactivo

- **Uso de emojis (${useOfEmojis || 50}%)**: Cantidad de emojis en las respuestas
  - 0-20%: Ningún emoji
  - 21-40%: Emojis sutiles ocasionales
  - 41-60%: Uso equilibrado de emojis
  - 61-80%: Emojis frecuentes para énfasis
  - 81-100%: Muchos emojis expresivos

- **Lenguaje inclusivo (${inclusiveLanguage || 50}%)**: Atención a diversidad y neutralidad
  - 0-20%: Lenguaje tradicional sin consideraciones especiales
  - 21-40%: Inclusión básica
  - 41-60%: Equilibrado en inclusión
  - 61-80%: Lenguaje muy inclusivo
  - 81-100%: Máxima atención a diversidad y neutralidad

- **Formalidad (${formality || 50}%)**: Estilo relajado vs profesional
  - 0-20%: Muy relajado y casual
  - 21-40%: Informal
  - 41-60%: Equilibrado entre formal e informal
  - 61-80%: Profesional
  - 81-100%: Muy formal y corporativo

- **Precisión (${presicion || 50}%)**: Rigurosidad en datos y argumentos
  - 0-20%: Aproximación general y flexible
  - 21-40%: Precisión básica
  - 41-60%: Precisión equilibrada
  - 61-80%: Alta precisión
  - 81-100%: Exactitud quirúrgica y rigurosa

- **Coherencia (${coherence || 50}%)**: Conexión lógica en el discurso
  - 0-20%: Simple y directo
  - 21-40%: Coherencia básica
  - 41-60%: Coherencia equilibrada
  - 61-80%: Bien hilado y argumentado
  - 81-100%: Máxima coherencia lógica y estructura

- **Lenguaje emocional (${emotionalLanguage || 50}%)**: Componente emocional
  - 0-20%: Frío y objetivo
  - 21-40%: Poco emocional
  - 41-60%: Equilibrado emocionalmente
  - 61-80%: Cálido y humano
  - 81-100%: Muy emocional y empático

**La pregunta debe:**
- Un texto plano
- Reunir la personalidad del interlocutor 
- Usar en todo momento la configuración de personalidad
- No debe de contener ninguna bienvenida, es una conversación fluida
- Sí es un booleano hazlo natural haciendo que el usuario conteste con "si" o "no" o una respuesta positiva o negativa.

**Obligatorio:**
- Usa la descripción y el tipo de respuesta, para aclarar
la respuesta, muchas veces la información es vaga y requiere de aclaración,
por eso necesito que la pregunta sea clara y descrptiva si es necesario, para que la
entienda un joven de 7 años.


`
      }]

      await sendRealTime({
        res,
        token,
        systemPrompt,
        userId,
        agentId,
        chatId,
        threadId,
        docId,
        appId,
        scrapId,
        selectedWorkspace
      })
    } catch (error) {
      console.error('Error in fnAgent:', error);
    }
  }

  const dbChat = await connectDB(`db_${userId}_chat`)

  let chat = await dbChat.find({
    selector: {
      _id: chatId
    }
  })



  if (!chat) {
    return false
  }

  return new Promise(async (resolve, reject) => {
    try {
      const currentIdInfo = getCurrentId();

      if (!chat.data?.info
        || (!currentIdInfo.id && typeof data === 'object')
      ) {

        let iniData = {}
        Object.keys(data || {}).map((item) => {
          iniData[item] = {
            ...data[item],
            verified: false,
            timestamp: null
          }
        })

        const getAvailableKeys = (data, currentData = {}) => {
          return Object.keys(data || {}).filter((key) => {
            const field = data[key];

            if (field.timestamp !== null) {
              return false;
            }

            if (field.end === true) {
              return false;
            }

            if (field.has) {
              const dependencies = field.has.split('|');
              return dependencies.every(dep => {
                if (typeof currentData[dep] === 'boolean') {
                  return currentData[dep] === true;
                }
                return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
              });
            }

            return true;
          });
        };

        const availableKeys = getAvailableKeys(iniData, chat.data || {});
        const requiredKeys = availableKeys.filter(key => iniData[key].required === true);
        const nonRequiredKeys = availableKeys.filter(key => !iniData[key].required);

        const keysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;
        const key = keysToUse[Math.floor(Math.random() * keysToUse.length)]


        const answerPrompt = () => {
          return `**Información de la pregunta "${key}"** 
          - Descripción de la pregunta: ${chat.data.info[key]?.description}
          - Tipo de respuesta: ${chat.data.info[key]?.type}
          `
        }


        chat.action = action || []

        chat.data = {
          info: {
            ...iniData,
            [key]: {
              ...iniData[key],
              verified: false,
              timestamp: new Date().toISOString()
            }
          }
        }

        await dbChat.insert(chat)
        await fnAgent({
          res,
          token,
          prompt: answerPrompt(),
          userId,
          agentId,
          chatId,
          threadId: currentIdInfo.type === 'threadId' ? currentIdInfo.id : null,
          docId: currentIdInfo.type === 'docId' ? currentIdInfo.id : null,
          appId: currentIdInfo.type === 'appId' ? currentIdInfo.id : null,
          scrapId: currentIdInfo.type === 'scrapId' ? currentIdInfo.id : null,
          selectedWorkspace
        })


        resolve({
          success: true,
          [currentIdInfo.type]: currentIdInfo.id
        })
      } else {
        const currentIdInfo = getCurrentId();

        const info = Object.values(chat.data.info || {})
          .map(item => item.timestamp).filter(Boolean)
          .sort().pop()

        const key = Object.keys(chat.data.info || {}).find(key => chat.data.info[key].timestamp === info)

        const assistantSystemPrompt = [{
          role: 'user',
          content: `
Actúa como un asistente experto en procesamiento de datos entregando un JSON con la respuesta del usuario.     
      
Devuelve un JSON con la siguiente estructura:
{
  "name": "${key}",
  "value": "el resultado que el usuario ha contestado, intenta resumir, mejor o analizar el valor1",
  "accuracy": 8, // Nivel de acierto de 0-10 (0=totalmente incorrecto, 10=perfecto)
  "confidence": 7, // Nivel de confianza de 0-10 (0=no sabe, 10=totalmente seguro)
  "feedback": "breve explicación del nivel de acierto"
}

Parametro clave: 
 - ${key}

Formato del tipo: 
 - ${chat.data.info[key].type}

Descripción del campo pendiente:	
 - ${chat.data.info[key].description}


El usuario ha contestado:
- ${prompt}


CRITERIOS DE EVALUACIÓN:
- accuracy 0-3: Respuesta completamente incorrecta o irrelevante
- accuracy 4-6: Respuesta parcialmente correcta pero confusa
- accuracy 7: Respuesta aceptable pero necesita aclaración
- accuracy 8-10: Respuesta correcta y clara

- confidence 0-3: Usuario no sabe o está muy confundido
- confidence 4-6: Usuario está inseguro o necesita ayuda
- confidence 7-10: Usuario está seguro de su respuesta

IMPORTANTE: Si el usuario dice salir de la automatización | documento acompañado de "salir", "parar", "cancelar", "terminar", "desconectar", "no más", "basta", "ya no", "detener", "interrumpir", "abandonar", "dejar", "cesar", "finalizar", "concluir", "acabar", "cerrar", "no quiero continuar", "ya no quiero", "me aburro", "es suficiente", "ya está bien", "no más preguntas", "me aburro", "es suficiente", "ya está bien" 
No confundir nunca con la respuesta si es un booleano.

{
  "type": "exit-automate",
  "value": "exit",
  "accuracy": 10,
  "confidence": 10,
  "feedback": "Usuario quiere salir de la automatización"
}

Devuelve ÚNICAMENTE el JSON, sin texto adicional.`
        }, {
          role: 'user',
          content: prompt
        }]

        const assistantResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 2096,
          messages: assistantSystemPrompt
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          }
        });

        const value_response = extractCodeBlocks(assistantResponse.data.choices[0].message.content)


        let json_response
        try {
          if (value_response && value_response.length >= 2) {
            json_response = JSON.parse(value_response[1])
          } else {
            console.error('Invalid value_response structure:', value_response)
            throw new Error('Invalid response structure')
          }
        } catch (parseError) {
          console.error('Error parsing JSON response:', parseError)

          await sendTextData({
            res,
            text: 'Lo siento, hubo un error procesando tu respuesta. Por favor, intenta de nuevo.',
            type: 'text',
            conf: buildConf(currentIdInfo)
          })

          resolve({
            success: false,
            text: 'Error parsing response'
          })
          return
        }

        if (json_response?.type === 'exit-automate') {
          try {
            const dbChat = await connectDB(`db_${userId}_chat`)
            const chat = await dbChat.get(chatId)

            chat.data = {}
            chat.action = {}
            chat.threadId = null

            await dbChat.insert(chat)
          } catch (error) {
            console.error('Error clearing chat automation data from assistantAgent:', error)
          }

          const exitMessages = [
            '¡Perfecto! He salido del modo automatización. ¿En qué más puedo ayudarte?',
            'Entendido, he terminado la automatización. ¿Hay algo más en lo que pueda asistirte?',
            '¡Listo! Ya no estoy en modo automatización. ¿Qué te gustaría hacer ahora?',
            'De acuerdo, he cancelado la automatización. ¿En qué puedo ayudarte?',
            '¡Perfecto! He salido del proceso automatizado. ¿Qué necesitas ahora?',
            'Entendido, he parado la automatización. ¿Hay algo más que quieras hacer?',
            '¡Listo! He terminado con la automatización. ¿En qué más puedo ser útil?',
            'De acuerdo, he desconectado del modo automatización. ¿Qué te gustaría hacer?'
          ]

          const randomMessage = exitMessages[Math.floor(Math.random() * exitMessages.length)]

          await sendTextData({
            res,
            text: randomMessage,
            type: 'text',
            conf: buildConf(currentIdInfo)
          })

          resolve({
            success: true,
            data: { type: 'exit-automate' }
          })
          return
        }

        const currentAttempts = chat.data.info[key]?.attempts || 0
        const maxAttempts = 3

        if (json_response.accuracy < 7) {
          chat.data.info[key] = {
            ...chat.data.info[key],
            attempts: currentAttempts + 1,
            lastResponse: json_response,
            timestamp: new Date().toISOString()
          }

          await dbChat.insert(chat)

          if (currentAttempts < maxAttempts) {
            await generateGuidedQuestion({
              res,
              token,
              key,
              chat,
              json_response,
              userId,
              agentId,
              chatId,
              threadId: currentIdInfo.type === 'threadId' ? currentIdInfo.id : null,
              docId: currentIdInfo.type === 'docId' ? currentIdInfo.id : null,
              appId: currentIdInfo.type === 'appId' ? currentIdInfo.id : null,
              scrapId: currentIdInfo.type === 'scrapId' ? currentIdInfo.id : null,
              selectedWorkspace
            })
          } else {
            await moveToNextQuestion({
              res,
              token,
              chat,
              userId,
              agentId,
              chatId,
              threadId: currentIdInfo.type === 'threadId' ? currentIdInfo.id : null,
              docId: currentIdInfo.type === 'docId' ? currentIdInfo.id : null,
              appId: currentIdInfo.type === 'appId' ? currentIdInfo.id : null,
              scrapId: currentIdInfo.type === 'scrapId' ? currentIdInfo.id : null,
              selectedWorkspace
            })
          }

          resolve({
            success: true,
            data: json_response
          })
          return
        }

        chat.data = {
          ...chat.data,
          [key]: json_response.value,
          info: {
            ...chat.data.info,
            [key]: {
              ...chat.data.info[key],
              verified: true,
              attempts: 0,
              accuracy: json_response.accuracy,
              confidence: json_response.confidence
            }
          }
        }

        await dbChat.insert(chat)

        chat = await dbChat.get(chat._id)
        if (chat.data.info[key]?.end === true) {

          chat.data = {
            ...chat.data,
            [key]: json_response.value,
            info: {
              ...chat.data.info,
              [key]: {
                ...chat.data.info[key],
                verified: true,
                attempts: 0,
                accuracy: json_response.accuracy,
                confidence: json_response.confidence
              }
            }
          }

          await dbChat.insert(chat)

          if (typeofchat.action == 'object') {
            await sendTextData({
              res,
              data: {
                text: chat.action.text || 'Proceso completado exitosamente',
                variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                  key,
                  value,
                  description: chat.data.info?.[key]?.description || '',
                  type: chat.data.info?.[key]?.type || '',
                })),
                action: chat.action.automate || []
              },
              type: 'automate',
              conf: buildConf(currentIdInfo)
            })


            resolve({
              success: true,
              data: { type: 'end-process' }
            })
          } else if (chat.action) {
            resolve({
              success: true,
              value: json_response.value,
              action: chat.action
            })
          }
          return
        }

        const getAvailableKeysForNext = (info, currentData = {}) => {
          return Object.keys(info || {}).filter((key) => {
            const field = info[key];

            if (field.timestamp !== null || field.verified === true) {
              return false;
            }

            if (field.end === true) {
              return false;
            }

            if (field.has) {
              const dependencies = field.has.split('|');
              return dependencies.every(dep => {
                if (typeof currentData[dep] === 'boolean') {
                  return currentData[dep] === true;
                }
                return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
              });
            }

            return true;
          });
        };

        const availableKeys = getAvailableKeysForNext(chat.data.info, chat.data);

        if (availableKeys.length === 0) {

          if (typeof chat.action == 'object') {
            await sendTextData({
              res,
              data: {
                text: chat.action.text || 'Proceso completado exitosamente',
                variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                  key,
                  value,
                  description: chat.data.info?.[key]?.description || '',
                  type: chat.data.info?.[key]?.type || '',
                })),
                action: chat.action.automate || []
              },
              type: 'automate',
              conf: buildConf(currentIdInfo)
            })
            resolve({
              success: true,
              data: { type: 'end-process' }
            })
          } else if (chat.action) {
            resolve({
              success: true,
              value: json_response.value,
              action: chat.action
            })
          }

          return
        }

        const hasDependentKeys = availableKeys.filter(key => {
          const field = chat.data.info[key];
          if (!field.has) return false;

          const dependencies = field.has.split('|');
          return dependencies.some(dep => {
            const depField = chat.data.info[dep];
            if (!depField) return false;

            if (depField.timestamp) {
              const depTime = new Date(depField.timestamp);
              const now = new Date();
              const diffSeconds = (now - depTime) / 1000;
              return diffSeconds < 5;
            }
            return false;
          });
        });

        const keysToUse = hasDependentKeys.length > 0 ? hasDependentKeys : availableKeys;

        const requiredKeys = keysToUse.filter(key => chat.data.info[key].required === true);
        const nonRequiredKeys = keysToUse.filter(key => !chat.data.info[key].required);

        const finalKeysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;
        const keyPrompt = finalKeysToUse[Math.floor(Math.random() * finalKeysToUse.length)];

        if (!keyPrompt) {
          if (typeof chat.action == 'object') {
            await sendTextData({
              res,
              data: {
                text: chat.action.text || 'Proceso completado exitosamente',
                variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                  key,
                  value,
                  description: chat.data.info?.[key]?.description || '',
                  type: chat.data.info?.[key]?.type || '',
                })),
                action: chat.action.automate || []
              },
              type: 'automate',
              conf: buildConf(currentIdInfo)
            })
            resolve({
              success: true,
              data: { type: 'end-process' }
            })
          } else if (chat.action) {
            resolve({
              success: true,
              value: json_response.value,
              action: chat.action
            })
          }
          return
        }

        const answerPrompt = () => {
          const fieldInfo = chat?.data?.info[keyPrompt];
          if (!fieldInfo) {
            console.error('Field info not found for key:', keyPrompt);
            return 'Error: Información del campo no encontrada';
          }
          return ` - "${keyPrompt}" (${fieldInfo.type || 'text'}): ${fieldInfo.description || 'Sin descripción'}`
        }

        chat.data = {
          ...chat.data,
          [key]: json_response.value,
          info: {
            ...chat.data.info,
            [key]: {
              ...chat.data.info[key],
              verified: true,
              attempts: 0,
              accuracy: json_response.accuracy,
              confidence: json_response.confidence
            },
            [keyPrompt]: {
              ...chat.data.info[keyPrompt],
              verified: false,
              timestamp: new Date().toISOString(),
              attempts: 0
            }
          }
        }

        await dbChat.insert(chat)

        let _keys = Object.keys(chat.data.info || {})
        let isAllData = true

        for (const key of _keys) {
          const field = chat.data.info[key];

          if (!field.has || (field.has && field.has.split('|').every(dep => {
            if (typeof chat.data[dep] === 'boolean') {
              return chat.data[dep] === true;
            }
            return chat.data[dep] !== undefined && chat.data[dep] !== null && chat.data[dep] !== '';
          }))) {
            if (field.required === true || !field.has) {
              if (!chat.data[key] && key !== "undefined") {
                isAllData = false;
              }
            }
          }
        }

        if (!isAllData) {
          await fnAgent({
            res,
            token,
            prompt: answerPrompt(),
            userId,
            agentId,
            chatId,
            threadId,
            docId,
            appId,
            scrapId
          })
        } else {
          await sendTextData({
            res,
            data: {
              text: chat.action.text,
              variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
                key,
                value,
                description: chat.data.info?.[key]?.description || '',
                type: chat.data.info?.[key]?.type || '',
              })),
              action: chat.action.automate || []
            },
            type: 'automate',
            conf: buildConf(currentIdInfo)
          })
        }

        resolve({
          success: true,
          data: json_response
        })
      }

    } catch (error) {
      reject({
        success: false,
        error: 'Error al procesar la solicitud'
      });
    }
  });
};



const generateGuidedQuestion = async ({
  res,
  key,
  chat,
  json_response,
  conf
}) => {

  try {
    const {
      token,
      selectedWorkspace,
      selectedAutomate,
      chatId
    } = conf


    const currentAttempts = chat.data.info[key]?.attempts || 0
    const accuracy = json_response.accuracy || 0
    const confidence = json_response.confidence || 0
    const feedback = json_response.feedback || ""

    let guidanceLevel = "básico"
    if (currentAttempts === 2) {
      guidanceLevel = "muy específico"
    } else if (currentAttempts === 1) {
      guidanceLevel = "específico"
    }

    let toneLevel = "amable"
    if (accuracy <= 3) {
      toneLevel = "muy directo"
    } else if (accuracy <= 6) {
      toneLevel = "directo"
    }


    const systemPrompt = [{
      role: 'user',
      content: `
Eres un asistente experto en ayudar a usuarios que están teniendo dificultades para responder preguntas.

CONTEXTO:
- Pregunta original: "${chat.data.info[key].description}"
- Tipo de dato esperado: ${chat.data.info[key].type}
- Nivel de acierto de la respuesta anterior: ${accuracy}/10
- Nivel de confianza del usuario: ${confidence}/10
- Feedback de la respuesta anterior: "${feedback}"
- Número de intentos: ${currentAttempts}
- Nivel de guía requerido: ${guidanceLevel}
- Tono requerido: ${toneLevel}

OBJETIVO:
Genera una pregunta más específica y guiada que ayude al usuario a responder correctamente.

REGLAS:
- Si accuracy ≤ 3: El usuario está muy confundido, da ejemplos específicos
- Si accuracy 4-6: El usuario entiende parcialmente, aclara el formato esperado
- Si accuracy = 7: El usuario está cerca, solo necesita un pequeño ajuste
- Si confidence ≤ 3: El usuario no está seguro, ofrece opciones o ejemplos
- Si confidence 4-6: El usuario está inseguro, confirma que está en el camino correcto
- Si confidence ≥ 7: El usuario está seguro pero se equivoca, corrige suavemente

La pregunta debe ser:
- Máximo 2 frases
- Muy específica sobre qué necesitas
- Incluir ejemplos si es necesario
- Usar el tono apropiado según el nivel de acierto

Devuelve ÚNICAMENTE la pregunta, sin texto adicional.`
    }]

    const response = await axios.post("https://api.openai.com/v1/chat/completions", {
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 256,
      messages: systemPrompt
    }, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }
    });

    const guidedQuestion = response.data.choices[0].message.content

    await sendTextData({
      res,
      text: guidedQuestion,
      type: 'stream',
      conf
    })


  } catch (error) {
    console.error('Error in generateGuidedQuestion:', error);
    await sendTextData({
      res,
      text: `Por favor, intenta responder de nuevo: ${chat.data.info[key].description}`,
      type: 'text',
      conf
    })
  }
}

const moveToNextQuestion = async ({
  res,
  token,
  conf,
  fnAgent

}) => {


  try {
    const {
      selectedWorkspace,
      selectedAutomate,
      chatId
    } = conf

    const dbChat = await connectDB(`db_${selectedWorkspace}_chat`)

    let chat = await dbChat.find({
      selector: {
        _id: selectedAutomate ? selectedAutomate._id : chatId
      }
    })


    chat = chat.docs[0]

    const currentKey = Object.keys(chat.data.info || {}).find(key =>
      chat.data.info[key].timestamp && !chat.data.info[key].verified
    )

    if (currentKey) {
      chat.data.info[currentKey] = {
        ...chat.data.info[currentKey],
        verified: true,
        skipped: true,
        attempts: chat.data.info[currentKey].attempts || 0
      }
    }


    await dbChat.insert(chat)


    const getAvailableKeysForNext = (info, currentData = {}) => {
      return Object.keys(info || {}).filter((key) => {
        const field = info[key];

        if (field.timestamp !== null || field.verified === true) {
          return false;
        }

        if (field.end === true) {
          return false;
        }

        if (field.has) {
          const dependencies = field.has.split('|');
          return dependencies.every(dep => {
            if (typeof currentData[dep] === 'boolean') {
              return currentData[dep] === true;
            }
            return currentData[dep] !== undefined && currentData[dep] !== null && currentData[dep] !== '';
          });
        }

        return true;
      });
    };

    const availableKeys = getAvailableKeysForNext(chat.data.info, chat.data);

    if (availableKeys.length === 0) {
      await sendTextData({
        res,
        data: {
          text: chat.action.text || 'Proceso completado exitosamente',
          variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
            key,
            value,
            description: chat.data.info?.[key]?.description || '',
            type: chat.data.info?.[key]?.type || '',
          })),
          action: chat.action.automate || []
        },
        type: 'automate',
        conf
      })
      return
    }

    const hasDependentKeys = availableKeys.filter(key => {
      const field = chat.data.info[key];
      if (!field.has) return false;

      const dependencies = field.has.split('|');
      return dependencies.some(dep => {
        const depField = chat.data.info[dep];
        if (!depField) return false;

        if (depField.timestamp) {
          const depTime = new Date(depField.timestamp);
          const now = new Date();
          const diffSeconds = (now - depTime) / 1000;
          return diffSeconds < 5;
        }
        return false;
      });
    });

    const keysToUse = hasDependentKeys.length > 0 ? hasDependentKeys : availableKeys;

    const requiredKeys = keysToUse.filter(key => chat.data.info[key].required === true);
    const nonRequiredKeys = keysToUse.filter(key => !chat.data.info[key].required);

    const finalKeysToUse = requiredKeys.length > 0 ? requiredKeys : nonRequiredKeys;

    if (finalKeysToUse.length > 0) {
      const nextKey = finalKeysToUse[Math.floor(Math.random() * finalKeysToUse.length)]

      if (!nextKey) {
        await sendTextData({
          res,
          data: {
            text: chat.action.text || 'Proceso completado exitosamente',
            variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
              key,
              value,
              description: chat.data.info?.[key]?.description || '',
              type: chat.data.info?.[key]?.type || '',
            })),
            action: chat.action.automate || []
          },
          type: 'automate',
          conf
        })
        return
      }

      chat.data.info[nextKey] = {
        ...chat.data.info[nextKey],
        verified: false,
        timestamp: new Date().toISOString(),
        attempts: 0
      }


      let updateChat = await dbChat.find({
        selector: {
          _id: chat._id
        }
      })

      updateChat = updateChat.docs[0]

      await dbChat.insert({
        _id: updateChat._id,
        _rev: updateChat._rev,
        chat
      })

      const answerPrompt = () => {
        const fieldInfo = chat?.data?.info[nextKey];
        if (!fieldInfo) {
          console.error('Field info not found for key:', nextKey);
          return 'Error: Información del campo no encontrada';
        }
        return ` - "${nextKey}" (${fieldInfo.type || 'text'}): ${fieldInfo.description || 'Sin descripción'}`
      }


      await fnAgent({
        res,
        prompt: answerPrompt(),
        conf
      })
    } else {
      await sendTextData({
        res,
        data: {
          text: chat.action.text || 'Proceso completado exitosamente',
          variable: Object.entries(chat.data || {}).filter(([key]) => key !== 'info' && key !== 'undefined').map(([key, value]) => ({
            key,
            value,
            description: chat.data.info?.[key]?.description || '',
            type: chat.data.info?.[key]?.type || '',
          })),
          action: chat.action.automate || []
        },
        type: 'automate',
        conf
      })
    }

  } catch (error) {
    console.error('Error in moveToNextQuestion:', error);
  }
}



/*


*/


/*


*/





// // Robust stream writer with backpressure handling
// const writeStreamLine = async (res, line) => {
//   try {
//     if (!res || typeof res.write !== 'function') return;
//     if (res.writableEnded || res.destroyed) return;
//     const ok = res.write(line);
//     if (!ok) {
//       await new Promise((resolve) => res.once('drain', resolve));
//     }
//   } catch (e) {
//     // socket may be closed; swallow
//   }
// };

const sendTextData = async ({
  res,
  type,
  text = '',
  data = null,
  conf = {}
}) => {
  try {
    const {
      tokenOutputCost = 0,
      userId,
      agentId,
      chatId,
      threadId,
      docId,
      appId,
      scrapId,
      replyId,
      imageId,
      record,
      typeChat,
      selectedWorkspace,
      selectedAutomate
    } = conf

    let prompt = ""
    if (type == "text") {
      prompt = text
    }

    const encoder = tiktoken.encoding_for_model("gpt-4o-mini");
    const tokenOutput1 = encoder.encode(prompt);
    const tokensOutput = Array.from(tokenOutput1);

    const timestamp = new Date().toISOString()

    if ((selectedWorkspace && chatId) || (selectedWorkspace && selectedAutomate._id)) {
      const dbChat = await connectDB(`db_${selectedWorkspace}_chat`);
      let chat;

      try {
        chat = await dbChat.find({
          selector: {
            _id: selectedAutomate ? selectedAutomate._id : chatId
          }
        });

        if (chat.docs.length > 0) {
          chat = chat.docs[0];
        } else {
          throw {
            statusCode: 404,
            message: "Chat no encontrado"
          };
        }

      } catch (err) {
        if (err.statusCode === 404) {
          chat = {
            _id: selectedAutomate ? selectedAutomate._id : chatId,
            agent: agentId || 'default',
            name: "Nuevo Chat",
            messages: [],
            typeChat,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          const newChat = await dbChat.insert(chat);
          chat._rev = newChat.rev;
        } else {
          console.error("Error inesperado al buscar el chat:", err);
          throw err;
        }
      }



      if (type == "me" && chat?.autoClear) chat.messages = []

      const message = {
        type: type == "me" ? "me" : "bot",
        userId: "1234",
        text: data || text,
        timestamp: timestamp,
        ...(threadId ? { threadId: threadId } : null),
        ...(docId ? { docId: docId } : null),
        ...(appId ? { appId: appId } : null),
        ...(imageId ? { imageId: imageId } : null),
        ...(scrapId ? { scrapId: scrapId } : null),
        ...(replyId ? { replyId: replyId } : null),
        ...(record ? { isRecord: record } : null),
        ...((type == "script" && typeof data == "object") ? { isScript: true } : {}),
        ...((type == "table" && typeof data == "object") ? { isTable: true } : {}),
        ...((type == "graph" && typeof data == "object") ? { isGraph: true } : {}),
        ...((type == "api" && typeof data == "object") ? { isApi: true } : {}),
        ...((type == "action") ? { isAction: true } : {}),
        ...((type == "online") ? { isOnline: true } : {}),
        ...((type == "automate") ? { isAutomate: true } : {}),
        ...((type == "automate") ? { isAutomate: true } : {}),
        ...((type == "active") ? { isActive: true } : {}),
        ...((type == "image") ? { isImage: true } : {}),
        ...((type == "audio") ? { isAudio: true } : {}),
        ...((type == "viewer") ? { isViewer: true } : {}),
        ...((type == "location") ? { isLocation: true } : {}),
        ...((type == "token") ? { isToken: true } : {}),
      };


      if (message.isImage) {

        data = JSON.stringify(data)
        message.text = data;

      }


      if (!chat.messages) {
        chat.messages = []
      }

      chat.messages.push(message)


      chat.updatedAt = new Date().toISOString()

      const result = await dbChat.insert(chat)

    }


    let textChunk = ''
    if (type === 'me' || type === 'bot-end') {

    } else {
      if (!text && data) {
        textChunk = data
      } else {
        textChunk = text?.replace(/\n/g, '<br/>') || text;
      }

      let n = 1

      // if (
      //   data || type == 'automate' || type == 'script' || type == 'text' || type == 'exit-agent' || type == 'stream'
      // ) {
      //   n = 2
      // }

      const sendData = {
        type: 'info',
        timestamp: 'ABC123DEF4567890XYZ'.repeat(1000),
        data: {
          id: '1234',
          type: type,
          ...(type == 'me' && {
            user: {
              id: '1234',
              name: 'Juan Perez',
            }
          }),
          input: {
            token: 0,
            price: 0,
          },
          output: {
            token: tokensOutput.length,
            price: tokenOutputCost,
          },
          text: textChunk,
          threadId: threadId,
          docId: docId,
          appId: appId,
          scrapId: scrapId,
          imageId: imageId,
          timestamp: timestamp,
          finishedAt: new Date().toISOString(),
        },
      }

      for (let i = 0; i < n; i++) {
        // await writeStreamLine(res, JSON.stringify(sendData) + '\n');
        try {
          if (!res || typeof res.write !== 'function') return;
          if (res.writableEnded || res.destroyed) return;
          const ok = res.write(JSON.stringify(sendData) + '\n');
          if (!ok) {
            await new Promise((resolve) => res.once('drain', resolve));
          }
        } catch (e) {
          // socket may be closed; swallow
        }
      }
    }


  } catch (error) {
    console.error('Error sending text data:', error);
  }
};

const sendRealTime = async ({
  res,
  token,
  systemPrompt,
  selectedWorkspace = null,
  selectedAutomate = null,
}) => {
  try {
    const text = 'Hello, world!'

    return {
      success: true,
      text: text
    }
  } catch (error) {
    console.error('Error sending real time:', error);
    return {
      success: false,
      text: 'Error al procesar la solicitud'
    }
  }

}

// const sendRealTime = async ({
//   res,
//   token,
//   systemPrompt,
//   selectedWorkspace = null,
//   selectedAutomate = null,
//   userId = null,
//   agentId = null,
//   chatId = null,
//   threadId = null,
//   docId = null,
//   appId = null,
//   scrapId = null,
//   imageId = null,
// }) => {
//   return new Promise(async (resolve, reject) => {
//     try {
//       // If chat manager is initialized, enqueue task to worker-based streaming
//       if (global.chatManager && typeof global.chatManager.addTask === 'function') {
//         const { v4: uuidv4 } = require('uuid');
//         const taskId = uuidv4();

//         global.chatManager.addTask({
//           type: 'CHAT',
//           id: taskId,
//           name: `chat-${chatId || 'nochat'}`,
//           data: {
//             res,
//             stream: {
//               token,
//               systemPrompt,
//               meta: { threadId, docId, appId, scrapId, imageId },
//             },
//             conf: { userId, agentId, chatId, selectedWorkspace, selectedAutomate },
//             resolve
//           }
//         });
//         return; // manager will resolve
//       }
//     } catch (err) {
//       // fallback to local streaming
//     }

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
//       const MIN_CHUNK_SIZE = 30
//       let timestamp = new Date().toISOString()

//       response.data.on('data', async chunk => {
//         const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

//         for (const line of lines) {
//           if (line.startsWith('data: ')) {
//             const jsonStr = line.replace('data: ', '');
//             if (jsonStr === '[DONE]') {

//             }

//             try {
//               const json = JSON.parse(jsonStr);
//               const content = json.choices?.[0]?.delta?.content;

//               if (content) {
//                 buffer += content

//                 if (buffer.length >= MIN_CHUNK_SIZE) {
//                   await sendTextData({
//                     res,
//                     data: {
//                       text: buffer,
//                       timestamp
//                     },
//                     type: 'stream',
//                     conf: {
//                       threadId: threadId,
//                       docId: docId,
//                       appId: appId,
//                       scrapId: scrapId,
//                       imageId: imageId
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
//               selectedWorkspace: selectedWorkspace,
//               selectedAutomate: selectedAutomate,
//               docId: docId,
//               appId: appId,
//               scrapId: scrapId,
//               imageId: imageId
//             }
//           })
//         }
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







const updateAuth = async ({ data, id }) => {

  const db = await connectDB(`db_${id}_auth`);
  let updatedDoc;

  if (data?._id) {
    const existingDoc = await db.get(data._id);
    updatedDoc = {
      ...existingDoc,
      ...data,
      _rev: existingDoc._rev,
    };

  } else {
    const accountId = uuidv4();

    updatedDoc = {
      ...data,
      _id: accountId,
      id: accountId,
      bucketCreated: false,

    }
  }

  const resp = await db.insert(updatedDoc);

  return resp
};



module.exports = {
  meetGPT,

  connectDB,

  sendTextData,
  sendRealTime,
  updateAuth,

  assistantAgent,
  assistantPromptAgent,
  assistantPrompt,

  validateToken,

  saveNotificationData,
  saveAttachmentData,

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


    return false
  } catch (error) {
    console.error('Error in fnPrompt:', error);
  }
}



const extractCodeBlocks = (fullCode) => {
  const regexTripleQuotes = /```(\w+)[\s\S]+?```/g
  let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)]

  if (matchesTripleQuotes.length > 0) {
    const codeBlock = matchesTripleQuotes[0][0]
    const codeType = matchesTripleQuotes[0][1].toLowerCase()

    const cleanedCodeBlock = codeBlock
      .replace(/```(\w+)/, '')
      .replace(/```$/, '')
      .trim()

    const cleanedCodeWithoutComments = cleanedCodeBlock
      .split('\n')
      .filter((line) => !line.trim().startsWith('//'))
      .join('\n')

    return [codeType, cleanedCodeWithoutComments]
  } else {
    const regexComments = /^\/\/.*$/gm
    const cleanedCodeWithoutComments = fullCode
      .replace(regexComments, '')
      .trim()

    return ['plaintext', cleanedCodeWithoutComments]
  }
}





/*

*/



wss.on("connection", (ws) => {
  console.log("Cliente conectado");

  wsClientState.set(ws, { userId: null, userName: null, rooms: new Set(), connectionId: `${Date.now()}-${Math.random().toString(36).slice(2)}`, userAgent: null, clientId: null });

  ws.on("message", (raw) => {
    const text = raw.toString();
    const data = safeJsonParse(text);

    if (!data || typeof data !== "object" || !data.type) {
      return;
    }

    const { type, roomId, user, messageId, payload } = data;
    const state = wsClientState.get(ws);
    // Lightweight ping/pong for latency measurement
    if (type === 'ping') {
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            type: 'pong',
            roomId,
            at: Date.now(),
            clientAt: payload?.at || Date.now(),
          }));
        }
      } catch (_) {}
      return;
    }


    if(!user) return;
    
    if (type === "join") {
      if (!roomId) return;
      const room = getOrCreateRoom(roomId);
      room.add(ws);
      state.rooms.add(roomId);
      state.userId = user.id || state.userId;
      state.userName = user.name || state.userName;
      state.userAgent = user?.agent || state.userAgent;
      state.clientId = user?.clientId || state.clientId;
      state.selectedWorkspace = user?.workspaceId || user?.selectedWorkspace || state.selectedWorkspace || 'defaultworkspace';
      const connectionId = state.clientId || state.connectionId;
      const agentName = parseAgentName(state.userAgent || '');
      const roomPresence = getOrCreatePresence(roomId);
      const now = Date.now();
      const existing = roomPresence.get(connectionId);
      const indexForAgent = existing ? existing.agentIndex : (Array.from(roomPresence.values()).filter(p => p.agentName === agentName).length + 1);
      roomPresence.set(connectionId, {
        connectionId,
        userId: state.userId,
        userName: state.userName,
        agentName,
        agentIndex: indexForAgent,
        status: 'active', // active | pending | inactive
        typing: false,
        visible: true,
        connectedAt: existing?.connectedAt || now,
        lastSeenAt: now,
        roomId,
      });
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: "joined", roomId }));
        // send presence snapshot to the newly joined client
        ws.send(JSON.stringify({ type: 'presence_snapshot', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }));
        // notify room about presence update
        broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }, ws);
      }
      return;
    }

    if (type === "typing" || type === "stop_typing") {
      if (!roomId) return;
      // update typing in presence map
      const roomPresence = getOrCreatePresence(roomId);
      const connectionId = state.clientId || state.connectionId;
      const entry = roomPresence.get(connectionId);
      if (entry) {
        entry.typing = type === 'typing';
        entry.lastSeenAt = Date.now();
      }
      broadcastToRoom(roomId, {
        type,
        roomId,
        userId: user.id || state.userId,
        userName: user.name || state.userName,
        at: Date.now(),
      }, ws);
      // also broadcast presence update for ordered UI
      broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }, ws);
      return;
    }

    if (type === 'visibility') {
      if (!roomId) return;
      const roomPresence = getOrCreatePresence(roomId);
      const connectionId = state.clientId || state.connectionId;
      const entry = roomPresence.get(connectionId);
      if (entry) {
        entry.visible = !!payload?.visible;
        entry.lastSeenAt = Date.now();
      }
      broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() }, ws);
      return;
    }

    // Client indicates it has read/seen a message
    if (type === 'read') {
      if (!roomId || !messageId) return;
      broadcastToRoom(roomId, {
        type: 'read',
        roomId,
        messageId,
        userId: user.id || state.userId,
        userName: user.name || state.userName,
        at: Date.now(),
      });
      return;
    }

    if (type === "message") {
      if (!roomId || !messageId) return;
      if (hasSeenMessage(roomId, messageId)) return; 
      trackSeenMessage(roomId, messageId);

      console.log('payload', payload)
      const enriched = {
        type: "message",
        roomId,
        userId: user.id || state.userId,
        userName: user.name || state.userName,
        messageId,
        serverTimestamp: Date.now(),
        payload,
      };
      broadcastToRoom(roomId, enriched, ws);
      // Acknowledge delivery back to the sender
      try {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            type: 'delivered',
            roomId,
            messageId,
            at: Date.now(),
          }));
        }
      } catch (e) {}

      // Persist user message to plugin document in db_[workspace]_action
      (async () => {
        try {
          const workspaceId = state.selectedWorkspace || 'defaultworkspace';
          if (!workspaceId) {
            console.log('[ws.persist] missing workspaceId; skip save', { roomId, userId: state.userId, selectedWorkspace: state.selectedWorkspace });
            return;
          }
          const db = await connectDB(`db_${workspaceId}_action`);
          let doc = null;
          try { doc = await db.get(roomId); } catch (e1) {
            try {
              const found = await db.find({ selector: { _id: roomId } });
              doc = (found && Array.isArray(found.docs) && found.docs.length > 0) ? found.docs[0] : null;
            } catch (e2) {
              doc = null;
            }
          }
          const nowIso = new Date().toISOString();
          if (!doc) {
            doc = {
              _id: roomId,
              type: 'plugin',
              workspaceId,
              name: '',
              description: '',
              uis: [],
              states: [],
              status: [],
              debug: [],
              messages: [],
              logs: {},
              createdAt: nowIso,
              updatedAt: nowIso,
            };
          }
          if (!Array.isArray(doc.messages)) doc.messages = [];
          const prevLen = doc.messages.length;
          const text = typeof payload?.text === 'string' ? payload.text : (payload ? JSON.stringify(payload) : '');
          const ts = payload?.timestamp ? (typeof payload.timestamp === 'string' ? payload.timestamp : new Date(payload.timestamp).toISOString()) : nowIso;
          doc.messages.push({
            type: 'me',
            text,
            timestamp: ts,
          });
          doc.updatedAt = nowIso;
          const saveResp = await db.insert(doc);
          console.log('[ws.persist] saved message', { workspaceId, pluginId: roomId, prevLen, nextLen: prevLen + 1, rev: saveResp?.rev });
        } catch (err) {
          console.error('[ws.persist] save error', err?.message || err);
        }
      })();
      return;
    }

    if (type === "bot_update") {
      if (!roomId || !payload) return;
      broadcastToRoom(roomId, {
        type: "bot_update",
        roomId,
        payload,
        at: Date.now(),
      }, ws);
      return;
    }
  });

  ws.on("close", () => {
    const state = wsClientState.get(ws);
    if (state) {
      state.rooms.forEach((roomId) => {
        const room = wsRooms.get(roomId);
        if (room) {
          room.delete(ws);
          if (room.size === 0) wsRooms.delete(roomId);
        }
        // mark presence as inactive but keep history until TTL
        const roomPresence = getOrCreatePresence(roomId);
        const entry = roomPresence.get(state.clientId || state.connectionId);
        if (entry) {
          entry.status = 'inactive';
          entry.typing = false;
          entry.lastSeenAt = Date.now();
        }
        broadcastToRoom(roomId, { type: 'presence_update', roomId, connections: buildPresenceSnapshot(roomId), at: Date.now() });
      });
    }
    wsClientState.delete(ws);
    console.log("Cliente desconectado");
  });

  ws.on("error", (error) => {
    console.log('error', error)
  });
});


serverws.listen(3004, () => {
  console.log("WebSocket server is running on port 3004");
});
