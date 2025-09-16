const Replicate = require("replicate");
const axios = require("axios");
const { sendTextData } = require("../processChat.js");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
require("dotenv").config();

const REMBG_API = "http://localhost:7000/api/remove";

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
		const {
			userId,
			agentId,
			chatId,
			imageId: providedImageId,
			selectedWorkspace,
		} = conf;

		if (!userId) {
			throw new Error("Se requiere un userId para operaciones con imágenes");
		}

		const { sendText, sendNewImage, sendVideo } = utilSendMessages(
			res,
			token,
			userId,
			agentId,
			chatId,
			selectedWorkspace,
			prompt,
		);

		console.log("meetImage", { type: type, prompt: prompt });

		const targetImageId =
			type === "image" ||
			type === "image-generate" ||
			type === "regenerate-image" ||
			type === "media"
				? providedImageId
				: await getImageState(userId, agentId, chatId, selectedWorkspace);

		if (
			!targetImageId &&
			type !== "image" &&
			type !== "image-generate" &&
			type !== "media"
		) {
			// TODO: Modificar por image-generate en vez de image
			throw new Error(
				"No se encontró una imagen de referencia. Por favor, genera una imagen primero.",
			);
		}

		let action;
		let systemPrompt;

		if (typeof prompt == "object") {
			action = prompt.action;
			systemPrompt = prompt.prompt;
		} else {
			action = type;
			systemPrompt = prompt;
		}

		if (targetImageId) {
			const imageDoc = await getImage(userId, targetImageId, selectedWorkspace);

			switch (action) {
				case "analyze-image":
					{
						const analysis = await analyzeImage({
							token,
							image: imageDoc.data,
							systemPrompt,
						});
						sendText(analysis);
					}

					break;

				case "improve-image": {
					const originPrompt = prompt.prompt;
					const originModel = prompt.model;
					const improve = await getImageImproveContext({
						token,
						image: imageDoc.data,
					});

					return await sendTextData({
						res,
						data: {
							type: "image-improve",
							data: improve,
							imageId: targetImageId,
							prompt: originPrompt,
							model: originModel,
						},
						type: "image",
						imageId: targetImageId,
					});
				}

				case "image-variation":
					{
						const imageData = await getImageVariation({
							token,
							image: imageDoc.data,
						});

						await sendNewImage(imageData);
					}
					break;

				case "edit-image":
					{
						const { model, prompt: sysPrompt } = prompt;

						switch (model) {
							case "dall-e-2": {
								const imageData = await editImage({
									token,
									image: imageDoc.data,
									mask: imageDoc.mask,
									systemPrompt,
									prompt,
								});
								await sendNewImage(imageData);

								break;
							}

							case "google/nano-banana": {
								const imageData = await editImageWithGoogleNanoBanana(
									[imageDoc.data],
									sysPrompt,
								);
								await sendNewImage(imageData);

								break;
							}
						}
					}

					break;

				case "image-save":
					{
						const imageUrl = await saveToS3(
							s3,
							conf,
							imageDoc.data.replace(/^data:image\/\w+;base64,/, ""),
						);
						await sendText(`Imagen guardada exitosamente: ${imageUrl}`);
					}

					break;

				case "regenerate-image":
					{
						console.log("Regenerating image with model:", action, prompt);
						const { model, prompt: sysPrompt } = prompt;
						console.log("Regenerating image with model:", { model, sysPrompt });
						switch (model) {
							case "dall-e-2": {
								const imageData = await getImageFromGPTImage1(token, sysPrompt);
								await sendNewImage(imageData, model);
								break;
							}
							case "google/imagen-4-fast": {
								const imageData =
									await getImageFromGoogleImagen4Fast(sysPrompt);
								await sendNewImage(imageData, model);
								break;
							}
							case "prunaai/wan-2.2-image": {
								const imageData = await getImageFromPrunaaiWanImage(sysPrompt);
								await sendNewImage(imageData, model);
								break;
							}
							case "gpt-image-1": {
								const imageData = await getImageFromGPTImage1(token, sysPrompt);
								await sendNewImage(imageData, model);
								break;
							}

							case "bytedance/seedance-1-lite": {
								const { imageUrl: image } = prompt;
								const videoUrl = await generateVideoWithBytedanceSeedance1Lite(
									systemPrompt,
									image,
								);
								await sendVideo(videoUrl, "bytedance/seedance-1-lite");
								break;
							}
						}
					}
					break;

				default:
					throw new Error(`Tipo de operación no soportada: ${type}`);
			}
		} else {
			switch (type) {
				case "image": {
					// Por ahora ambos llaman a generateNewImage // TODO: eliminar este case combinado cuando tengamos acceso a image-1
					return await generateNewImage({
						token,
						prompt,
						sendNewImage,
					});
				}

				case "media":
					{
						return await sendTextData({
							res,
							data: {
								type: "image-ai-studio",
							},
							type: "image",
						});
					}
					break;

				default:
					throw new Error(`Tipo de operación no soportada: ${type}`);
			}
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
				selectedWorkspace: conf.selectedWorkspace,
			},
		});
		return { success: false, error: error.message };
	}
};

