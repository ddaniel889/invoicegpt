const { connectDB } = require("./utils");
const { meetGPT, validateToken } = require("../services/gpt-meet");
const { v4: uuidv4 } = require("uuid");
// const { updateAccount } = require('../services/user');
const { getGPTData } = require("../services/automate/gpt");
const { getGPTDataTelematel } = require("../services/automate/pdf");
// const { sendTextData } = require("../services/gpt-meet");
const { filterGoogleSheet } = require("../services/automate/api/googlesheet")

const { saveNotificationData, saveAttachmentData } = require("../services/automate/utils");

const { sendTextData } = require("../services/processChat.js");

// const tiktoken = require("tiktoken");


const getChatListController = async (req, res) => {
  const user = req.user;
  const search = req.query.search || "";

  const id = user._id.split("_").pop();
  try {
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const selector = {
      _id: { $gt: null },
    };

    if (search) {
      selector.name = {
        $regex: `(?i)${search}`,
      };
    }

    const result = await db.find({
      selector: selector,
      fields: [
        "_id",
        "name",
        "createdAt",
        "agent",
        "pinned",
        "typeChat",
        "fileName",
        "fileType",
      ],
    });

    let chats = result.docs.map((row) => {
      const chat = row;
      const createdAt = new Date(chat.createdAt);
      const now = new Date();
      const diffTime = Math.abs(now - createdAt);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return {
        id: chat._id,
        name: chat.name,
        older: diffDays,
        createdAt: chat.createdAt,
        agent: chat.agent,
        pinned: chat.pinned,
        typeChat: chat.typeChat,
      };
    });

    return res.json({ success: true, chats });
  } catch (error) {
    console.error("Error en getChatListController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al obtener la lista de chats",
    });
  }
};

const getChatMessagesController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params;

  const id = user._id.split("_").pop();

  try {
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];
    return res.json({
      success: true,
      messages: chat.messages || [],
      chatName: chat.name,
      autoClear: chat.autoClear,
      searchInWeb: chat.searchInWeb
    });
  } catch (error) {
    console.error("Error en getChatMessagesController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al obtener los mensajes del chat",
    });
  }
};

const getChatAgentsController = async (req, res) => {
  const user = req.user;
  const { agentName, type = "agentConfiguration" } = req.params;
  const id = user._id.split("_").pop();
  try {
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        typeChat: type,
        agent: agentName,
      },
    });

    const chat = result.docs[0];

    return res.json({
      success: true,
      messages: chat?.messages || [],
      chatName: chat?.name || '',
    });
  } catch (error) {
    console.error("Error en getChatMessagesController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al obtener los mensajes del chat",
    });
  }
};

const deleteChatController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params;

  const id = user._id.split("_").pop();

  try {
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    await db.destroy(chat._id, chat._rev);

    return res.json({
      success: true,
      message: "Chat eliminado exitosamente",
    });
  } catch (error) {
    console.error("Error en deleteChatController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al eliminar el chat",
    });
  }
};

const restartLastMessageController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params;

  const id = user._id.split("_").pop();

  try {
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
      limit: 1,
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    // if (!Array.isArray(chat.messages) || chat.messages.length === 0) {
    //   return res.status(400).json({
    //     success: false,
    //     error: "El chat no contiene mensajes para eliminar",
    //   });
    // }

    // Eliminar el último mensaje
    // if(chat.autoClear) chat.messages = [];
    chat.autoClear = !chat.autoClear;
    // Guardar el documento actualizado
    await db.insert(chat);

    // const lastMessage = chat.messages[chat.messages.length - 1] || null;

    return res.json({
      success: true,
      message: "Último mensaje eliminado",
      lastMessage: null,
    });

  } catch (error) {
    console.error("Error en popLastMessageController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al procesar el chat",
    });
  }
};
const searchInWebController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params;

  const id = user._id.split("_").pop();

  try {
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
      limit: 1,
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    // if (!Array.isArray(chat.messages) || chat.messages.length === 0) {
    //   return res.status(400).json({
    //     success: false,
    //     error: "El chat no contiene mensajes para eliminar",
    //   });
    // }

    // Eliminar el último mensaje
    // if(chat.autoClear) chat.messages = [];
    chat.searchInWeb = !chat.searchInWeb;
    // Guardar el documento actualizado
    await db.insert(chat);

    // const lastMessage = chat.messages[chat.messages.length - 1] || null;

    return res.json({
      success: true,
      message: "Último mensaje eliminado",
      lastMessage: null,
    });

  } catch (error) {
    console.error("Error en popLastMessageController:", error);
    return res.status(500).json({
      success: false,
      error: "Error al procesar el chat",
    });
  }
};


const validateTokenGPT = async (req, res) => {
  const user = req?.user;

  if (!res?.send) {
    return true;
  }

  if (!user) {
    return res.send({
      success: false,
      error: "Token GPT no encontrado",
    });
  }

  const response = await validateToken(user.tokenGPT);
  return res.send({
    success: response,
    message: "Token GPT validado correctamente",
  });
};

