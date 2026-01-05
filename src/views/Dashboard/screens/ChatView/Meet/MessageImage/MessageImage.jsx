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

	if(!message.text){
		return
	}

	useEffect(() => {
		try {
			if (message?.text) {
				let type = "";
				let data = {};

				const parseMessageText = (txt) => {
					if (typeof txt !== "string") return null;
					try {
						return JSON.parse(txt);
					} catch (_) {
						try {
							const parts = txt.replace(/}\s*\{/g, "}|{").split("|");
							let lastValid = null;
							for (const p of parts) {
								try {
									lastValid = JSON.parse(p);
								} catch (e) {}
							}
							return lastValid;
						} catch (e2) {
							return null;
						}
					}
				};

				if (typeof message.text === "string") {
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
						setUrl(imageUrl);
					}

					setIsImageLoading(true);
					setIsImageError(false);

					setImageId(imageId);

					const newRow = {
						imageId,
						prompt,
						model,
						fecha: new Date().toISOString(),
						costo: data.cost || "0",
					};

					(async () => {
						await insertMediaRow({
							imageId,
							prompt,
							model,
							fecha: new Date().toISOString(),
							costo: data.cost || "0",
						});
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
				} else if (type === "image-ai-studio") {
					setType("image-ai-studio");

					setImageId("image-ai-studio");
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

	const handleReload = () => {
		
			setIsImageLoading(true);
			setIsImageError(false);
			setUrl(url);
			
	}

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
										setSize(
											`${e.target.naturalWidth}x${e.target.naturalHeight}`,
										);
										setIsImageLoading(false);
									}}
									onError={() => {
										setIsImageLoading(false);
										setIsImageError(true);
									}}
								/>
							)}
							{isImageLoading && (
								<div
									style={{
										width: "100%",
										aspectRatio: "1 / 1",
										background: "#f3f4f6",
										borderRadius: 8,
									}}
								/>
							)}
							{isImageError && (
								<div
									style={{
										width: "100%",
										aspectRatio: "1 / 1",
										background: "#fef2f2",
										border: "1px dashed #ef4444",
										borderRadius: 8,
									}}
								>
									<div className={styles.connectionError}>
										<span>
											Error al cargar la imagen: <a href={url}>{url}</a>
										</span>
										<button onClick={handleReload} type="button" className={styles.buttonReload}>
											Reintentar
										</button>
									</div>
								</div>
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
						<div
							style={{
								width: "100%",
								aspectRatio: "1 / 1",
								background: "#f3f4f6",
								borderRadius: 8,
							}}
						/>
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
			/>
		</div>
	) : messageType === "image-improve" ? (
		<MessageImageImprove
			imageData={{
				imageContext,
				imageId,
				prompt,
				model,
			}}
			sendMessage={sendMessage}
		/>
	) : messageType === "video" ? (
		<MessageVideo videoUrl={url} message={message} chatId={chatId} />
	) : messageType === "image-ai-studio" ? (
		<MessageImageAIEstudio
			insertMessage={insertMessage}
			chatId={chatId}
			message={message}
			onClose={() => {
				// Opcional: función para cerrar el componente si es necesario
			}}
		/>
	) : messageType === "media" ? (
		<div className={styles.mediaContainer}>
			<div className={styles.mediaContent}>
				<div className={styles.mediaIcon}>📄</div>
				<div className={styles.mediaText}>
					<h4>Error de generación</h4>
					<p>
						No se pudo procesar este mensaje correctamente, consulte el mensage de error aquí
					</p>
					{message?.text && (
						<details className={styles.mediaDetails}>
							<summary>Ver mensaje</summary>
							<pre>
								{typeof message.text === "string"
									? message.text
									: JSON.stringify(message.text, null, 2)}
							</pre>
						</details>
					)}
				</div>
			</div>
		</div>
	) : (
		<div className={styles.errorContainer}>
			<div className={styles.errorContent}>
				<div className={styles.errorIcon}>⚠️</div>
				<div className={styles.errorText}>
					<h4>No se pudo procesar el mensaje</h4>
					<p>
						No se reconoce el tipo de mensaje. Esto puede deberse a un problema
						técnico o formato no compatible.
					</p>
				</div>
				<div className={styles.errorActions}>
					<button
						className={styles.muteButton}
						onClick={() => {
							// Muta el componente a tipo "media" para mostrar contenido genérico
							setMessageType("media");
						}}
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M12 2L13.09 8.26L19 7L14.89 12.59L21 15L13.09 15.74L12 22L10.91 15.74L3 15L9.11 12.59L5 7L10.91 8.26L12 2Z"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
						Ver error
					</button>
					<button
						className={styles.supportButton}
						onClick={() => {
							// Muestra información de debug
							console.log("Debug info:", { message, messageType });
							alert(
								"Información de debug enviada a consola. Revisa las herramientas de desarrollo.",
							);
						}}
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
						Debug Info
					</button>
				</div>
				<div className={styles.errorDetails}>
					<small>
						Revisa las herramientas de desarrollo para más detalles técnicos.
					</small>
				</div>
			</div>
		</div>
	);
};

export default MessageImage;
