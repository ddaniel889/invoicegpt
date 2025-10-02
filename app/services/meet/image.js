const Replicate = require("replicate");
const axios = require("axios");
const { sendTextData } = require("../processChat.js");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
require("dotenv").config();

const REMBG_API = "http://localhost:7000/api/remove";

const { connectDB } = require("../../controllers/utils.js");

const AWS = require("aws-sdk");
const { deprecate } = require("util");

const s3 = new AWS.S3({
	accessKeyId: process.env.AWS_ACCESS_KEY_ID,
	secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
	endpoint: process.env.AWS_S3_ENDPOINT || "https://s3.fr-par.scw.cloud",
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

		console.log("image", { prompt });

		if (!userId) {
			throw new Error("Se requiere un userId para operaciones con imágenes");
		}

		const {
			sendText,
			sendNewImage: sendImage,
			sendVideo,
		} = sendMessageService(
			res,
			token,
			userId,
			agentId,
			chatId,
			selectedWorkspace,
			prompt,
		);

		let action;
		let systemPrompt;

		if (typeof prompt == "object") {
			action = prompt.action;
			systemPrompt = prompt.prompt;
		} else {
			action = type;
			systemPrompt = prompt;
		}

		const targetImageId =
			type === "image" ||
			type === "image-generate" ||
			type === "regenerate-image" ||
			type === "media" ||
			action === "regenerate-image"
				? providedImageId
				: await getImageState(userId, agentId, chatId, selectedWorkspace);

		if (
			!targetImageId &&
			type !== "image" &&
			type !== "image-generate" &&
			type !== "media" &&
			action !== "regenerate-image"
		) {
			// TODO: Modificar por image-generate en vez de image
			throw new Error(
				"No se encontró una imagen de referencia. Por favor, genera una imagen primero.",
			);
		}

		if (targetImageId) {
			const imageDoc =
				targetImageId === "image-ai-studio"
					? null
					: await getImage(userId, targetImageId, selectedWorkspace);

			if (targetImageId === "image-ai-studio") {
				action = "regenerate-image";
			}

			// Solo procesar si tenemos una imagen válida o si es image-ai-studio
			if (imageDoc || targetImageId === "image-ai-studio") {
				switch (action) {
					case "analyze-image":
						{
							if (!imageDoc) {
								throw new Error("Se requiere una imagen para analizar");
							}
							const analysis = await analyzeImage({
								token,
								image: imageDoc.data,
								prompt,
							});
							sendText(analysis);
						}

						break;

					case "improve-image": {
						if (!imageDoc) {
							throw new Error("Se requiere una imagen para mejorar");
						}
						const originPrompt = prompt.prompt;
						const originModel = prompt.model;

						const improve = await getImageImproveContext({
							token,
							image: imageDoc.url,
						});

						return await sendTextData({
							res,
							data: {
								type: "image-improve",
								data: improve,
								imageId: targetImageId,
								prompt: originPrompt,
								model: originModel,
								image: imageDoc.url,
							},
							type: "image",
							imageId: targetImageId,
						});
					}

					case "image-variation":
						{
							if (!imageDoc) {
								throw new Error(
									"Se requiere una imagen para generar variaciones",
								);
							}
							const imageData = await getImageVariation({
								token,
								image: imageDoc.data,
							});

							await sendImage(imageData);
						}
						break;

					case "edit-image":
						{
							if (!imageDoc) {
								throw new Error("Se requiere una imagen para editar");
							}

							const data = {
								model: prompt.model,
								prompt: prompt.prompt,
								imageUrl: imageDoc.url,
							};

							const imageData = await getImageFromActionEdit(data);

							if(imageData){
								console.log({imageData})
								return await sendImage(imageData, data.model)
							}else{
								return await sendText("Error al editar imagen")
							}
							

							// switch (model) {
							// 	case "dall-e-2": {
							// 		const imageData = await editImage({
							// 			token,
							// 			image: imageDoc.data,
							// 			mask: imageDoc.mask,
							// 			systemPrompt,
							// 			prompt,
							// 		});
							// 		await sendImage(imageData);

							// 		break;
							// 	}

							// 	case "google/nano-banana": {
							// 		const imageData = await editImageWithGoogleNanoBanana(
							// 			[imageDoc.url],
							// 			sysPrompt,
							// 		);
							// 		await sendImage(imageData);

							// 		break;
							// 	}

							// 	case "bria/generate-background": {
							// 		const imageData = await editImageFromBriaGenerateBackground(
							// 			sysPrompt,
							// 			imageDoc.url,
							// 		);
							// 		await sendImage(imageData, "bria/generate-background");

							// 		break;
							// 	}

							// 	case "media": {
							// 		return await sendTextData({
							// 			res,
							// 			data: {
							// 				type: "image-ai-studio",
							// 				url: imageDoc.url,
							// 				prompt: sysPrompt,
							// 				model: model,
							// 				imageId: imageDoc.imageId,
							// 			},
							// 			type: "image",
							// 		});
							// 	}
							// }
						}


					case "image-save":
						{
							if (!imageDoc) {
								throw new Error("Se requiere una imagen para guardar");
							}
							const imageUrl = await saveToS3(
								s3,
								conf,
								imageDoc.data.replace(/^data:image\/\w+;base64,/, ""),
							);
							await sendText(`Imagen guardada exitosamente: ${imageUrl}`);
						}

						break;

					case "regenerate-image": {
						const { model, prompt: sysPrompt, files } = prompt;

						switch (model) {
							case "dall-e-2": {
								const imageData = await getImageFromGPTImage1(token, sysPrompt);
								await sendImage(imageData, model);
								break;
							}
							case "google/imagen-4-fast": {
								const imageData =
									await getImageFromGoogleImagen4Fast(sysPrompt);
								await sendImage(imageData, model);
								break;
							}
							case "prunaai/wan-2.2-image": {
								const imageData = await getImageFromPrunaaiWanImage(sysPrompt);
								await sendImage(imageData, model);
								break;
							}
							case "gpt-image-1": {
								const imageData = await getImageFromGPTImage1(token, sysPrompt);
								await sendImage(imageData, model);
								break;
							}
							case "bytedance/seedance-1-lite": {
								const image = files && files.length > 0 ? files[0] : null;
								if (!image) {
									throw new Error(
										"Se requiere una imagen para generar video con Seedance",
									);
								}
								const videoUrl = await generateVideoWithBytedanceSeedance1Lite(
									sysPrompt,
									image,
								);
								await sendVideo(videoUrl, "bytedance/seedance-1-lite");
								break;
							}
							case "google/nano-banana": {
								if (!files || files.length === 0) {
									throw new Error(
										"Se requiere al menos una imagen para editar con Nano Banana",
									);
								}
								const imageData = await editImageWithGoogleNanoBanana(
									files,
									sysPrompt,
								);
								await sendImage(imageData, model);
								break;
							}

							case "zsyoaoa/invsr": {
								const imageData = await getImageFromZsyoaoaInvsr(files[0]);
								await sendImage(imageData, model);
								break;
							}

							case "tencentarc/gfpgan": {
								const imageData = await getImageFromTencentArcGFPgan(files[0]);
								await sendImage(imageData, model);
								break;
							}

							case "youngbloodcyb/bnb-icon": {
								let imageData = await getImageFromYoungbloodcybBnbIcon(
									sysPrompt,
									!files || files.length === 0 ? null : files[0],
								);
								const response = await axios.get(imageData, {
									responseType: "arraybuffer",
								});
								const { data: imageBuffer, info } = await sharp(
									response.data,
								).toBuffer({ resolveWithObject: true });
								const imageDataPng = `data:image/png;base64,${imageBuffer.toString("base64")}`;
								imageData = imageDataPng;

								await sendImage(imageData, model);
								break;
							}

							case "miike-ai/flux-ico": {
								let imageData = await getImageFromMiikeAiFluxIco(
									sysPrompt,
									!files || files.length === 0 ? null : files[0],
								);
								const response = await axios.get(imageData, {
									responseType: "arraybuffer",
								});
								const { data: imageBuffer, info } = await sharp(
									response.data,
								).toBuffer({ resolveWithObject: true });
								const imageDataPng = `data:image/png;base64,${imageBuffer.toString("base64")}`;
								imageData = imageDataPng;

								await sendImage(imageData, model);
								break;
							}
							case "bytedance/seedance-1-pro": {
								const image = files && files.length > 0 ? files[0] : null;
								const videoUrl = await generateVideoWithBytedanceSeedance1Pro(
									sysPrompt,
									image,
								);
								await sendVideo(videoUrl, "bytedance/seedance-1-pro");
								break;
							}

							case "bria/generate-background": {
								const image = files && files.length > 0 ? files[0] : null;

								if (!image) {
									throw new Error("Image is required");
								}

								const imageData = await editImageFromBriaGenerateBackground(
									sysPrompt,
									image,
								);
								await sendImage(imageData, model);
								break;
							}
						}
						break;
					}
				}
			}
		} else {
			switch (type) {
				case "image": {
					return await generateNewImage({
						token,
						prompt,
						sendNewImage: sendImage,
					});
				}

				case "media": {
					return await sendTextData({
						res,
						data: {
							type: "image-ai-studio",
						},
						type: "image",
					});
				}

				default:
					throw new Error(`Tipo de operación no soportada: ${type}`);
			}
		}
	} catch (error) {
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

		let imageUrl;

		if (image.startsWith("http")) {
			imageUrl = image;
		} else {
			imageUrl = await fetchImageAsBase64(image);
		}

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
									url: imageUrl,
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
			parsedResponse = {
				context: [],
			};
		}
		if (!parsedResponse.context || !Array.isArray(parsedResponse.context)) {
			parsedResponse.context = [];
		}

		return {
			context: parsedResponse.context,
			detectedElements: parsedResponse.detectedElements,
		};
	} catch (error) {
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
		throw new Error("Could not fetch image");
	}
};