const sendMessageController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { agentId, chatId } = req.params;

  const {
    isDoc,
    isAutomate,
    automate,
    text,
    record,
    file: filed,
    replyId,
    threadId,
    docId
  } = JSON.parse(req.body);


  const dbAgent = await connectDB(`db_${id}_agents`);

  let agent = await dbAgent.find({
    selector: {
      _id: agentId,
    },
  });

  if (agent.docs.length === 0) {
    return res.status(404).json({
      success: false,
      error: "Agent no encontrado",
    });
  }

  agent = agent.docs[0];

  const {
    _id: agentID,
    name: agentName,
    tone: agentTone,
    answer: agentAnswer,
    description: agentDescription,
    // typeChat: agentTypeChat,
    // file: agentFile,
    language: agentLanguage
  } = agent;


  sendTextData({
    res,
    text: text,
    type: 'me',
    conf: {
      userId: id,
      agentId: agentID,
      chatId: chatId,
      ...(threadId && { threadId: threadId }),
      ...(replyId && { replyId: replyId }),
      ...(record && { record: record }),
    }
  })



  if (isAutomate) {
    await sendTextData({
      res,
      text: {
        type: 'loaded',
        // data: automate
      },
      type: 'automate',
      // conf: {
      //   userId: id,
      //   agentId: agentName,
      //   chatId: chatId,
      // }
    })

    let time = new Date().getTime();
    let processedData = null;
    if(false){
      processedData = await getGPTData({
        attach: {
          buffer: Buffer.from(filed.content, 'base64'),
          mimetype: filed.type,
          name: filed.name,
        },
        token: user.tokenGPT
      });

    }else{
      processedData = await getGPTDataTelematel({
        attach: {
          buffer: Buffer.from(filed.content, 'base64'),
          mimetype: filed.type,
          name: filed.name,
        },
        token: user.tokenGPT
      });
    }



 
    if (processedData.error) {
      await sendTextData({
        res,
        text: {
          type: 'data-error',
          // data: processedData.error
        },
        type: 'automate'
      })
      return false
    }

    
    let { productList, ...rest } = processedData;
    /*
     Detectar si los productos existen y crear una lista de los productos que existem tambien hacerlo con el contacto
    */

    const dbContacts = await connectDB(`db_${id}_contacts`);
    const dbActives = await connectDB(`db_${id}_actives`);
    const dbDocs = await connectDB(`db_${id}_docs`);

    const repeatData = {
      contacts: [],
      actives: [],
      docs: [],
    }

    const docsResult = await dbDocs.find({
      selector: {
        ...(processedData.docId && { docId: processedData.docId }),
      },
    });

    if(docsResult.docs.length > 0){ 
      repeatData.docs.push(docsResult.docs[0])
    }
    
    const contactResult = await dbContacts.find({
      selector: {
        ...(processedData.conactName && { conactName: processedData.conactName }),
        ...(processedData.companyEmail && { companyEmail: processedData.companyEmail }),
        ...(processedData.companyPhoneNumber && { companyPhoneNumber: processedData.companyPhoneNumber[0] }),
        ...(processedData.contactCif && { contactCif: processedData.contactCif }),
      },
    });

    if(contactResult.docs.length > 0){
      repeatData.contacts.push(contactResult.docs[0])
    }

    for(const product of productList){
      const activeResult = await dbActives.find({
        selector: {
          ...(product.name && { name: product.name }),
          ...(product.code && { code: product.code }),
        },
      });

      if(activeResult.docs.length > 0){
        repeatData.actives.push(activeResult.docs[0])
      }
    }

    automate[0].data.time = 200 
    automate[1].data.time = 500 

    automate[2].data.parameters = Object.keys(processedData).length
    automate[2].data.type = 'vars'
    automate[2].data.time = 500 + (new Date().getTime() - time) // 200ms + time processing
    
    // automate[3].data.contacts = result_sheet?.contacts?.length || 0
    // automate[3].data.actives = result_sheet?.actives?.length || 0
    // automate[3].data.documents = result_sheet?.documents?.length || 0
    // automate[3].data.actives = processedData?.actives?.length || 0
    automate[3].data.documents = 1
    automate[3].data.contacts = 1
    automate[3].data.actives = processedData?.productList?.length || 0
    automate[3].data.time = automate[2].data.time + 300
    
    automate[3].data.processedData = processedData
    automate[3].data.repeatData = repeatData
    
    automate[4].data.percent = 100
    automate[4].data.time = automate[3].data.time + 150



    await sendTextData({
      res,
      text: {
        type: 'data-processed',
        data: automate
      },
      type: 'automate'
    })



    // const spreadsheetId = "18ObbzTc5g-SzvFjw78PjOtwmZKdayqJcVr7_rwd4z5Q"
    // let { sheetName = 'spam', ...sheetData } = processedData;
    // const processedSheetData = Object.entries(sheetData).reduce((acc, [key, value]) => {
    //   acc[key] = typeof value === 'object' && value !== null ? JSON.stringify(value) : value;
    //   return acc;
    // }, {});

    // const result_sheet = await filterGoogleSheet(spreadsheetId, sheetName, [{
    //   processedData: processedSheetData
    // }])

 
    await sendTextData({
      res,
      text: automate,
      type: 'automate',
      conf: {
        userId: id,
        agentId: agentID,
        chatId: chatId,
      }
    })


    // await saveAttachmentData({
    //   userId: id,
    //   data: processedData,
    // });

    

    await saveNotificationData({
      userId: id
    })

    await sendTextData({
      res,
      text: {
        type: 'data-finished',
      },
      type: 'automate'
    })

    return false

  } else if (docId) {
    const tokenGPT = user.tokenGPT;

    // if (!tokenGPT) {
    //   return res.json({
    //     success: false,
    //     error: 'Token GPT no encontrado'
    //   });
    // }

    try {
      const dbContacts = await connectDB(`db_${id}_contacts`);
      const dbAssets = await connectDB(`db_${id}_assets`);
      const dbDocs = await connectDB(`db_${id}_docs`);


      const contactId = ""
      // Buscar el contacto usando .find en lugar de .get
      const contactResult = await dbContacts.find({
        selector: {
          _id: contactId
        },
      });

      const contact = contactResult.docs[0];
      if (!contact) {
        throw new Error('Contacto no encontrado');
      }

      // Buscar el asset
      const assetResult = await dbAssets.find({
        selector: {
          docId: docId
        },
      });

      const asset = assetResult.docs[0];
      if (!asset) {
        throw new Error('Asset no encontrado');
      }

      const docResult = await dbAssets.find({
        selector: {
          docId: docId
        },
      });
      const doc = docResult.docs[0];
      if (!doc) {
        throw new Error('Asset no encontrado');
      }

      // Aquí puedes usar `contact` y `asset` como necesites
    } catch (error) {
      console.error('Error:', error.message);
    }
  }



  const result_meet = await meetGPT({
    res,
    prompt: text,
    token: user.tokenGPT,
    id: id,
    language: agentLanguage,
    description: agentDescription,
    tone: agentTone,
    answer: agentAnswer,
    agentId: agentID,
    chatId: chatId,
    threadId: threadId,
    replyId: replyId,
  });
  // return false

  // const sanitizeDbName = (str) => {
  //   return (
  //     "db_" +
  //     str
  //       .toLowerCase()
  //       .normalize("NFD") // quita tildes
  //       .replace(/[\u0300-\u036f]/g, "") // remueve acentos
  //       .replace(/[^a-z0-9_$()+/-]+/g, "_") // reemplaza todo lo que no sea permitido
  //       .replace(/^([^a-z])+/g, "a_") // si no empieza con letra, le agrega una
  //   );
  // };

  // try {
  //   const dbChat = await connectDB(`db_${id}_chat`);
  //   const fileDbName = sanitizeDbName(`${id}_${file?.name}`);
  //   const dbFilesChat = await connectDB(fileDbName);

  //   const resultInsertFiles = await dbFilesChat.insert({
  //     file: file,
  //   });

  //   const result = await dbChat.find({
  //     selector: {
  //       _id: chatId,
  //     },
  //   });
  //   let chat = result.docs[0];

  //   if (chat?.autoClear) chat.messages = []

  //   let isNewChat = false;
  //   if (!result.docs || result.docs.length === 0) {
  //     isNewChat = true;
  //     chat = {
  //       _id: chatId,
  //       name: "Nuevo Chat",
  //       agent: agentName,
  //       messages: [],
  //       createdAt: new Date().toISOString(),
  //       updatedAt: new Date().toISOString(),

  //     };
  //   }

  //   const newMessage = {
  //     type: "me",
  //     userId: id,
  //     text: messageText,
  //     agent: agentName,
  //     timestamp: new Date().toISOString(),
  //     fileName: file?.name,
  //     fileType: file?.extension,
  //   };


  //   const botMessage = {
  //     type: "bot",
  //     userId: "1234",
  //     text: result_meet?.text,
  //     timestamp: new Date().toISOString(),
  //   };

  //   if (!chat.messages) {
  //     chat.messages = [];
  //   }

  //   chat.messages.push(newMessage);
  //   chat.messages.push(botMessage);

  //   if (isNewChat) {
  //     await dbChat.insert({
  //       ...chat,
  //       messages: chat.messages,
  //       typeChat: typeChat,
  //       updatedAt: new Date().toISOString(),
  //     });
  //   } else {
  //     await dbChat.insert({
  //       ...chat,
  //       messages: chat.messages,
  //       typeChat: typeChat,
  //       updatedAt: new Date().toISOString(),
  //     });
  //   }

  // } catch (error) {
  //   console.error("Error en sendMessageController:", error);
  //   // return res.status(500).json({
  //   //   success: false,
  //   //   error: 'Error al enviar el mensaje'
  //   // });
  // }
};


