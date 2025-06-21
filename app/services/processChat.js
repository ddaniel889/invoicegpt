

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
        tokenInput = 0,
        tokenInputCost = 0,
        // tokenOutput = 0,
        tokenOutputCost = 0,
        userId,
        agentId,
        chatId,
        threadId,
        replyId,
        record,
        // autoClear = false
      } = conf


      const encoder = tiktoken.encoding_for_model("gpt-4o-mini");
      const tokenOutput1 = encoder.encode(text);
      const tokensOutput = Array.from(tokenOutput1);
console.log('tokens', tokensOutput); // → [21373]

  
  
      /*
  
      */
      if (userId && agentId && chatId) {
        const dbChat = await connectDB(`db_${userId}_chat`);
  
        let chat = await dbChat.find({
          selector: {
            _id: chatId,
          },
        });
      
          
        if (chat.docs.length === 0) {
            chat = {
              _id: chatId,
              agent: agentId,
              name: "Nuevo Chat",
              messages: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
      
            const newChat = await dbChat.insert(chat);
            console.log('newChat', newChat)
            chat._rev = newChat._rev
        } else{
          chat = chat.docs[0];
        }

      
        if (type == "me" && chat?.autoClear && !threadId) chat.messages = []

        // console.log('threadId', threadId)
        const message = {
          type: type == "me" ? "me" : "bot",
          userId: "1234",
          text: data || text,
          ...(threadId ? { threadId: threadId } : null),
          ...(replyId ? { replyId: replyId } : null),
          ...(record ? { isRecord: record } : null),
          ...((type == "table" && typeof data == "object") ? { isTable: true   } : {}),
          ...((type == "graph" && typeof data == "object") ? { isGraph: true   } : {}),
          ...((type == "action" && typeof data == "object") ? { isAction: true   } : {}),
          ...((type == "online" ) ? { isOnline: true   } : {}),
          ...((type == "automate" ) ? { isAutomate: true   } : {}),
          ...((type == "active" ) ? { isActive: true   } : {}),
          ...((type == "image" ) ? { isImage: true   } : {}),
          ...((type == "audio" ) ? { isAudio: true   } : {}),
          ...((type == "viewer" ) ? { isViewer: true   } : {}),
          timestamp: new Date().toISOString(),
        };
  
        chat.messages.push(message)
    
       const result = await dbChat.insert({
          ...chat,
          updatedAt: new Date().toISOString(),
        })

      }
  
  
      let textChunk = ''
      if (type === 'me') {
        return false
      } else if (type === 'automate') {
        textChunk = text
      } else if (type === 'action' || type === 'table' || type === 'graph' || type === 'image' || type === 'audio' || type === 'online' || type === 'viewer') {
        textChunk = data 
      } else {
        textChunk = text?.replace(/\n/g, '<br/>') || text;
      }
  
      let n = 1

      if (
        // type == "text" ||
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
                token: tokensOutput,
                price: tokenOutputCost,
              },
              text: textChunk,
              threadId: threadId,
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