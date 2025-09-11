const { sendTextData } = require("../processChat.js");


const meetTimer = async ({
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
            selectedWorkspace
        } = conf;

        await sendTextData({
            res,
            data: {
                text: 'hello world'
            },
            type: 'timer',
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
    meetTimer
}