const updateChatsAgentsController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { automationId, userId, agents } = req.body;


  try {
    // Conexión a la base de datos específica del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);

    // 1. Obtener los agentes seleccionados
    const selectedAgents = await dbAgent.find({
      selector: {
        _id: { $in: agents },
      },
    });

    // 2. Obtener todos los agentes que tienen este automationId
    const agentsWithAutomation = await dbAgent.find({
      selector: {
        automations: { $elemMatch: { $eq: automationId } }
      }
    });

    // 3. Actualizar los agentes seleccionados
    const updatePromises = selectedAgents.docs.map(async (agent) => {
      const automations = agent.automations || [];
      if (!automations.includes(automationId)) {
        automations.push(automationId);
      }

      return dbAgent.insert({
        ...agent,
        automations
      });
    });

    // 4. Limpiar el automationId de los agentes que no están en la lista actual
    const cleanupPromises = agentsWithAutomation.docs
      .filter(agent => !agents.includes(agent._id))
      .map(async (agent) => {
        const automations = (agent.automations || []).filter(id => id !== automationId);
        return dbAgent.insert({
          ...agent,
          automations
        });
      });

    // 5. Ejecutar todas las actualizaciones
    await Promise.all([...updatePromises, ...cleanupPromises]);

    // Enviar respuesta exitosa
    res.status(200).json({
      success: true,
      message: "Agentes actualizados exitosamente",
      agents: selectedAgents.docs
    });
  } catch (error) {
    console.error("Error en updateChatsAgentsController:", error);
    res.status(500).json({
      success: false,
      error: "Error al actualizar los agentes"
    });
  }
};

