const axios = require("axios"); 
const { sendTextData } = require("../processChat.js");

const meetAudio = async ({
    res,
    prompt,
    token,
    type,
    conf
}) => {
    try {
        const {
            userId,
            agentId,
            chatId,
            selectedWorkspace
        } = conf


        const audio = await axios.post(`https://api.openai.com/v1/audio/speech`, {
          input: prompt.lyrics || '',
          model: "tts-1",
          voice: "alloy",
          response_format: "mp3",
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          responseType: 'arraybuffer'
        });

        const base64Audio = Buffer.from(audio.data).toString('base64');
        const audioBase64 = `data:audio/mp3;base64,${base64Audio}`;


        await sendTextData({
          res,
          data: {
            audio:audioBase64,
            timestamp: new Date().toISOString(),
            text: prompt.lyrics || '',
          },
          type: 'audio',
          conf: {
            userId: userId,
            agentId: agentId,
            chatId: chatId,
            selectedWorkspace: selectedWorkspace
          }
        })

        return {
          success: true,
          text: 'Mira tu nuevo audio'
        }
    } catch (error) {
        console.error(error)
    }
}

module.exports = {
    meetAudio
}