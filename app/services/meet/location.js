const axios = require("axios");
const { sendTextData } = require("../processChat.js");


const meetLocation = async ({
    res,
    text,
    type,
    conf
}) => {
    try {    
      
      const {
        userId,
        agentId,
        chatId,
      } = conf


      await sendTextData({
        res,
        data: {
          text: "Hola, ¿en qué te puedo ayudar?",
          status: 200
        },
        type: "location",
        conf: {
          userId: userId,
          agentId: agentId,
          chatId: chatId,
        }
      })

    } catch (error) {
        console.error(error)
    }
}

module.exports = {
    meetLocation
}