const createAgentController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { agent } = req.body;
  // Desestructurar todos los datos enviados en la solicitud
  // const {
  //   name,
  //   description,
  //   selectedLanguage,
  //   instructions,
  //   type,
  //   aiModel,
  //   tone,
  //   answer,
  //   scheduledResponses,
  //   Capabilities,
  //   image,
  //   connectedApps,
  //   workspaces
  // } = req.body.agent;
  try {
    // Conexión a la base de datos específica del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);
    const dbPlubicAgent = await connectDB(`db_agents`);

    // Crear el nuevo agente con los datos recibidos
    const newAgent = {
      _id: uuidv4(),
      createdBy:id,
      ...agent, // ✅ Copiar todo lo que venga del frontend
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Insertar el nuevo agente en la base de datos
    await dbAgent.insert(newAgent);
    if (agent.type === 'public' || agent.type === 'key') {
      await dbPlubicAgent.insert(newAgent);
    }
    // crear imagen
    if (agent.image && agent.image.startsWith("data:image")) {
      const matches = agent.image.match(/^data:(.+);base64,(.+)$/);
      if (matches) {
        const contentType = matches[1];
        const base64Data = matches[2];
        const buffer = Buffer.from(base64Data, "base64");

        try {
          await dbAgent.attachment.insert(
            result.id,
            "profile.jpg",
            buffer,
            contentType,
            { rev: result.rev }
          );
          await dbPlubicAgent.attachment.insert(
            result.id,
            "profile.jpg",
            buffer,
            contentType,
            { rev: result.rev }
          );
        } catch (err) {
          console.error("Error al guardar la imagen como adjunto:", err);
        }
      }
    }
    // Enviar respuesta exitosa con los datos del nuevo agente
    res.status(201).json({
      success: true,
      message: "Agente creado exitosamente",
      agent: newAgent,
    });
  } catch (error) {
    console.error("Error en createAgentController:", error);

    // Enviar respuesta de error si algo salió mal
    res.status(500).json({
      success: false,
      error: "Error al crear el agente",
    });
  }
};

