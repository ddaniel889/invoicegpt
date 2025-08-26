const Replicate = require("replicate");
const axios = require("axios");
const { sendTextData } = require("../processChat.js");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs").promises;
const path = require("path");
const { spawn } = require("child_process");


const { connectDB } = require("../../controllers/utils.js");

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
	accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
	secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
	endpoint: "https://s3.fr-par.scw.cloud",
	s3ForcePathStyle: true,
});

const IMAGE_DB_PREFIX = "db_";
const IMAGE_DOC_TYPE = "image";
const IMAGE_STATE_DB_PREFIX = "db_img_state_";
const IMAGE_STATE_DOC_ID = "last_image_state";

const meetImage = async ({ res, token, prompt, type, conf }) => {
	try {
		const { userId, agentId, chatId, imageId: providedImageId } = conf;

		console.log("meetImage", { type, providedImageId, prompt });

		if (!userId) {
			throw new Error("Se requiere un userId para operaciones con imágenes");
		}

		const { sendText, sendNewImage } = utilSendMessages(res, token, userId, agentId, chatId, prompt);

		const targetImageId =
			type === "image"
				? providedImageId
				: await getImageState(userId, agentId, chatId);

		if (!targetImageId && type !== "image") {
			// TODO: Modificar por image-generate en vez de image
			throw new Error(
				"No se encontró una imagen de referencia. Por favor, genera una imagen primero.",
			);
		}

		if (targetImageId) {
			const imageDoc = await getImage(userId, targetImageId);

			switch (type) {
				// biome-ignore lint/suspicious/noFallthroughSwitchClause: <explanation>
				case "analyze-image": {
					const analysis = await analyzeImage({
						token,
						image: imageDoc.data,
						prompt,
					});
					sendText(analysis);
				}

					break;

				case "improve-image": {
					const improve = await getImageImproveContext({
						token,
						image: imageDoc.data,
					});
					return await sendTextData({
						res,
						data: { type: "image-improve", data: improve },
						type: "image",
						imageId: targetImageId,
					});
				}

				case "image-variation": {

					const imageData = await getImageVariation({ token, image: imageDoc.data })

					await sendNewImage(imageData)

				}
					break
				case "edit-image": {
					const imageData = await editImage({ token, image: imageDoc.data, mask: imageDoc.mask, prompt })
					await sendNewImage(imageData)
				}
					// Implementar edición
					break;
				default:
					throw new Error(`Tipo de operación no soportada: ${type}`);
			}
		} else {
			// Generar nueva imagen
			return await generateNewImage({
				token,
				prompt,
				sendNewImage,
			});
		}
	} catch (error) {
		console.error("Error en meetImage:", error);
		await sendTextData({
			res,
			data: `❌ Error al procesar la imagen: ${error.message}`,
			type: "text",
			conf: {
				userId: conf.userId,
				agentId: conf.agentId,
				chatId: conf.chatId,
			},
		});
		return { success: false, error: error.message };
	}
};

const generateNewImage = async ({
	token,
	prompt,
	sendNewImage,
}) => {
	try {
		const systemPrompt = `
   Eres un agente que tiene que devolverme una imagen con el siguiente prompt:
   ${prompt}
   `;

		const response = await axios.post(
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

		const imageUrl = response.data.data[0].url;
		//const imageId = `img_${uuidv4()}`;


		const imageData = await fetchImageAsBase64(imageUrl);

		await sendNewImage(imageData)

		return {
			success: true,
		};
	} catch (error) {
		console.error("Error en generateNewImage:", error);
		throw error;
	}
};

const analyzeImage = async ({ token, image, prompt }) => {
	try {
		const systemPrompt = `
        Eres un agente de inteligencia artificial que analiza imagenes y responde en referencia al siguiente prompt:

        ${prompt}
        
        - No uses saltos de línea ni markdown.
        `;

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
									//url: `data:image/jpeg;base64,${image}`,
									url: image,
								},
							},
						],
					},
				],
				max_tokens: 1000,
			},
			{
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			},
		);

		const aiResponse = analysis.data.choices[0].message.content;
		return aiResponse;
	} catch (error) {
		console.error("Error en análisis de imagen:", error);
		return error.message;
	}
};

