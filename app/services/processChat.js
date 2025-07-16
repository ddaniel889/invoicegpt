

const { connectDB } = require('../controllers/utils');
const tiktoken = require('tiktoken');

const sendTextData = async ({
    res,
    text = '',
    data = null,
    type,
    conf = {}
  }) => {
    try {
      const {
        // tokenInput = 0,
        // tokenInputCost = 0,
        tokenOutputCost = 0,
        userId,
        agentId,
        chatId,
        threadId,
        docId,
        replyId,
        record,
        typeChat
      } = conf

      let prompt = ""
      if(type == "text"){
        prompt = text
      }

      const encoder = tiktoken.encoding_for_model("gpt-4o-mini");
      const tokenOutput1 = encoder.encode(prompt);
      const tokensOutput = Array.from(tokenOutput1);

      const timestamp = new Date().toISOString()
      
      if (userId  && chatId) {
        const dbChat = await connectDB(`db_${userId}_chat`);
        let chat;

        try {
          chat = await dbChat.get(chatId);
        } catch (err) {
          if (err.statusCode === 404) {
            // No existe, lo creamos
            chat = {
              _id: chatId,
              agent: agentId || 'default',
              name: "Nuevo Chat",
              messages: [],
              typeChat,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            };
        
            console.log('Creando nuevo chat:', chat);
            const newChat = await dbChat.insert(chat);
            chat._rev = newChat.rev;
          } else {
            console.error("Error inesperado al buscar el chat:", err);
            throw err; // Re-lanza si no es un error 404
          }
        }
      
        // if (type == "me" && chat?.autoClear && !threadId) chat.messages = []
        if (type == "me" && chat?.autoClear) chat.messages = []

        console.log("type threadId", threadId)
        const message = {
          type: type == "me" ? "me" : "bot",
          userId: "1234",
          text: data || text,
          timestamp: timestamp,
          ...(threadId ? { threadId: threadId } : null),
          ...(docId ? { docId: docId } : null),
          ...(replyId ? { replyId: replyId } : null),
          ...(record ? { isRecord: record } : null),
          ...((type == "table" && typeof data == "object") ? { isTable: true   } : {}),
          ...((type == "graph" && typeof data == "object") ? { isGraph: true   } : {}),
          ...((type == "action" && typeof data == "object") ? { isAction: true   } : {}),
          ...((type == "api" && typeof data == "object") ? { isApi: true   } : {}),
          ...((type == "online" ) ? { isOnline: true   } : {}),
          ...((type == "automate" ) ? { isAutomate: true   } : {}),
          ...((type == "active" ) ? { isActive: true   } : {}),
          ...((type == "image" ) ? { isImage: true   } : {}),
          ...((type == "audio" ) ? { isAudio: true   } : {}),
          ...((type == "viewer" ) ? { isViewer: true   } : {}),
        };
  
        chat.messages.push(message)
    

        chat.updatedAt = new Date().toISOString()

        // console.log('3i44u8848888888')
       const result = await dbChat.insert(chat)

      //  console.log('44444444444444', result)
        // console.log('11111222233344455', result)
      }
  
  
      let textChunk = ''
      if (type === 'me' || type === 'bot-end') {
        return false
      } else if (type === 'automate') {
        textChunk = data
      } else if (type === 'fn' || type === 'doc' || type === 'api' || type === 'action' || type === 'table' || type === 'graph' || type === 'image' || type === 'audio' || type === 'online' || type === 'viewer') {
        textChunk = data 
      } else {
        textChunk = text?.replace(/\n/g, '<br/>') || text;
      }
  
      let n = 1

      if (
        type == "doc" ||
        type == "fn" ||
        type == "api" ||
        type == "viewer" ||
        type == "stream" ||
        type == "table" || 
        type == "graph" || 
        type == "action" || 
        type == "automate" || 
        type == "asset" ||
        type == "image" ||
        type == "audio" ||
        type == "online"
      ) {
        n = 2
      } 

      for (let i = 0; i < n; i++) {
        res.write(
          JSON.stringify({
            type: 'info',
            timestamp: 'ABC123DEF4567890XYZ'.repeat(1000),
            data: {
              id: '1234',
              type: type,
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
              timestamp: timestamp,
              finishedAt: new Date().toISOString(),
            },
          }) + '\n'
        );
      }
      
    } catch (error) {
      console.error('Error sending text data:', error);
    }
  };
  
  

module.exports = {
  sendTextData
}