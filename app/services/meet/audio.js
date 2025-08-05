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
            chatId
        } = conf

        const scriptPrompt = `
        Eres un guionista experto. Basándote en este prompt:
        "${prompt}"
        
        Genera un guion natural y conversacional que capture la esencia del mensaje. 
        El guion debe ser claro, conciso y sonar natural al ser leído en voz alta.
        No incluyas acotaciones ni indicaciones de guion, solo el texto a ser narrado.
        Limita la respuesta a 2-3 oraciones.`

        const scriptResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 256,
          messages: [{
            role: 'user',
            content: scriptPrompt
          }]
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          }
        });

        const script = scriptResponse.data.choices[0].message.content;

        const audio = await axios.post(`https://api.openai.com/v1/audio/speech`, {
          input: script,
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
          data: audioBase64,
          type: 'audio',
          conf: {
            userId: userId,
            agentId: agentId,
            chatId: chatId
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