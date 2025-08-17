const axios = require("axios");
const { sendTextData } = require("../processChat.js");

const meetImage = async ({ res, token, prompt, type, conf }) => {
	try {
		const { userId, agentId, chatId } = conf;

		const systemPrompt = `
        Eres un agente que tiene que devolverme una imagen con el siguiente prompt:
        ${prompt}
        `;

		const image = await axios.post(
			`https://api.openai.com/v1/images/generations`,
			{
				prompt: systemPrompt,
				n: 1,
				size: "1024x1024",
			},
			{
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			},
		);

		await sendTextData({
			res,
			data: image.data.data[0].url,
			type: "image",
			conf: {
				userId: userId,
				agentId: agentId,
				chatId: chatId,
			},
		});

		return {
			success: true,
			text: "Mira tu nueva imagen",
		};
	} catch (error) {
		console.error(error);
	}
};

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
	conf,
}) => {
	try {
		const { userId, agentId, chatId } = conf;

		console.log("token", token);

		const systemPrompt = `
        Analiza esta imagen y determina qué categorías de mejora son más relevantes.
        
        Categorías disponibles: ${availableOptions.join(", ")}
        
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
            "studioLighting": true/false,
            "naturalLighting": true/false,
			"removableBackground": {"isRemovable": true/false, "color": "colorHex"},
          },
          "priority": ["orden", "de", "prioridad"]
        }
        

		- removableBackground: Indica si el fondo de la imagen puede ser removido o no, en base a que tenga un color solido.

        Sé específico y solo incluye las categorías que realmente aplican a esta imagen.
        No incluyas explicaciones adicionales, solo el JSON.
        No uses saltos de línea ni markdown.
        No uses comillas invertidas para el JSON.
        `;
		// Llamada a OpenAI Vision API
		const analysis = await axios.post(
			`https://api.openai.com/v1/chat/completions`,
			{
				model: "gpt-4o-mini",
				messages: [
					{
						role: "user",
						content: [
							{ type: "text", text: systemPrompt },
							{
								type: "image_url",
								image_url: {
									url: `data:image/jpeg;base64,${imageBase64}`,
								},
							},
						],
					},
				],
				max_tokens: 500,
			},
			{
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			},
		);

		const aiResponse = analysis.data.choices[0].message.content;
		console.log("respuesta de openai vision api", aiResponse);
		// Intentar parsear la respuesta JSON
		let parsedResponse;
		try {
			parsedResponse = JSON.parse(aiResponse);
		} catch (parseError) {
			console.error("Error parsing AI response:", parseError);
			// Fallback si la IA no devuelve JSON válido
			parsedResponse = {
				context: ["character", "clothing", "facialExpression"],
				confidence: 0.6,
				detectedElements: { person: true, clothing: true },
				priority: ["character", "clothing"],
			};
		}
		console.log("parsedResponse", parsedResponse);
		// Validar que tengamos al menos el contexto
		if (!parsedResponse.context || !Array.isArray(parsedResponse.context)) {
			parsedResponse.context = [];
		}

		return {
			success: true,
			data: parsedResponse,
		};
	} catch (error) {
		console.error("Error en análisis de imagen:", error);

		// Fallback en caso de error
		return {
			success: false,
			error: error.message,
			data: {
				context: [],
				confidence: 0.5,
				detectedElements: { person: true, clothing: true },
				priority: [],
			},
		};
	}
};

/**
 * function to fetch image as base64 by @lazaroysr96
 * @param {string} url
 * @returns {string}
 */
const fetchImageAsBase64 = async (url) => {
	try {
		const response = await axios.get(url, {
			responseType: "arraybuffer",
		});
		const base64 = Buffer.from(response.data, "binary").toString("base64");
		return `data:${response.headers["content-type"]};base64,${base64}`;
	} catch (error) {
		console.error("Error fetching image:", error);
		throw new Error("Could not fetch image");
	}
};
/**
 * @param {token: string, imageBase64: string, prompt: string, conf: object} param0
 * @returns { success: boolean, text: string }
 */