const getImageImproveContext = async ({ token, image }) => {
	try {
		const systemPrompt = `
        Analiza esta imagen y determina qué categorías de mejora son más relevantes.
        
        Categorías disponibles: ["character","hairStyle","clothing","accessories","facialExpression","age","gender","gaze","landscape","scenario","weather","lightTone","imageFilter","proportions","artStyle","mask"]
        
        Devuelve solo un JSON con esta estructura exacta:
        {
          "context": ["array", "de", "categorias", "disponibles"],
          "detectedElements": {
            "person": true/false,
            "clothing": true/false,
            "landscape": true/false,
            "portrait": true/false,
            "product": true/false,
            "studioLighting": true/false,
            "naturalLighting": true/false,
			      "removableBackground": {"isRemovable": true/false, "color": "colorHex"},
          }
        }
        

		    - removableBackground: Indica si el fondo de la imagen puede ser removido o no, en base a que tenga un color solido.

        Sé específico y solo incluye las categorías que realmente aplican a esta imagen.
        No incluyas explicaciones adicionales, solo el JSON.
        No uses saltos de línea ni markdown.
        No uses comillas invertidas para el JSON.
        `;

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
									//url: `data:image/jpeg;base64,${imageBase64}`,
									url: image,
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
			context: parsedResponse.context,
			detectedElements: parsedResponse.detectedElements,
		};
	} catch (error) {
		console.error("Error en análisis de imagen:", error);

		// Fallback en caso de error
		return {
			context: [],
			detectedElements: { person: true, clothing: true },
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

const normalizeImageToBase64 = async (image) => {

	if (image.startsWith("http")) {
		image = await fetchImageAsBase64(image);
	}

	return image.replace(/^data:image\/\w+;base64,/, "");
}

/**
 * @param {token: string, imageBase64: string, prompt: string, conf: object} param0
 * @returns { success: boolean, text: string }
 */

// TODO: Utilizar la api completion para entender que elemento quiere editar el usuario
//      - Con el resultado utilizaremos la api de replit para obtener una mascara lo mas presisa posible
//      - Utilizar rembg para cuando el usuario solo quiera remover el fondo de una imagen

const editImage = async ({ token, image, mask, prompt }) => {
	try {
		const prePrompt = `
        Analiza el prompt proporcionado por el usuario (${prompt}) y determina qué parte de la imagen el usuario quiere editar.
        Si el usuario quiere editar el cabello, por ejemplo, debes identificar que el usuario quiere editar el cabello y que quiere hacer con con el cabello.
        Devuelve un prompt optimizado para editar la imagen
      `;

	  const { getPromptCompletionFromText } = sendToOpenAI(token, "gpt-4o-mini", 500);

	  const systemPrompt = await getPromptCompletionFromText(prePrompt);

		const base64Data = await normalizeImageToBase64(image);

		const imageMask = await removeBackgroundBase64(base64Data);

		//const imageMask = await getImageMask({ token, imageBase64: base64Data, prompt });

		const maskBlob = new Blob([Buffer.from(imageMask, "base64")], {
			type: "image/png",
		});
		const imageBlob = new Blob([Buffer.from(base64Data, "base64")], {
			type: "image/png",
		});


		const formData = new FormData();
		formData.append("image", imageBlob, "image.png");
		formData.append("mask", mask ?? maskBlob); // si quieres que la IA genere la máscara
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

		// return response.data.data[0].b64_json;
		return response.data.data[0].url;
	} catch (error) {
		console.error("Error editing image:", error);
		return {
			success: false,
			text: "Error al editar la imagen",
		};
	}
};

const getImageVariation = async ({ token, image }) => {
	try {
		if (!image) {
			throw new Error("Image base64 is required");
		}

		console.log("Variation creation request:", { image });

		const base64Data = await normalizeImageToBase64(image);

		const formData = new FormData();
		const imageBlob = new Blob([Buffer.from(base64Data, "base64")], {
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
		return response.data.data[0].url;

		// const maskBase64 = response.data.data[0].b64_json;
		// return maskBase64;
	} catch (error) {
		console.error("Error creando variation:", error);
		throw error;
	}
};

const getImageMask = async ({ token, imageBase64, prompt }) => {
	try {

		const systemPrompt = `
		Analiza el prompt proporcionado por el usuario (${prompt}) y determina qué parte de la imagen el usuario quiere editar.
		Devuelve uno de los siguientes valores:
			["character","hairStyle","clothing","accessories","facialExpression","age","gender","gaze","landscape","scenario","weather","lightTone","imageFilter","proportions","artStyle","mask"]
		`
		const { getPromptCompletionFromText } = sendToOpenAI(token, "gpt-4o-mini", 100);

		const maskArea = await getPromptCompletionFromText(systemPrompt);

		console.log("maskArea", maskArea);

		const imageMask = await getMaskFromReplicate(imageBase64, maskArea);

		console.log("imageMask", imageMask);

		return imageMask;

		} catch (error) {
			console.error("Error obteniendo area de máscara:", error);
			throw error;
		}
	};

// const removeBackgroundBase64 = async (base64Image) => {
// 	const tempDir = path.join(__dirname, "temp");
// 	const inputFileName = `${uuidv4()}.png`;
// 	const outputFileName = `output_${Date.now()}.png`;
// 	const inputPath = path.join(tempDir, inputFileName);
// 	const outputPath = path.join(tempDir, outputFileName);

// 	try {
// 		// Crear directorio temporal si no existe
// 		await fs.mkdir(tempDir, { recursive: true });

// 		// Convertir base64 a buffer y guardar archivo temporal
// 		const imageBuffer = Buffer.from(base64Image, "base64");
// 		await fs.writeFile(inputPath, imageBuffer);

// 		// Ejecutar rembg
// 		await new Promise((resolve, reject) => {
// 			const rembgProcess = spawn(
// 				"/home/yunior/venv/bin/rembg",
// 				["i", inputPath, outputPath],
// 				{
// 					stdio: "pipe",
// 					env: {
// 						...process.env,
// 						PATH: `/home/yunior/venv/bin:${process.env.PATH}`,
// 						VIRTUAL_ENV: "/home/yunior/venv",
// 					},
// 				},
// 			);

// 			let stderr = "";

// 			rembgProcess.stderr.on("data", (data) => {
// 				stderr += data.toString();
// 			});

// 			rembgProcess.on("close", (code) => {
// 				if (code === 0) resolve();
// 				else
// 					reject(
// 						new Error(`rembg process failed with code ${code}: ${stderr}`),
// 					);
// 			});

// 			rembgProcess.on("error", (error) => {
// 				reject(new Error(`Failed to start rembg process: ${error.message}`));
// 			});
// 		});

// 		// Leer imagen resultante y convertir a base64
// 		const outputBuffer = await fs.readFile(outputPath);
// 		return outputBuffer.toString("base64");
// 	} catch (error) {
// 		console.error("Error al procesar la imagen:", error);
// 		throw new Error(error.message);
// 	} finally {
// 		// Limpiar archivos temporales
// 		try {
// 			await Promise.all([
// 				fs.unlink(inputPath).catch(() => { }),
// 				fs.unlink(outputPath).catch(() => { }),
// 			]);
// 		} catch (cleanupError) {
// 			console.error("Error al limpiar archivos temporales:", cleanupError);
// 		}
// 	}
// };

const removeBackgroundBase64 = async (base64Image) => {
	const formData = new FormData();
	const imageBlob = new Blob([Buffer.from(base64Image, "base64")], {
		type: "image/png",
	});
	formData.append("file", imageBlob, "image.png");
  
	const response = await axios.post("http://localhost:7000/api/remove", formData, {
	  responseType: "arraybuffer", // Para recibir la imagen como binario
	});
  
	// Retorna imagen en Base64 lista para usar
	return Buffer.from(response.data, "binary").toString("base64");
  };

// TODO: Funciones Utiles, se recomienda mover esto

async function storeImage(userId, imageData, metadata = {}) {
	try {
		// Conectar a la base de datos de imágenes del usuario
		const dbName = `${IMAGE_DB_PREFIX}${userId}_images`;
		const db = await connectDB(dbName);

		// Crear ID único para la imagen
		const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

		// Documento a guardar
		const doc = {
			_id: imageId,
			type: IMAGE_DOC_TYPE,
			data: imageData, // Imagen en base64
			metadata: {
				...metadata,
				createdAt: new Date().toISOString(),
				size: Buffer.byteLength(imageData, "utf8"),
				format: imageData.split(";")[0].split("/")[1] || "png",
			},
		};

		// Insertar el documento
		const response = await db.insert(doc);
		return {
			success: true,
			imageId: response.id,
			rev: response.rev,
			metadata: doc.metadata,
		};
	} catch (error) {
		console.error("Error al almacenar la imagen:", error);
		throw error;
	}
}

async function getImage(userId, imageId) {
	try {
		const dbName = `${IMAGE_DB_PREFIX}${userId}_images`;
		const db = await connectDB(dbName);
		return await db.get(imageId);
	} catch (error) {
		if (error.statusCode === 404) {
			return null; // Imagen no encontrada
		}
		throw error;
	}
}

async function updateImageMetadata(userId, imageId, updates) {
	try {
		const dbName = `${IMAGE_DB_PREFIX}${userId}_images`;
		const db = await connectDB(dbName);

		// Obtener el documento actual
		const doc = await db.get(imageId);

		// Actualizar metadatos
		const updatedDoc = {
			...doc,
			metadata: {
				...doc.metadata,
				...updates,
				updatedAt: new Date().toISOString(),
			},
			_rev: doc._rev,
		};

		// Guardar cambios
		const response = await db.insert(updatedDoc);
		return {
			success: true,
			rev: response.rev,
		};
	} catch (error) {
		console.error("Error al actualizar metadatos de la imagen:", error);
		throw error;
	}
}

const getImageState = async (userId, agentId, chatId) => {
	try {
		const dbName = `${IMAGE_STATE_DB_PREFIX}${userId}`;

		const db = await connectDB(dbName);
		const doc = await db.get(IMAGE_STATE_DOC_ID).catch((err) => {
			if (err.status === 404) return null;
			throw err;
		});

		return doc ? doc[agentId]?.[chatId] || null : null;
	} catch (error) {
		console.error("Error al obtener el estado de imágenes:", error);
		throw error;
	}
};

/**
 * Establece la última imagen generada para un usuario, agente y chat específicos
 */
const setLastImageId = async (userId, agentId, chatId, imageId) => {
	try {
		const dbName = `${IMAGE_STATE_DB_PREFIX}${userId}`;
		const db = await connectDB(dbName);

		console.log("conectando con base de datos:", dbName);

		// Intentar obtener el documento existente
		let doc;
		try {
			console.log("obteniendo documento existente");
			doc = await db.get(IMAGE_STATE_DOC_ID);
		} catch (err) {
			console.log("documento no encontrado", err);
			if (err.statusCode === 404) {
				console.log("creando nuevo documento");
				// Crear un nuevo documento si no existe
				doc = {
					_id: IMAGE_STATE_DOC_ID,
					[agentId]: {
						[chatId]: imageId,
					},
				};
			} else {
				throw err;
			}
		}

		// Actualizar o crear la entrada para este agente y chat
		if (!doc[agentId]) doc[agentId] = {};
		doc[agentId][chatId] = imageId;

		// Guardar los cambios
		//await db.put(doc);
		const response = await db.insert(doc);
		console.log("documento guardado", response);
		return true;
	} catch (error) {
		console.error("Error al actualizar el estado de imágenes:", error);
		throw error;
	}
};


const utilSendMessages = (res, token, userId, agentId, chatId, prompt) => {
	const sendText = (text) => {
		return sendTextData({
			res,
			data: text,
			type: "text",
			conf: {
				userId,
				agentId,
				chatId,
			},
		});
	};

	const sendNewImage = async (imageData) => {
		const { imageId: newImageId } = await storeImage(userId, imageData, {
			prompt,
			type: "generated",
			agentId,
			chatId,
		});

		await setLastImageId(userId, agentId, chatId, newImageId);

		return sendTextData({
			res,
			data: {
				type: "image",
				data: { imageUrl: imageData, imageId: newImageId, action: "image" },
			},
			type: "image",
			conf: {
				userId,
				agentId,
				chatId,
				imageId: newImageId,
			},
			imageId: newImageId,
		});
	}

	return {
		sendText,
		sendNewImage,
	};
};


const getMaskFromReplicate = async (imageUrl, prompt) => {
	const replicate_token = process.env.REPLICATE_API_KEY || "r8_58MizKgmMoARxwvguGrE8EYrxbbm2fj050ygG";
	const replicate = new Replicate({
		auth: replicate_token,
	});
	try {
		const output = await replicate.run(
			"cjwbw/grounded-sam:latest",
			{
				input: {
					image: imageUrl,
					text_prompt: prompt, // ejemplo: "hair", "clothing", "face"
				},
			}
		);

		// El output normalmente devuelve una URL con la máscara generada
		return output;
	} catch (error) {
		console.error("Error obteniendo máscara con Replicate:", error);
		throw error;
	}
}

const sendToOpenAI = (token, model, maxTokens) => {
	const getPromptCompletionFromText = async (prompt) => {
		try {
			const response = await axios.post(
				"https://api.openai.com/v1/chat/completions",
				{
					model: model,
					temperature: 0.5,
					max_tokens: maxTokens,
					messages: [{ role: "user", content: prompt }],
				},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			return response.data.choices[0].message.content;
		} catch (error) {
			console.error("Error obteniendo area de máscara:", error);
			throw error;
		}
	};

	return {
		getPromptCompletionFromText,
	};
};



const saveToS3 = async (s3, conf, imageData) => {
	try {
		const params = {
			Bucket: "factura-gpt",
			Key: `images/${Date.now()}.png`,
			Body: Buffer.from(imageData, "base64"),
			ContentType: "image/png",
		};
		const response = await s3.upload(params).promise();
		return response.Location;
	} catch (error) {
		console.error("Error al guardar la imagen en S3:", error);
		throw error;
	}
};



module.exports = {
	meetImage,	
};
