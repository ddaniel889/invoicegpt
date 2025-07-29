const axios = require("axios"); 
const { connectDB } = require("../automate/utils");
const { sendTextData } = require("../processChat");

const meetExitAgent = async ({
    res,
    prompt,
    type,
    conf
}) => {
    try {
        console.log('User requested to exit agent')

        const { userId, agentId, chatId } = conf;
        // Limpiar el chat de automatización
        if (chatId) {
          try {
            const dbChat = await connectDB(`db_${userId}_chat`)
            const chat = await dbChat.get(chatId)

            // Limpiar datos de automatización
            chat.data = {}
            chat.action = {}
            chat.state = {}
            chat.threadId = null
            chat.docId = null
            chat.appId = null
            chat.scrapId = null

            await dbChat.insert(chat)
            console.log('Chat automation data cleared')
          } catch (error) {
            console.error('Error clearing chat automation data:', error)
          }
        }

        console.log('json_response mdriejcvuieh')
        // Mensajes variados para salir de automatización
        const exitMessages = [
          '¡Perfecto! He salido del modo asistente. ¿En qué más puedo ayudarte?',
          'Entendido, he terminado el proceso. ¿Hay algo más en lo que pueda asistirte?',
          '¡Listo! Ya no estoy en modo asistente. ¿Qué te gustaría hacer ahora?',
          'De acuerdo, he cancelado el proceso. ¿En qué puedo ayudarte?',
          '¡Perfecto! He salido del modo bot. ¿Qué necesitas ahora?',
          'Entendido, he parado el asistente. ¿Hay algo más que quieras hacer?',
          '¡Listo! He terminado con el proceso. ¿En qué más puedo ser útil?',
          'De acuerdo, he desconectado del modo asistente. ¿Qué te gustaría hacer?'
        ]

        const randomMessage = exitMessages[Math.floor(Math.random() * exitMessages.length)]

        await sendTextData({
          res,
          text: randomMessage,
          type: 'stream',
          conf: {
            userId: userId,
            agentId: agentId,
            chatId: chatId
          }
        })

        return {
          success: true,
          text: 'Automation exited successfully'
        }
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    meetExitAgent
}