const getAgentsController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const { search } = req.params; // Convertir el término de búsqueda a minúsculas para hacer una búsqueda insensible a mayúsculas

  try {
    // Conexión a la base de datos específica del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);

    let selector = {}
    if (search) {
      selector = {
        name: {
          $regex: `(?i)${search}`,
        },
      }
    }

    // Buscar los agentes que coincidan con el término de búsqueda (en el nombre del agente)
    const result = await dbAgent.find({
      selector, // Selecciona todos los documentos
    });


    const dbChat = await connectDB(`db_${id}_chat`);

    const agentsWithTimestamps = await Promise.all(
      result.docs.map(async (agent) => {
        const cloned = { ...agent };
        delete cloned.image;

        // Buscar chats con el agente específico
        const chatResult = await dbChat.find({
          selector: { agent: agent.name },
        });

        // Buscar el mensaje más reciente entre todos los chats encontrados
        let latestTimestamp = null;

        for (const chat of chatResult.docs) {
          if (Array.isArray(chat.messages)) {
            const timestamps = chat.messages
              .filter((msg) => msg.timestamp)
              .map((msg) => new Date(msg.timestamp));

            const maxTimestamp = timestamps.length
              ? new Date(Math.max(...timestamps))
              : null;

            if (maxTimestamp && (!latestTimestamp || maxTimestamp > latestTimestamp)) {
              latestTimestamp = maxTimestamp;
            }
          }
        }

        cloned.lastMessageTimestamp = latestTimestamp || null;
        return cloned;
      })
    );

    res.status(200).json({
      success: true,
      message: "Agentes encontrados",
      agents: agentsWithTimestamps,
    });
  } catch (error) {
    console.error("Error en getAgentsController:", error);

    // Enviar respuesta de error si algo salió mal
    res.status(500).json({
      success: false,
      error: "Error al obtener los agentes",
    });
  }
};


const getAgentsByIdsController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const { ids } = req.body;

  // const { searchTerm } = req.params; // Convertir el término de búsqueda a minúsculas para hacer una búsqueda insensible a mayúsculas
  try {
    // Conexión a la base de datos específica del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);

    // Buscar los agentes que coincidan con el término de búsqueda (en el nombre del agente)
    const result = await dbAgent.find({
      selector: {
        _id: { $in: ids },
      }, // Selecciona todos los documentos
    });

    res.status(200).json({
      success: true,
      message: "Agentes encontrados",
      agents: result.docs,
    });
  } catch (error) {
    console.error("Error en getAgentsController:", error);

    // Enviar respuesta de error si algo salió mal
    res.status(500).json({
      success: false,
      error: "Error al obtener los agentes",
    });
  }
};


const getPublicAgentsController = async (req, res) => {
  const { searchTerm } = req.params; // Término de búsqueda recibido en los parámetros
  try {
    // Conexión a la base de datos "db_agents"
    const dbAgent = await connectDB("db_agents");

    // Si el término de búsqueda está vacío, devolver respuesta vacía
    if (!searchTerm || searchTerm.trim() === "") {
      return res.status(200).json({
        success: true,
        message: "No se encontraron agentes, el término de búsqueda está vacío",
        agents: [],
      });
    }

    // Buscar los agentes que coincidan con el término de búsqueda (en el nombre del agente)
    const result = await dbAgent.find({
      selector: {
        name: {
          $regex: `(?i)${searchTerm}`, // Búsqueda insensible a mayúsculas
        },
      },
    });

    // Devolver los agentes encontrados
    res.status(200).json({
      success: true,
      message: "Agentes encontrados",
      agents: result.docs,
    });
  } catch (error) {
    console.error("Error en getAgentsController:", error);

    // Enviar respuesta de error si algo salió mal
    res.status(500).json({
      success: false,
      error: "Error al obtener los agentes",
    });
  }
};



const getAgentByIdController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { agentId } = req.params; // Extrae el ID del agente desde los parámetros de la URL

  try {
    // Conexión a la base de datos específica del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);

    // Buscar el agente con el _id especificado
    const result = await dbAgent.find({
      selector: { _id: agentId }, // Filtra por el _id recibido en params
    });

    // Si no se encuentra el agente, devolver un mensaje de no encontrado
    if (result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No se encontró el agente con el ID proporcionado",
      });
    }

    const agent = { ...result.docs[0] };
    delete agent.image;

    // Devolver el agente encontrado
    res.status(200).json({
      success: true,
      message: "Agente encontrado",
      agent: agent, // Como es por _id, solo debería haber un documento
    });
  } catch (error) {
    console.error("Error en getAgentByIdController:", error);

    // Enviar respuesta de error si algo salió mal
    res.status(500).json({
      success: false,
      error: "Error al obtener el agente",
    });
  }
};

const updateAgentPinnedController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { agentId } = req.params; // ID del agente a actualizar
  const { pinned } = req.body; // Nuevo valor del campo "pinned"

  try {
    // Conectar a la base de datos del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);

    // Obtener el documento del agente por su ID
    const agent = await dbAgent.get(agentId);

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: "Agente no encontrado",
      });
    }

    // Actualizar el campo "pinned"
    const updatedAgent = {
      ...agent,
      pinned, // Actualiza el valor de "pinned" con el nuevo valor recibido
    };

    // Guardar los cambios en la base de datos
    const response = await dbAgent.insert(updatedAgent);

    res.status(200).json({
      success: true,
      message: "Agente actualizado correctamente",
      agent: { ...updatedAgent, _rev: response.rev }, // Se actualiza el _rev después del update
    });
  } catch (error) {
    console.error("Error en updateAgentPinnedController:", error);

    res.status(500).json({
      success: false,
      error: "Error al actualizar el agente",
    });
  }
};