const normalizeImageToBase64 = async (image) => {
	if (image.startsWith("http")) {
		image = await fetchImageAsBase64(image);
	}

	return image.replace(/^data:image\/\w+;base64,/, "");
};

const getImageFromActionEdit = async (data) => {
	console.log("getImageFromActionEdit", data);
	if (typeof data === "string") {
	} else {
		const { model, prompt, imageUrl } = data;

		switch (model) {
			case "google/nano-banana": {
				return await editImageWithGoogleNanoBanana(
					[imageUrl],
					prompt,
				);
			}

			case "bria/generate-background": {
				return await editImageFromBriaGenerateBackground(
					prompt,
					imageUrl,
				);
			}

			default: {
				return false
			}
		}
	}
};

const editImage = async ({ token, image, mask, sysPrompt, prompt }) => {
	const { getPromptCompletionFromText } = sendToOpenAI(
		token,
		"gpt-4o-mini",
		500,
	);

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

		return response.data.data[0].url;
	} catch (error) {
		throw error;
	}
};

/**
 *
 * @deprecated
 * Esta funcion sera reemplasada por la api de edicion de google nano banana
 */
const getImageMask = async ({ token, imageBase64, prompt, maskArea }) => {
	try {
		if (maskArea) {
			const imageMask = await getMaskFromReplicate(imageBase64, maskArea);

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

		const imageMask = await getMaskFromReplicate(
			imageBase64,
			maskAreaFromPrompt,
		);

		return imageMask;
	} catch (error) {
		throw error;
	}
};

/**
 *
 * @deprecated Esta funcion será reemplazada por la api de replicate
 *
 */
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

		return {
			success: true,
			videoId,
			url: s3Url,
		};
	} catch (err) {
		return { success: false, error: err.message };
	}
}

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
		throw error;
	}
};