const generateNewImage = async ({ token, prompt, sendNewImage }) => {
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

		const imageData = await fetchImageAsBase64(imageUrl);

		await sendNewImage(imageData, "dall-e-2");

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

		{${prompt}}
        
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

		let parsedResponse;
		try {
			parsedResponse = JSON.parse(aiResponse);
		} catch (parseError) {
			console.error("Error parsing AI response:", parseError);
			parsedResponse = {
				context: [],
			};
		}
		console.log("parsedResponse", parsedResponse);

		if (!parsedResponse.context || !Array.isArray(parsedResponse.context)) {
			parsedResponse.context = [];
		}

		return {
			context: parsedResponse.context,
			detectedElements: parsedResponse.detectedElements,
		};
	} catch (error) {
		console.error("Error en análisis de imagen:", error);

		return {
			context: [],
		};
	}
};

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
};

const editImage = async ({ token, image, mask, sysPrompt, prompt }) => {
	const { getPromptCompletionFromText } = sendToOpenAI(
		token,
		"gpt-4o-mini",
		500,
	);

	// enum model = {replicate-apis,rembg-api}

	let model, maskArea, originPrompt;

	let isBot = false;

	if (typeof prompt !== "string") {
		model = prompt.model;
		maskArea = prompt.mask;
		originPrompt = prompt.prompt;
		isBot = true;
	}

	try {
		const prePrompt = `
        Analiza el prompt proporcionado por el usuario (${prompt}) y determina qué parte de la imagen el usuario quiere editar.
        Si el usuario quiere editar el cabello, por ejemplo, debes identificar que el usuario quiere editar el cabello y que quiere hacer con con el cabello.
        
		Debuelve un JSON con el sigiente formato:

		{
		action: "rembg-api" | "replicate-apis",
		optimizedPrompt: "prompt optimizado"
		}

		# action:

		- rembg-api: Si se trata de modificar elementos de fondo (prority 7/10)
		- replicate-apis: Se se trata de modificar objetos en primer plano (prority 3/10)


		- Si el usuario no indica explictamente una
		- Devuelve unicamente json valido, sin markdown, sin explicaciones adicionales, sin saltos de linea.
      `;

		let systemPrompt;

		if (isBot) {
			systemPrompt = {
				action: model,
				optimizedPrompt: originPrompt,
			};
		} else {
			systemPrompt = await getPromptCompletionFromText(prePrompt);
		}

		console.log("edit image system", systemPrompt);

		const { action, optimizedPrompt } =
			typeof systemPrompt === "string"
				? JSON.parse(systemPrompt)
				: systemPrompt;

		const base64Data = await normalizeImageToBase64(image);

		let imageMask;

		if (action === "replicate-apis") {
			imageMask = await getImageMask({
				token,
				imageBase64: base64Data,
				prompt: optimizedPrompt,
				maskArea,
			});
		} else {
			imageMask = await removeBackgroundBase64(base64Data);
		}

		const maskBufferPng = await sharp(Buffer.from(imageMask, "base64"))
			.resize(1024, 1024, {
				fit: "contain",
				background: { r: 0, g: 0, b: 0, alpha: 0 },
			})
			.png()
			.toBuffer();

		const imageBufferPng = await sharp(Buffer.from(base64Data, "base64"))
			.resize(1024, 1024, {
				fit: "contain",
				background: { r: 0, g: 0, b: 0, alpha: 0 },
			})
			.png()
			.toBuffer();

		const maskBlob = new Blob([maskBufferPng], {
			type: "image/png",
		});

		const imageBlob = new Blob([imageBufferPng], {
			type: "image/png",
		});

		const formData = new FormData();
		formData.append("image", imageBlob, "image.png");
		formData.append("mask", maskBlob);
		formData.append("prompt", optimizedPrompt);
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
	} catch (error) {
		console.error("Error creando variation:", error);
		throw error;
	}
};