const updateAgentController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();

  const { agentId } = req.params; // Extraemos el ID del agente de los parámetros de la URL
  const { agent: updatedFields } = req.body;
  const {
    name,
    description,
    selectedLanguage,
    instructions,
    aiModel,
    tone,
    type,
    answer,
    scheduledResponses,
    image,
    Capabilities,
    connectedApps,
    workspaces
  } = req.body.agent;

  try {
    // Conexión a la base de datos específica del usuario
    const dbAgent = await connectDB(`db_${id}_agents`);
    const dbPlubicAgent = await connectDB(`db_agents`);

    // Buscar el agente existente por su _id
    const existingAgent = await dbAgent.get(agentId);
    if (!existingAgent) {
      return res.status(404).json({
        success: false,
        message: "Agente no encontrado",
      });
    }
    const previousAgentName = existingAgent.name;
    // Actualizar los campos del agente, manteniendo los valores existentes si no se envían nuevos datos
    const updatedAgent = {
      ...existingAgent,
      ...updatedFields, // ✅ Esto permite agregar nuevos campos sin tocar esta función
      updatedAt: new Date().toISOString(),
    };


    // Guardar los cambios en la base de datos
    const result = await dbAgent.insert(updatedAgent);
    const resultPublic = await dbPlubicAgent.insert(updatedAgent);
    if (updatedFields.image && updatedFields.image.startsWith("data:image")) {
      const matches = updatedFields.image.match(/^data:(.+);base64,(.+)$/);
      if (matches) {
        const contentType = matches[1];
        const base64Data = matches[2];
        const buffer = Buffer.from(base64Data, "base64");

        try {
          await dbAgent.attachment.insert(
            result.id,
            "profile.jpg",
            buffer,
            contentType,
            { rev: result.rev }
          );
          await dbPlubicAgent.attachment.insert(
            result.id,
            "profile.jpg",
            buffer,
            contentType,
            { rev: result.rev }
          );
        } catch (err) {
          console.error("Error al guardar la imagen como adjunto:", err);
        }
      }
    }





    // ---- ACTUALIZAR LOS CHATS RELACIONADOS ----
    const dbChat = await connectDB(`db_${id}_chat`);

    const chatDocs = await dbChat.find({
      selector: {
        agent: previousAgentName
      }
    });

    const updatedChats = chatDocs.docs.map(chat => ({
      ...chat,
      agent: updatedAgent.name,
      updatedAt: new Date().toISOString()
    }));

    if (updatedChats.length > 0) {
      await dbChat.bulk({ docs: updatedChats });
    }

    // -------------------------------------------



    // Enviar respuesta exitosa con los datos del agente actualizado
    res.status(200).json({
      success: true,
      message: "Agente actualizado exitosamente",
      agent: updatedAgent,
    });
  } catch (error) {
    console.error("Error en updateAgentController:", error);

    // Enviar respuesta de error si algo salió mal
    res.status(500).json({
      success: false,
      error: "Error al actualizar el agente",
    });
  }
};

const updateChatPinnedController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params; // ID del chat a actualizar
  const { pinned } = req.body; // Nuevo valor del campo "pinned"
  try {
    const id = user._id.split("_").pop();
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    // Actualizar el campo "pinned"
    const updatedChat = {
      ...chat,
      pinned, // Actualiza el valor de "pinned" con el nuevo valor recibido
    };

    // Guardar los cambios en la base de datos
    await db.insert(updatedChat);

    res.status(200).json({
      success: true,
      message: "Chat actualizado correctamente",
      chat: updatedChat,
    });
  } catch (error) {
    console.error("Error en updateChatPinnedController:", error);
    res.status(500).json({
      success: false,
      error: "Error al actualizar el chat",
    });
  }
};

const updateMessagePinLikeController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params;
  const { timestamp, field } = req.body; // Agregamos field para indicar qué campo actualizar

  if (!['pinned', 'liked'].includes(field)) {
    return res.status(400).json({
      success: false,
      error: "El campo especificado debe ser 'pinned' o 'liked'"
    });
  }

  try {
    const id = user._id.split("_").pop();
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    // Buscar el mensaje específico por timestamp
    const messageIndex = chat.messages.findIndex(msg => msg.timestamp === timestamp);

    if (messageIndex === -1) {
      return res.status(404).json({
        success: false,
        error: "Mensaje no encontrado",
      });
    }

    // Actualizar el campo especificado (pinned o liked)
    chat.messages[messageIndex][field] = !chat.messages[messageIndex][field];

    // Guardar los cambios en la base de datos
    await db.insert(chat);

    res.status(200).json({
      success: true,
      message: `Estado de ${field} del mensaje actualizado correctamente`,
      chat: chat,
    });
  } catch (error) {
    console.error("Error en updateMessagePinLikeController:", error);
    res.status(500).json({
      success: false,
      error: `Error al actualizar el estado de ${field} del mensaje`,
    });
  }
};

