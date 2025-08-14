const axios = require("axios");
const { sendTextData } = require("../processChat.js");

const meetImage = async ({
    res,
    token,
    prompt,
    type,
    conf
}) => {
    try {
        const {
            userId,
            agentId,
            chatId
        } = conf

        const systemPrompt = `
        Eres un agente que tiene que devolverme una imagen con el siguiente prompt:
        ${prompt}
        `

        const image = await axios.post(`https://api.openai.com/v1/images/generations`, {
          prompt: systemPrompt,
          n: 1,
          size: "1024x1024"
        }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });


        await sendTextData({
          res,
          data: image.data.data[0].url,
          type: 'image',
          conf: {
            userId: userId,
            agentId: agentId,
            chatId: chatId
          }
        })

        return {
            success: true,
            text: 'Mira tu nueva imagen'
        }

    } catch (error) {
        console.error(error)
    }
}


/**
 * Función para análisis de imágenes con OpenAI Vision by @lazaroysr96
 * 
 * @param {token: string, imageBase64: string, availableOptions: string[], conf: {userId: string, agentId: string, chatId: string}} param0 
 * @returns {success: boolean, data: {context: string[], confidence: number, detectedElements: {person: boolean, clothing: boolean, landscape: boolean, portrait: boolean, product: boolean, studio_lighting: boolean, natural_lighting: boolean}, priority: string[]}}
 */
const analyzeImage = async ({
    res,
    token,
    imageBase64,
    availableOptions,
    conf
}) => {
    try {
        const {
            userId,
            agentId,
            chatId
        } = conf

        console.log("token", token)
        
        const systemPrompt = `
        Analiza esta imagen y determina qué categorías de mejora son más relevantes.
        
        Categorías disponibles: ${availableOptions.join(', ')}
        
        Devuelve solo un JSON con esta estructura exacta:
        {
          "context": ["array", "de", "categorias", "relevantes"],
          "confidence": 0.85,
          "detectedElements": {
            "person": true/false,
            "clothing": true/false,
            "landscape": true/false,
            "portrait": true/false,
            "product": true/false,
            "studio_lighting": true/false,
            "natural_lighting": true/false
          },
          "priority": ["orden", "de", "prioridad"]
        }
        
        Sé específico y solo incluye las categorías que realmente aplican a esta imagen.
        No incluyas explicaciones adicionales, solo el JSON.
        No uses saltos de línea ni markdown.
        No uses comillas invertidas para el JSON.
        `;
        // Llamada a OpenAI Vision API
        const analysis = await axios.post(`https://api.openai.com/v1/chat/completions`, {
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: [
                        { type: "text", text: systemPrompt },
                        {
                            type: "image_url",
                            image_url: {
                                url: `data:image/jpeg;base64,${imageBase64}`
                            }
                        }
                    ]
                }
            ],
            max_tokens: 500
        }, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        const aiResponse = analysis.data.choices[0].message.content;
        console.log("respuesta de openai vision api", aiResponse)
        // Intentar parsear la respuesta JSON
        let parsedResponse;
        try {
            parsedResponse = JSON.parse(aiResponse);
        } catch (parseError) {
            console.error('Error parsing AI response:', parseError);
            // Fallback si la IA no devuelve JSON válido
            parsedResponse = {
                context: ['character', 'clothing', 'facialExpression'],
                confidence: 0.6,
                detectedElements: { person: true, clothing: true },
                priority: ['character', 'clothing']
            };
        }
        console.log("parsedResponse", parsedResponse)
        // Validar que tengamos al menos el contexto
        if (!parsedResponse.context || !Array.isArray(parsedResponse.context)) {
            parsedResponse.context = [];
        }

        return {
            success: true,
            data: parsedResponse
        };

    } catch (error) {
        console.error('Error en análisis de imagen:', error);
        
        // Fallback en caso de error
        return {
            success: false,
            error: error.message,
            data: {
                context: [],
                confidence: 0.5,
                detectedElements: { person: true, clothing: true },
                priority: []
            }
        };
    }
}

/**
 * function to fetch image as base64 by @lazaroysr96
 * @param {string} url 
 * @returns {string}
 */
const fetchImageAsBase64 = async (url) => {
    try {
        const response = await axios.get(url, {
            responseType: 'arraybuffer'
        });
        const base64 = Buffer.from(response.data, 'binary').toString('base64');
        return `data:${response.headers['content-type']};base64,${base64}`;
    } catch (error) {
        console.error('Error fetching image:', error);
        throw new Error('Could not fetch image');
    }
};

module.exports = {
    meetImage,
    analyzeImage,
    fetchImageAsBase64
}