const getImageMask = async ({ token, imageBase64, prompt, maskArea }) => {
	try {
		if (maskArea) {
			const imageMask = await getMaskFromReplicate(imageBase64, maskArea);

			console.log("imageMask", maskArea, { image: imageMask });

			return imageMask;
		}

		const systemPrompt = `
		Analiza el prompt proporcionado por el usuario (${prompt}) y determina qué parte de la imagen el usuario quiere editar.
		Devuelve uno de los siguientes valores:
			["character","hairStyle","clothing","accessories","facialExpression","age","gender","gaze","landscape","scenario","weather","lightTone","imageFilter","proportions","artStyle","mask"]
		`;
		const { getPromptCompletionFromText } = sendToOpenAI(
			token,
			"gpt-4o-mini",
			100,
		);

		const maskAreaFromPrompt = await getPromptCompletionFromText(systemPrompt);

		console.log("maskAreaFromPrompt", maskAreaFromPrompt);

		const imageMask = await getMaskFromReplicate(
			imageBase64,
			maskAreaFromPrompt,
		);

		console.log("imageMask", { maskAreaFromPrompt, image: imageMask });

		return imageMask;
	} catch (error) {
		console.error("Error obteniendo area de máscara:", error);
		throw error;
	}
};

const removeBackgroundBase64 = async (base64Image) => {
	const formData = new FormData();
	const imageBlob = new Blob([Buffer.from(base64Image, "base64")], {
		type: "image/png",
	});
	formData.append("file", imageBlob, "image.png");

	const response = await axios.post(REMBG_API, formData, {
		responseType: "arraybuffer",
	});

	return Buffer.from(response.data, "binary").toString("base64");
};

async function storeVideo({
	videoUrl,
	agentId,
	chatId,
	userId,
	prompt,
	model,
}) {
	try {
		if (!videoUrl) throw new Error("Se requiere la URL del video");

		const response = await axios.get(videoUrl, { responseType: "stream" });

		const videoId = `vid_${uuidv4()}`;

		const key = `videos/${agentId}/${chatId}/${videoId}.mp4`;

		await s3
			.upload({
				Bucket: "factura-gpt",
				Key: key,
				Body: response.data,
				ContentType: "video/mp4",
			})
			.promise();

		const s3Url = `${s3.endpoint.href}${"factura-gpt"}/${key}`;

		const dbName = `${IMAGE_DB_PREFIX}${userId}_videos`;
		const db = await connectDB(dbName);

		const doc = {
			_id: videoId,
			type: "video",
			agentId,
			chatId,
			model,
			prompt,
			url: s3Url,
			createdAt: new Date().toISOString(),
		};

		await db.insert(doc);

		console.log("✅ Video almacenado correctamente:", s3Url);

		return {
			success: true,
			videoId,
			url: s3Url,
		};
	} catch (err) {
		console.error("❌ Error en storeVideo:", err);
		return { success: false, error: err.message };
	}
}

