const { sendTextData } = require("../processChat.js");


const meetToken = async ({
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
            type: 'token'
        })
    } catch (error) {
        console.error(error)
    }


}

module.exports = {
    meetToken
}