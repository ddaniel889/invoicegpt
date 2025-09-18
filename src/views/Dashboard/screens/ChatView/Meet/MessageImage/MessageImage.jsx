import { useState, useEffect, useRef } from "react";
import styles from "./MessageImage.module.css";
import { ReactComponent as Sparck } from "./assets/sparck.svg";
import { ReactComponent as SaveIcon } from "./assets/saveIcon.svg";
import { ReactComponent as OpenIcon } from "./assets/openIcon.svg";
import { ReactComponent as DownloadIcon } from "./assets/downloadIcon.svg";
import { ReactComponent as Edit } from "./assets/editor.svg";
import { ReactComponent as ArrowUp } from "./assets/arrowUp.svg";
import { ReactComponent as ArrowDown } from "./assets/arrowDown.svg";
import MessageImageImprove from "./MessageImageImprove.jsx";
import ViewImage from "./ViewImage.jsx";
import { downloadImage, formatSimpleDate } from "./util.js";
import useImageChat from "./hooks/useImageChat.js";
import MessageVideo from "./MessageVideo.jsx";
import MessageImageAIEstudio from "./MessageImageAIEstudio.jsx";
import useTableMedia from "./hooks/useTableMedia.js";
import { useParams } from "react-router-dom";

const MessageImage = ({ message, insertMessage }) => {
	console.log("MessageImage render", message);
	const [imageId, setImageId] = useState();
	const [model, setModel] = useState("dall-e-2");
	const [prompt, setPrompt] = useState("");
	const { sendMessage, isLoading } = useImageChat(insertMessage, imageId);
	const { chatId } = useParams();
	const { insertMediaRow } = useTableMedia({ id: chatId ?? "table-images" });

	const [isOpenImageView, setIsOpenImageView] = useState(false);
	const [messageType, setMessageType] = useState("");
	const [isPanelOpen, setIsPanelOpen] = useState(false);
	const [imageContext, setImageContext] = useState([]);
	const imgRef = useRef(null);
	const [version, setVersion] = useState("");
	const [url, setUrl] = useState(null);
	const [size, setSize] = useState("");
	const [imageFileName, setImageFileName] = useState("");
	const [isImageLoading, setIsImageLoading] = useState(false);
	const [isImageError, setIsImageError] = useState(false);

	useEffect(() => {
		try {
			if (message?.text) {

				let type = "image-ai-studio";
				let data = {};

				// Robust parsing: handle concatenated JSON strings like '}{'
				const parseMessageText = (txt) => {
					if (typeof txt !== "string") return null;
					try {
						return JSON.parse(txt);
					} catch (_) {
						try {
							// Separate occurrences of '}{' which indicate back-to-back JSON objects
							const parts = txt.replace(/}\s*\{/g, '}|{').split('|');
							let lastValid = null;
							for (const p of parts) {
								try {
									lastValid = JSON.parse(p);
								} catch (e) {
									// ignore piece
								}
							}
							return lastValid;
						} catch (e2) {
							return null;
						}
					}
				};

				if(typeof message.text === "string") {
					const parsed = parseMessageText(message.text);
					if (parsed && typeof parsed === "object") {
						type = parsed.type;
						data = parsed.data;
					}
				} else if (typeof message.text === "object") {
					type = message.text.type;
					data = message.text.data;
				}

				setMessageType(type);




				if (type === "image") {
					const { imageUrl, imageId, model, prompt } = data;

					setModel(model || "dall-e-2");
					setPrompt(prompt || "");
					setImageId(imageId || null);

					if (imageUrl.startsWith("http")) {
						setUrl(imageUrl);
					} else {
						//setUrl(`data:image/png;base64,${imageUrl}`);
						setUrl(imageUrl);
					}

					setIsImageLoading(true);
					setIsImageError(false);

					
					setImageId(imageId);

					console.log("data", data);

					const newRow = {
						imageId,
						prompt,
						model,
						fecha: new Date().toISOString(),
						costo: data.cost || "0",
					};

					console.log("newRow", newRow);

					// Envolvemos la lógica asíncrona en una función autoejecutable
					(async () => {
						await insertMediaRow({
							imageId,
							prompt,
							model,
							fecha: new Date().toISOString(),
							costo: data.cost || "0",
						});
						console.log("Fila insertada para la imagen:", imageId);
					})();
				} else if (type === "image-improve") {
					const { imageId, model, prompt } = message.text;

					setModel(model || "dall-e-2");
					setPrompt(prompt || "");
					const { context } = data;
					setImageContext(context);

					setImageId(imageId);
				} else if (type === "video") {
					const { videoUrl } = data;

					if (videoUrl.startsWith("http")) {
						setUrl(videoUrl);
					} else {
						setUrl(videoUrl);
					}

					setImageId(null);
				}
			}
		} catch (error) {
			console.error("Error parsing message text:", error);
		} finally {
		}
	}, [message]);

	const handleImproveClick = () => {
		sendMessage(
			{ action: "improve-image", prompt: prompt, model: model },
			null,
		);
	};

	const handleDownload = () => {
		downloadImage(url, imageFileName);
	};

	const handleSave = () => {
		sendMessage(
			`[image-save] - guarda esta imagen con el nombre:${imageFileName}`,
			null,
		);
	};

	return messageType === "image" ? (
		<div className={styles.imageWrapper}>
			<div className={styles.imageFrame}>
				<div className={styles.topBar}>
					<div className={styles.dateVersion}>
						<span className={styles.date}>
							{formatSimpleDate(message.timestamp)}
						</span>
					</div>
					<div className={styles.topBarRight}>
						<span className={styles.version}>{version}</span>
						<button
							onClick={() => setIsOpenImageView(true)}
							type="button"
							className={styles.openButton}
						>
							<OpenIcon className={styles.openIcon} />
						</button>

						<button
							type="button"
							className={styles.saveButton}
							onClick={handleSave}
						>
							<SaveIcon className={styles.saveIcon} />
							Guardar
						</button>
					</div>
				</div>

				<div className={styles.imageContainer}>
					{url ? (
						<>
							{!isImageError && (
								<img
									ref={imgRef}
									src={url}
									alt="Imagen generada"
									className={styles.mainImage}
									onLoad={(e) => {
										setSize(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
										setIsImageLoading(false);
									}}
									onError={() => {
										setIsImageLoading(false);
										setIsImageError(true);
									}}
								/>
							)}
							{isImageLoading && (
								<div style={{ width: "100%", aspectRatio: "1 / 1", background: "#f3f4f6", borderRadius: 8 }} />
							)}
							{isImageError && (
								<div style={{ width: "100%", aspectRatio: "1 / 1", background: "#fef2f2", border: "1px dashed #ef4444", borderRadius: 8 }} />
							)}

							{!isImageLoading && !isImageError && (
								<div className={styles.imageOverlayButtons}>
									<button
										type="button"
										className={styles.downloadButton}
										onClick={handleDownload}
									>
										<DownloadIcon className={styles.downloadIcon} />
									</button>
								</div>
							)}
						</>
					) : (
						<div style={{ width: "100%", aspectRatio: "1 / 1", background: "#f3f4f6", borderRadius: 8 }} />
					)}
				</div>

				<div className={styles.bottomSection}>
					<div className={styles.fileInfo}>
						<div className={styles.fileInfoName}>
							<span className={styles.fileName}>
								{imageFileName.length === 0 ? "Imagen generada" : imageFileName}
								.{"png"}
							</span>
							<Edit />
						</div>
						<span className={styles.fileSize}>{size}</span>
					</div>
					<div className={styles.nameInput}>
						<input
							type="text"
							placeholder="Añade un nombre.png"
							value={imageFileName}
							onChange={(e) => setImageFileName(e.target.value)}
							className={styles.nameInputField}
						/>
					</div>
					<div className={styles.improveBar}>
						<div className={styles.improveDiv} />
						<button
							type="button"
							className={styles.improveButton}
							onClick={handleImproveClick}
							disabled={isLoading}
						>
							<Sparck />
							Mejorar imagen
							{!isPanelOpen ? <ArrowDown /> : <ArrowUp />}
						</button>
						<div className={styles.improveDiv} />
					</div>
				</div>
			</div>
			<ViewImage
				url={url}
				isOpen={isOpenImageView}
				onClose={() => setIsOpenImageView(false)}
				sendMessage={sendMessage}
				originPrompt={prompt}
				currentModel={model}
			/>
		</div>
	) : messageType === "image-improve" ? (
		<MessageImageImprove
			imageContext={imageContext}
			sendMessage={sendMessage}
			imageId={imageId}
			prompt={prompt}
			model={model}
			isPanelOpen={isPanelOpen}
			isLoading={isLoading}
		/>
	) : messageType === "video" ? (
		<MessageVideo videoUrl={url} />
	) : messageType === "image-ai-studio" ? (
		<MessageImageAIEstudio
			sendMessage={async (data) => {
				// This will be handled by your chat context
				// Example:
				// await sendMessage({
				//   type: 'image-generation',
				//   data: data
				// });
			}}
		/>
	) : (
		<div style={{ color: "green", fontSize: "14px" }}>
			Estamos procesando tu solicitud...
		</div>
	);
};

export default MessageImage;