// async function storeImage(userId, imageData, metadata = {}) {
// 	try {
// 		const dbName = `${IMAGE_DB_PREFIX}${userId}_images`;
// 		const db = await connectDB(dbName);

// 		const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// 		const doc = {
// 			_id: imageId,
// 			type: IMAGE_DOC_TYPE,
// 			data: imageData,
// 			metadata: {
// 				...metadata,
// 				createdAt: new Date().toISOString(),
// 				size: Buffer.byteLength(imageData, "utf8"),
// 				format: imageData.split(";")[0].split("/")[1] || "png",
// 			},
// 		};

// 		const response = await db.insert(doc);
// 		return {
// 			success: true,
// 			imageId: response.id,
// 			rev: response.rev,
// 			metadata: doc.metadata,
// 		};
// 	} catch (error) {
// 		console.error("Error al almacenar la imagen:", error);
// 		throw error;
// 	}
// }

async function storeImage(userId, imageData, metadata = {}) {
	try {
		const base64Data = imageData.replace(/^data:image\/\w+;base64,/, "");
		const buffer = Buffer.from(base64Data, "base64");

		const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

		const key = `images/${userId}/${imageId}.png`;
		await s3
			.upload({
				Bucket: "factura-gpt",
				Key: key,
				Body: buffer,
				ContentType: "image/png",
				ACL: "public-read",
			})
			.promise();

		const s3Url = `${s3.endpoint.href}factura-gpt/${key}`;

		const dbName = `${IMAGE_DB_PREFIX}${userId}_images`;
		const db = await connectDB(dbName);

		const doc = {
			_id: imageId,
			type: IMAGE_DOC_TYPE,
			url: s3Url,
			metadata: {
				...metadata,
				createdAt: new Date().toISOString(),
				size: buffer.length,
				format: "png",
			},
		};

		const response = await db.insert(doc);

		return {
			success: true,
			imageId: response.id,
			rev: response.rev,
			url: s3Url,
			metadata: doc.metadata,
		};
	} catch (error) {
		console.error("❌ Error al almacenar la imagen en S3:", error);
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
			return null;
		}
		throw error;
	}
}