const updateChatNameController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params; // ID del chat a actualizar
  const { name } = req.body; // Nuevo valor del campo "name"

  try {
    const id = user._id.split("_").pop();
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    // Actualizar el campo "name"
    const updatedChat = {
      ...chat,
      name, // Actualiza el valor de "name" con el nuevo valor recibido
    };

    // Guardar los cambios en la base de datos
    await db.insert(updatedChat);

    res.status(200).json({
      success: true,
      message: "Nombre del chat actualizado correctamente",
      chat: updatedChat,
    });
  } catch (error) {
    console.error("Error en updateChatNameController:", error);
    res.status(500).json({
      success: false,
      error: "Error al actualizar el nombre del chat",
    });
  }
};
const deleteAgentController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { agentId } = req.params;
  const { agentName } = req.body;


  try {
    const dbAgent = await connectDB(`db_${id}_agents`);
    const dbChat = await connectDB(`db_${id}_chat`);

    // Obtener el agente
    const agent = await dbAgent.get(agentId);

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: "Agente no encontrado",
      });
    }

    // Eliminar el agente
    await dbAgent.destroy(agent._id, agent._rev);

    // Buscar y eliminar todos los chats relacionados con el agente
    const { docs } = await dbChat.find({
      selector: { agent: agentName }
    });

    if (docs.length > 0) {
      await Promise.all(
        docs.map(({ _id, _rev }) => dbChat.destroy(_id, _rev))
      );
    }

    res.status(200).json({
      success: true,
      message: `Agente y ${docs.length} chats relacionados eliminados exitosamente`,
    });
  } catch (error) {
    console.error("Error en deleteAgentController:", error);
    res.status(500).json({
      success: false,
      error: "Error al eliminar el agente o sus chats",
    });
  }
};


const deleteChatAgentController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  const { name } = req.params;


  try {
    // Conectar a la base de datos de chats del usuario
    const dbChat = await connectDB(`db_${id}_chat`);

    // Buscar el documento cuyo campo `name` coincida
    const queryResult = await dbChat.find({
      selector: {
        agent: name,
        typeChat: "agentConfiguration",
      },
      limit: 1,
    });


    const chat = queryResult.docs[0];
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat no encontrado con el nombre proporcionado",
      });
    }
    // Limpiar el campo messages
    chat.messages = [];

    // Actualizar el documento
    const response = await dbChat.insert(chat);

    res.status(200).json({
      success: true,
      message: "Mensajes del chat eliminados exitosamente",
      data: response,
    });
  } catch (error) {
    console.error("Error en clearChatMessagesController:", error);

    res.status(500).json({
      success: false,
      error: "Error al limpiar los mensajes del chat",
    });
  }
};

const deleteMessageController = async (req, res) => {
  const user = req.user;
  const { chatId } = req.params;
  const { timestamp } = req.body;

  try {
    const id = user._id.split("_").pop();
    const dbName = `db_${id}_chat`;
    const db = await connectDB(dbName);

    const result = await db.find({
      selector: {
        _id: chatId,
      },
    });

    if (!result.docs || result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Chat no encontrado",
      });
    }

    const chat = result.docs[0];

    // Buscar el mensaje específico por timestamp
    const messageIndex = chat.messages.findIndex(msg => msg.timestamp === timestamp);

    if (messageIndex === -1) {
      return res.status(404).json({
        success: false,
        error: "Mensaje no encontrado",
      });
    }

    // Eliminar el mensaje del array
    chat.messages.splice(messageIndex, 1);

    // Guardar los cambios en la base de datos
    await db.insert(chat);

    res.status(200).json({
      success: true,
      message: "Mensaje eliminado correctamente",
      chat: chat,
    });
  } catch (error) {
    console.error("Error en deleteMessageController:", error);
    res.status(500).json({
      success: false,
      error: "Error al eliminar el mensaje",
    });
  }
};
const deleteAllChatsAgentsController = async (req, res) => {
  const user = req.user;
  const { type } = req.params;


  if (!["all", "chats", "agents"].includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Invalid type parameter. Use 'all', 'chats', or 'agents'.",
    });
  }

  try {
    const id = user._id.split("_").pop();

    const deleteAllDocs = async (db) => {
      const { rows } = await db.list({ include_docs: true });
      if (!rows.length) return;

      await Promise.all(
        rows.map(({ doc }) => db.destroy(doc._id, doc._rev))
      );
    };

    if (type === "all" || type === "chats") {
      const dbChat = await connectDB(`db_${id}_chat`);
      await deleteAllDocs(dbChat);
    }

    if (type === "all" || type === "agents") {
      const dbAgents = await connectDB(`db_${id}_agents`);
      await deleteAllDocs(dbAgents);
    }

    res.status(200).json({
      success: true,
      message: `Datos eliminados correctamente (${type})`,
    });
  } catch (error) {
    console.error("Error en deleteAllChatsAgentsController:", error);
    res.status(500).json({
      success: false,
      message: "Error eliminando datos del usuario",
    });
  }
};