const editImage = async ({ token, imageBase64, prompt, conf }) => {
	try {
		const { userId, agentId, chatId } = conf;

		const systemPrompt = `
        Edita la imagen proporcionada con el siguiente prompt:
        ${prompt}
      `;

		// La imagen se recibe en base64, pero deve envuarse como multipart

		const formData = new FormData();
		const imageBlob = new Blob([Buffer.from(imageBase64, "base64")], {
			type: "image/png",
		});
		formData.append("image", imageBlob, "image.png");
		formData.append("mask", ""); // si quieres que la IA genere la máscara
		formData.append("prompt", systemPrompt);
		formData.append("model", "dall-e-2");
		formData.append("size", "1024x1024");
		formData.append("n", "1");

		console.log("formData", formData);

		const response = await axios.post(
			"https://api.openai.com/v1/images/edits",
			formData,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		await sendTextData({
			res,
			data: response.data.data[0].url,
			type: "image",
			conf,
		});

		return {
			success: true,
			text: "Imagen editada correctamente",
		};
	} catch (error) {
		console.error("Error editing image:", error);
		return {
			success: false,
			text: "Error al editar la imagen",
		};
	}
};

const createVariation = async ({ token, imageBase64, conf }) => {
	try {
		if (!imageBase64) {
			throw new Error("Image base64 is required");
		}

		const formData = new FormData();
		const imageBlob = new Blob([Buffer.from(imageBase64, "base64")], {
			type: "image/png",
		});
		formData.append("image", imageBlob, "image.png");
		formData.append("model", "dall-e-2");
		formData.append("size", "1024x1024");
		formData.append("n", "1");

		const response = await axios.post(
			"https://api.openai.com/v1/images/variations",
			formData,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		console.log("Variation creation response:", response.data);
		await sendTextData({
			res,
			data: response.data.data[0].url,
			type: "image",
			conf,
		});

		// const maskBase64 = response.data.data[0].b64_json;
		// return maskBase64;
	} catch (error) {
		console.error("Error creando variation:", error);
		throw error;
	}
};

const createMask = async ({ token, imageBase64, selectedOption, conf }) => {
	try {
		const prompt = `
        Crea una máscara PNG de la imagen proporcionada.
        La máscara debe dejar transparente todo excepto la zona correspondiente a "${selectedOption}".
      `;

		console.log("createMask called with prompt:", prompt);

		// Crear FormData para enviar la imagen y la máscara
		// Si estás usando Node < 18, asegúrate de que FormData esté instalado y configurado correctamente
		// Si estás en Node >= 18, puedes usar directamente el objeto FormData sin importar fs
		if (!imageBase64) {
			throw new Error("Image base64 is required");
		}

		// Crear FormData y añadir la imagen y el prompt
		// Aquí asumimos que la imagen es un string base64 sin el prefijo data:image/png;base64,
		// si lo tiene, debes quitarlo antes de crear el Blob.

		const formData = new FormData();
		const imageBlob = new Blob([Buffer.from(imageBase64, "base64")], {
			type: "image/png",
		});
		formData.append("image", imageBlob, "image.png");
		formData.append("prompt", prompt);
		formData.append("size", "1024x1024");
		formData.append("n", "1");

		const response = await axios.post(
			"https://api.openai.com/v1/images/variations",
			formData,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		// const response = await axios.post(
		//   "https://api.openai.com/v1/images/edits",
		//   {
		//     image: imageBuffer, // imagen original
		//     mask: null, // inicialmente null, IA generará la máscara
		//     prompt,
		//     n: 1,
		//     size: "1024x1024"
		//   },
		//   {
		//     headers: {
		//       "Content-Type": "application/json",
		//       Authorization: `Bearer ${token}`,
		//     },
		//   }
		// );

		console.log("Mask creation response:", response.data);
		await sendTextData({
			res,
			data: response.data.data[0].url,
			type: "image",
			conf,
		});

		const maskBase64 = response.data.data[0].b64_json;
		return maskBase64;
	} catch (error) {
		console.error("Error creando máscara:", error);
		throw error;
	}
};

module.exports = {
	meetImage,
	analyzeImage,
	fetchImageAsBase64,
	editImage,
	createMask,
	createVariation,
};