const setLastImageId = async (userId, agentId, chatId, imageId) => {
	try {
		const dbName = `${IMAGE_STATE_DB_PREFIX}${userId}`;
		const db = await connectDB(dbName);

		let doc;
		try {
			doc = await db.get(IMAGE_STATE_DOC_ID);
		} catch (err) {
			if (err.statusCode === 404) {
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
		return true;
	} catch (error) {
		throw error;
	}
};

const sendMessageService = (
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

	const sendImage = async (imageData, model) => {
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
		sendNewImage: sendImage,
		sendVideo,
	};
};

const callReplicateAPI = async (modelName, inputData, options = {}) => {
	const replicate_token = process.env.REPLICATE_API_KEY;

	if (!replicate_token) {
		throw new Error("REPLICATE_API_KEY is not set in environment variables");
	}

	const replicate = new Replicate({
		auth: replicate_token,
	});

	try {
		const output = await replicate.run(modelName, {
			input: inputData,
		});

		// Handle different output formats
		if (Array.isArray(output)) {
			return options.returnFirst
				? output[0].url().href
				: output.map((item) => item.url().href);
		} else if (output.url) {
			return output.url().href;
		} else {
			return output;
		}
	} catch (error) {
		throw error;
	}
};

const MODEL_CONFIGS = {
	"openai/gpt-image-1": {
		input: (prompt, token) => ({
			prompt: prompt,
			openai_api_key: token,
		}),
		outputHandler: (output) => output[0].url,
	},
	"google/imagen-4-fast": {
		input: (prompt) => ({
			prompt: prompt,
			aspect_ratio: "1:1",
		}),
		outputHandler: (output) => output.url().href,
	},
	"prunaai/wan-2.2-image": {
		input: (prompt) => ({
			prompt: prompt,
			aspect_ratio: "1:1",
		}),
		outputHandler: (output) => output.url().href,
	},

	"bytedance/seedance-1-lite": {
		input: (prompt, image) => ({
			prompt: prompt,
			image: image,
			duration: 5,
			resolution: "480p",
			aspect_ratio: "1:1",
		}),
		outputHandler: (output) => output.url().href,
	},
	"bytedance/seedance-1-pro": {
		input: (prompt, image) => ({
			prompt: prompt,
			...(image && { image: image }),
			duration: 5,
			resolution: "480p",
			aspect_ratio: "1:1",
		}),
		outputHandler: (output) => output.url().href,
	},

	"google/nano-banana": {
		input: (image, prompt) => ({
			prompt: prompt,
			image_input: image,
		}),
		outputHandler: (output) => output.url().href,
	},
	"bria/generate-background": {
		input: (prompt, image) => ({
			bg_prompt: prompt,
			image: image,
		}),
		outputHandler: (output) => output[0].url().href,
	},
	"zsyoaoa/invsr": {
		input: (image) => ({
			in_path: image,
		}),
		outputHandler: (output) => output.url().href,
	},
	"tencentarc/gfpgan": {
		input: (image) => ({
			img: image,
		}),
		outputHandler: (output) => output.url().href,
	},
	"youngbloodcyb/bnb-icon": {
		input: (prompt, image) => ({
			prompt: prompt,
			...(image && { image: image }),
		}),
		outputHandler: (output) => output[0].url().href,
	},
	"miike-ai/flux-ico": {
		input: (prompt, image) => ({
			prompt: prompt,
			lora_scale: 0.5,
			guidance_scale: 3.5,
			output_quality: 90,
			...(image && { image: image }),
		}),
		outputHandler: (output) => output[0].url().href,
	},

	"schananas/grounded_sam": {
		input: (imageUrl, prompt) => ({
			image: imageUrl,
			mask_prompt: prompt,
		}),
		outputHandler: (output) => output[2].url(),
	},
};

const getMaskFromReplicate = async (imageUrl, prompt) => {
	if (!imageUrl.startsWith("data:image")) {
		imageUrl = `data:image/png;base64,${imageUrl}`;
	}

	const maskUrl = await callReplicateAPI("schananas/grounded_sam", {
		image: imageUrl,
		mask_prompt: prompt,
	});

	const imageMaskBase64 = await convertMaskToPNGBase64(maskUrl);
	return imageMaskBase64;
};

const getImageFromGPTImage1 = async (token, prompt) => {
	return await callReplicateAPI("openai/gpt-image-1", {
		prompt: prompt,
		openai_api_key: token,
	});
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
		throw error;
	}
};

const getImageFromGoogleImagen4Fast = async (prompt) => {
	return await callReplicateAPI("google/imagen-4-fast", {
		prompt: prompt,
		aspect_ratio: "1:1",
	});
};

const getImageFromPrunaaiWanImage = async (prompt) => {
	return await callReplicateAPI("prunaai/wan-2.2-image", {
		prompt: prompt,
		aspect_ratio: "1:1",
	});
};

const generateVideoWithBytedanceSeedance1Lite = async (prompt, image) => {
	return await callReplicateAPI("bytedance/seedance-1-lite", {
		prompt: prompt,
		image: image,
		duration: 5,
		resolution: "480p",
		aspect_ratio: "1:1",
	});
};

const generateVideoWithBytedanceSeedance1Pro = async (prompt, image) => {
	return await callReplicateAPI("bytedance/seedance-1-pro", {
		prompt: prompt,
		...(image && { image: image }),
		duration: 5,
		resolution: "480p",
		aspect_ratio: "1:1",
	});
};

const editImageWithGoogleNanoBanana = async (image, prompt) => {
	return await callReplicateAPI("google/nano-banana", {
		prompt: prompt,
		image_input: image,
	});
};

const editImageFromBriaGenerateBackground = async (prompt, image) => {
	if (!image) {
		throw new Error("Image is required");
	}

	return await callReplicateAPI(
		"bria/generate-background",
		{
			bg_prompt: prompt,
			image: image,
		},
		{ returnFirst: true },
	);
};

const getImageFromZsyoaoaInvsr = async (image) => {
	return await callReplicateAPI("zsyoaoa/invsr", {
		in_path: image,
	});
};

const getImageFromTencentArcGFPgan = async (image) => {
	return await callReplicateAPI("tencentarc/gfpgan", {
		img: image,
	});
};

const getImageFromYoungbloodcybBnbIcon = async (prompt, image) => {
	return await callReplicateAPI(
		"youngbloodcyb/bnb-icon",
		{
			prompt: prompt,
			...(image && { image: image }),
		},
		{ returnFirst: true },
	);
};

const getImageFromMiikeAiFluxIco = async (prompt, image) => {
	return await callReplicateAPI(
		"miike-ai/flux-ico",
		{
			prompt: prompt,
			lora_scale: 0.5,
			guidance_scale: 3.5,
			output_quality: 90,
			...(image && { image: image }),
		},
		{ returnFirst: true },
	);
};

module.exports = {
	meetImage,
};