const getAgentImagesController = async (req, res) => {
  const user = req.user;
  const id = user._id.split("_").pop();
  let { agentIds } = req.body;

  // Asegurarse de que agentIds sea un array
  if (!Array.isArray(agentIds)) {
    agentIds = [agentIds];
  }

  try {
    const dbAgent = await connectDB(`db_${id}_agents`);

    // Buscar todos los agentes cuyos _id estén en el array
    const result = await dbAgent.find({
      selector: {
        _id: { $in: agentIds },
      },
      fields: ["_id", "image"], // Retornar solo _id e image
    });
    res.status(200).json({
      success: true,
      message: "Imágenes de agentes obtenidas",
      images: result.docs,
    });
  } catch (error) {
    console.error("Error en getAgentImagesController:", error);
    res.status(500).json({
      success: false,
      error: "Error al obtener las imágenes de los agentes",
    });
  }
};



// const sendTextData = async ({
//   res,
//   text,
//   data,
//   type,
//   conf = {}
// }) => {
//   try {
//     const {
//       tokenInput = 0,
//       tokenInputCost = 0,
//       tokenOutput = 0,
//       tokenOutputCost = 0,
//       userId,
//       chat
//     } = conf


//     /*

//     */
//     if (chat) {
//       const dbChat = await connectDB(`db_${userId}_chat`);

//       if (chat?.autoClear) chat.messages = []

//       // let isNewChat = false;
//       // if (!result.docs || result.docs.length === 0) {
//       //   isNewChat = true;
//       //   chat = {
//       //     _id: chatId,
//       //     agent: agentName,
//       //     name: "Nuevo Chat",
//       //     messages: [],
//       //     createdAt: new Date().toISOString(),
//       //     updatedAt: new Date().toISOString(),

//       //   };
//       // }

//       const botMessage = {
//         type: "bot",
//         userId: "1234",
//         text: text,
//         isAutomate: true,
//         data: data || null,
//         timestamp: new Date().toISOString(),
//       };

//       chat.messages.push(botMessage)

//       await dbChat.insert({
//         ...chat,
//         // messages: [botMessage],
//         // typeChat: "text",
//         updatedAt: new Date().toISOString(),
//       })
//     }


//     /*

//     */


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


//     for (let i = 0; i < 2; i++) {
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
//             finishedAt: new Date().toISOString(),
//           },
//         }) + '\n'
//       );
//     }
//     // Add a 2 second delay
//     // await new Promise(resolve => setTimeout(resolve, 2000));
//   } catch (error) {
//     console.error('Error sending text data:', error);
//   }
// };
const duplicateAgent = async (req, res) => {
  try {
    const { agent } = req.body;
    const user = req.user; // Si usas middleware de autenticación
    const id = user._id.split("_").pop();
    if (!agent || typeof agent !== "object") {
      return res.status(400).json({ error: "Agente no válido" });
    }

    const dbName = `db_${id}_agents`;
    const db = await connectDB(dbName);

    // Preparar nuevo agente
    const newAgent = {
      ...agent,
      _id: uuidv4(),
      createdAt: new Date().toISOString(),
      type: "private",                      // ✅ Forzar tipo privado
      createdBy: id, // ✅ Asignar creador como el usuario actual
      pinned:true,
      duplicated:true
    };

    // Limpiar campos que no deben copiarse
    delete newAgent._rev; // si se incluye accidentalmente
    delete newAgent._attachments; // si el agente tenía adjuntos
    delete newAgent._deleted; // evitar duplicar estado borrado

    // Guardar en la base de datos
    await db.insert(newAgent);

    return res.status(201).json({ message: "Agente duplicado exitosamente", agent: newAgent });
  } catch (error) {
    console.error("Error duplicando agente:", error);
    return res.status(500).json({ error: "Error al duplicar agente" });
  }
};

module.exports = {
  // sendTextData,

  getChatListController,
  getChatMessagesController,
  getChatAgentsController,
  deleteChatController,
  sendMessageController,
  validateTokenGPT,
  updateChatsAgentsController,
  createAgentController,
  getAgentsController,
  getAgentsByIdsController,
  getPublicAgentsController,
  updateAgentPinnedController,
  getAgentByIdController,
  updateAgentController,
  updateChatPinnedController,
  updateChatNameController,
  deleteAgentController,
  deleteChatAgentController,
  updateMessagePinLikeController,
  deleteMessageController,
  deleteAllChatsAgentsController,
  getAgentImagesController,
  restartLastMessageController,
  searchInWebController,
  duplicateAgent
};