async function updateImageMetadata(userId, imageId, updates) {
	try {
		const dbName = `${IMAGE_DB_PREFIX}${userId}_images`;
		const db = await connectDB(dbName);

		const doc = await db.get(imageId);

		const updatedDoc = {
			...doc,
			metadata: {
				...doc.metadata,
				...updates,
				updatedAt: new Date().toISOString(),
			},
			_rev: doc._rev,
		};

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

const getImageState = async (userId, agentId, chatId, selectedWorkspace) => {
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

const setLastImageId = async (userId, agentId, chatId, imageId) => {
	try {
		const dbName = `${IMAGE_STATE_DB_PREFIX}${userId}`;
		const db = await connectDB(dbName);

		console.log("conectando con base de datos:", dbName);

		let doc;
		try {
			console.log("obteniendo documento existente");
			doc = await db.get(IMAGE_STATE_DOC_ID);
		} catch (err) {
			console.log("documento no encontrado", err);
			if (err.statusCode === 404) {
				console.log("creando nuevo documento");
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

		if (!doc[agentId]) doc[agentId] = {};
		doc[agentId][chatId] = imageId;

		const response = await db.insert(doc);
		console.log("documento guardado", response);
		return true;
	} catch (error) {
		console.error("Error al actualizar el estado de imágenes:", error);
		throw error;
	}
};

const utilSendMessages = (
	res,
	token,
	userId,
	agentId,
	chatId,
	selectedWorkspace,
	prompt,
) => {
	const sendText = (text) => {
		return sendTextData({
			res,
			data: text,
			type: "text",
			conf: {
				userId,
				agentId,
				chatId,
				selectedWorkspace,
			},
		});
	};

	const sendNewImage = async (imageData, model) => {
		const sysPrompt = typeof prompt === "object" ? prompt.prompt : prompt;

		if (typeof imageData === "object" && imageData.success === false) {
			return sendTextData({
				res,
				data: imageData.text,
				type: "text",
				conf: {
					userId,
					agentId,
					chatId,
					selectedWorkspace,
				},
			});
		}

		if (!imageData.startsWith("data:image")) {
			imageData = await fetchImageAsBase64(imageData);
		}

		const { imageId: newImageId, url } = await storeImage(userId, imageData, {
			sysPrompt,
			type: "generated",
			agentId,
			chatId,
			selectedWorkspace,
		});

		await setLastImageId(userId, agentId, chatId, newImageId);

		return sendTextData({
			res,
			data: {
				type: "image",
				data: {
					imageUrl: url,
					imageId: newImageId,
					action: "image",
					prompt: sysPrompt,
					model: model,
				},
			},
			type: "image",
			conf: {
				userId,
				agentId,
				chatId,
				imageId: newImageId,
				selectedWorkspace,
			},
			imageId: newImageId,
		});
	};

	const sendVideo = async (videoUrl, model) => {
		const newImageId = `vid_${uuidv4()}`;
		const sysPrompt = typeof prompt === "object" ? prompt.prompt : prompt;
		const { success, videoId, url } = await storeVideo({
			videoUrl,
			agentId,
			chatId,
			userId,
			prompt: sysPrompt,
			model: model,
		});

		return sendTextData({
			res,
			data: {
				type: "video",
				data: {
					videoUrl: success ? url : videoUrl,
					imageId: success ? videoId : newImageId,
					action: "video",
					prompt: prompt,
					model: model,
				},
			},
			type: "image",
			conf: {
				userId,
				agentId,
				chatId,
				selectedWorkspace,
				imageId: newImageId,
			},
			imageId: newImageId,
		});
	};

	return {
		sendText,
		sendNewImage,
		sendVideo,
	};
};

const getMaskFromReplicate = async (imageUrl, prompt) => {
	console.log("Getting mask from Replicate with prompt:", prompt, {
		img: imageUrl,
	});

	if (!imageUrl.startsWith("data:image")) {
		imageUrl = `data:image/png;base64,${imageUrl}`;
	}

	const replicate_token = process.env.REPLICATE_API_KEY || REPLICATE_TOKEN;
	const replicate = new Replicate({
		auth: replicate_token,
	});
	try {
		const output = await replicate.run(
			"schananas/grounded_sam:ee871c19efb1941f55f66a3d7d960428c8a5afcb77449547fe8e5a3ab9ebc21c",
			{
				input: {
					image: imageUrl,
					mask_prompt: prompt,
				},
			},
		);

		console.log("Mask output from Replicate:", output);
		console.log("Mask output from Replicate:", output[0].url());

		for (const [index, item] of Object.entries(output)) {
			console.log(`Output item ${index}:`, item.url());
		}

		const imageMaskBase64 = await convertMaskToPNGBase64(output[2].url());

		return imageMaskBase64;
	} catch (error) {
		console.error("Error obteniendo máscara con Replicate:", error);
		throw error;
	}
};

async function convertMaskToPNGBase64(inputUrl) {
	// Descargar imagen
	const response = await axios.get(inputUrl, { responseType: "arraybuffer" });
	const inputBuffer = Buffer.from(response.data, "binary");

	// Procesar con Sharp
	const outputBuffer = await sharp(inputBuffer)
		.ensureAlpha() // Asegura canal alpha
		.raw()
		.toBuffer({ resolveWithObject: true })
		.then(({ data, info }) => {
			const { width, height, channels } = info;
			const rgba = Buffer.alloc(width * height * 4);

			for (let i = 0; i < width * height; i++) {
				const lum = data[i]; // gris del JPG
				rgba[i * 4 + 0] = 0; // R
				rgba[i * 4 + 1] = 0; // G
				rgba[i * 4 + 2] = 0; // B
				rgba[i * 4 + 3] = 255 - lum; // Alpha: blanco → 0, negro → 255
			}

			return sharp(rgba, { raw: { width, height, channels: 4 } })
				.png()
				.toBuffer();
		});

	return outputBuffer.toString("base64");
}

const getImageFromGPTImage1 = async (token, prompt) => {
	const replicate_token = process.env.REPLICATE_API_KEY || REPLICATE_TOKEN;
	const replicate = new Replicate({
		auth: replicate_token,
	});
	try {
		const output = await replicate.run("openai/gpt-image-1", {
			input: {
				prompt: prompt,
				openai_api_key: token,
			},
		});

		return output[0].url;
	} catch (error) {
		console.error("Error obteniendo imagen de Replicate:", error);
		throw error;
	}
};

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
				},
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

const getImageFromGoogleImagen4Fast = async (prompt) => {
	const replicate_token = process.env.REPLICATE_API_KEY;

	if (!replicate_token) {
		throw new Error("REPLICATE_API_KEY is not set in environment variables");
	}

	const replicate = new Replicate({
		auth: replicate_token,
	});

	const input = {
		prompt: prompt,
		aspect_ratio: "1:1", //permitodo valores: "1:1", "4:3"
	};

	try {
		const output = await replicate.run("google/imagen-4-fast", {
			input: input,
		});

		console.log("Image generate from google Done!!!", output, output.url());

		return output.url().href;
	} catch (error) {
		console.error("Error obteniendo imagen de Replicate:", error);
		throw error;
	}
};

const getImageFromPrunaaiWanImage = async (prompt) => {
	const replicate_token = process.env.REPLICATE_API_KEY;

	if (!replicate_token) {
		throw new Error("REPLICATE_API_KEY is not set in environment variables");
	}

	const replicate = new Replicate({
		auth: replicate_token,
	});

	const input = {
		//seed: 246764,
		prompt: prompt,
		aspect_ratio: "1:1",
	};

	const output = await replicate.run("prunaai/wan-2.2-image", { input });

	console.log(output.url()); //=> "https://replicate.delivery/.../output.jpeg"
	return output.url().href;
};

const generateVideoWithBytedanceSeedance1Lite = async (prompt, image) => {
	const replicate_token = process.env.REPLICATE_API_KEY;

	if (!replicate_token) {
		throw new Error("REPLICATE_API_KEY is not set in environment variables");
	}

	const replicate = new Replicate({
		auth: replicate_token,
	});

	console.log({ image: image });

	const input = {
		prompt: prompt,
		image: image,
		duration: 5, // Duración en segundos
		resolution: "480p", // Opciones: "480p", "720p", "1080p"
		aspect_ratio: "1:1", // Opciones: "1:1", "16:9", "9:16"
	};

	try {
		const output = await replicate.run("bytedance/seedance-1-lite", {
			input: input,
		});

		console.log("Video generate Done!!!", output, output.url());

		return output.url().href;
	} catch (error) {
		console.error("Error obteniendo video de Replicate:", error);
		throw error;
	}
};

const editImageWithGoogleNanoBanana = async (image, prompt) => {
	const replicate_token = process.env.REPLICATE_API_KEY;

	if (!replicate_token) {
		throw new Error("REPLICATE_API_KEY is not set in environment variables");
	}

	const replicate = new Replicate({
		auth: replicate_token,
	});

	const input = {
		prompt: prompt,
		image_input: image,
	};

	try {
		const output = await replicate.run("google/nano-banana", {
			input: input,
		});

		console.log("Done!!!", output, output.url());

		return output.url().href;
	} catch (error) {
		console.error("Error:", error);
		throw error;
	}
};

module.exports = {
	meetImage,
};
