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

// Nueva función para análisis de imágenes con OpenAI Vision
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
        `;

        // Llamada a OpenAI Vision API
        const analysis = await axios.post(`https://api.openai.com/v1/chat/completions`, {
            model: "gpt-4-vision-preview",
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

        // Validar que tengamos al menos el contexto
        if (!parsedResponse.context || !Array.isArray(parsedResponse.context)) {
            parsedResponse.context = ['character', 'clothing', 'facialExpression'];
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
                context: ['character', 'clothing', 'facialExpression'],
                confidence: 0.5,
                detectedElements: { person: true, clothing: true },
                priority: ['character', 'clothing']
            }
        };
    }
}

module.exports = {
    meetImage,
    analyzeImage
}