const { sendTextData } = require("../processChat.js");


const meetDeliver = async ({
    res,
    text,
    type,
    conf
}) => {

    try {

        await sendTextData({
            res,
            data: {
                text: 'hello world'
            },
            type: 'deliver'
        })
    } catch (error) {
        console.error(error)
    }

}

module.exports = {
    meetDeliver
}