const { sendTextData, sendRealTime } = require("../processChat.js");


const meetToken = async ({
    res,
    text,
    type,
    conf
}) => {

    const {
        userId,
        agentId,
        chatId,
        selectedWorkspace
    } = conf

    try {

        await sendTextData({
            res,
            // token: token,
            text: `¡Hola! Te ayudo a configurar y gestionar tus tokens de API para diferentes proveedores de IA. Puedes tener múltiples tokens por proveedor y yo te ayudo a organizarlos.`,
            conf: {
                userId: userId,
                agentId: agentId,
                chatId: chatId,
                selectedWorkspace: selectedWorkspace
            }
        })

        await sendTextData({
            res,
            data: {
                status: 203,
                text: 'hello world'
            },
            type: 'token',
            conf: {
                userId: userId,
                agentId: agentId,
                chatId: chatId,
                selectedWorkspace: selectedWorkspace
            }
        })
    } catch (error) {
        console.error(error)
    }


}

module.exports = {
    meetToken
}