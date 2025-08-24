import { useState, useEffect, useRef } from "react";
import styles from "./MessageImage.module.css";
import { ReactComponent as Sparck } from "./assets/sparck.svg";
import { ReactComponent as SaveIcon } from "./assets/saveIcon.svg";
import { ReactComponent as OpenIcon } from "./assets/openIcon.svg";
import { ReactComponent as DownloadIcon } from "./assets/downloadIcon.svg";
import { ReactComponent as Edit } from "./assets/editor.svg";
import MessageImageImprove from "./MessageImageImprove.jsx";
import improvementOptions from "./improvementOptions.js";
import useImageAnalyze from "./hooks/useImageAnalyze.js";
import useMaskImage from "./hooks/useMaskImage.js";
// import { safeText } from "../utils.js";
import useImageEdit from "./hooks/useImageEdit.js";
import ViewImage from "./ViewImage.jsx";
import { downloadImage, formatSimpleDate } from "./util.js";

const MessageImage = ({ message }) => {
	const [isOpenImageView, setIsOpenImageView] = useState(false);
	const [isOpenFastPanel, setIsOpenFastPanel] = useState(false);
	const [messageType, setMessageType] = useState("");
	const [isPanelOpen, setIsPanelOpen] = useState(false);
	const [imageContext, setImageContext] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [optionSelected, setOptionSelected] = useState(null);
	// const [isMaskingMode, setIsMaskingMode] = useState(false);
	const imgRef = useRef(null);
	const [version, setVersion] = useState("");
	const [url, setUrl] = useState(null);
	const [size, setSize] = useState("");
	// const [type, setType] = useState("png");
	const [imageFileName, setImageFileName] = useState("");

	const { isAnalyzing, handleImageAnalyze } = useImageAnalyze({
		message,
		url,
		improvementOptions,
		setImageContext,
	});

	const { handleImageMask, isLoadingMask } = useMaskImage({
		url,
		optionSelected,
	});

	const { removeBackground, isEditing } = useImageEdit({
		message,
		url,
		improvementOptions,
		setImageContext,
		setUrl,
	});

	useEffect(() => {
		if (message?.text) {
			const { type, data } = message.text;

			if (type === "image") {
				const { imageUrl, imageId, action } = data;
				if (imageUrl.startsWith("http")) {
					setUrl(imageUrl);
				} else {
					//setUrl(`data:image/png;base64,${imageUrl}`);
					setUrl(imageUrl);
				}
				setMessageType("image");
			} else if (type === "image-improve") {
				console.log("image-improve", data);
				const { context } = data;
				console.log("context", context);
				setImageContext(context);
				setMessageType("image-improve");
			}
		}
	}, [message]);

	const handleImproveClick = () => {
		//setIsPanelOpen(true);
		handleImageAnalyze();
	};

	// const handleOptionClick = (option) => {
	// 	setOptionSelected(option);
	// 	handleImageMask();
	// };

	// const handleClosePanel = () => {
	// 	setIsPanelOpen(false);
	// 	setImageContext(null);
	// };

	const handleDownload = () => {
		downloadImage(url, imageFileName);
	};

	const handleSave = () => {
		// Lógica para guardar la imagen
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
					{url && (
						<>
							<img
								ref={imgRef}
								src={url}
								alt="Imagen generada"
								className={styles.mainImage}
								onLoad={(e) => {
									setSize(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
								}}
							/>
							<div className={styles.imageOverlayButtons}>
								{!isPanelOpen && (
									<button
										type="button"
										className={styles.improveButton}
										onClick={handleImproveClick}
									>
										Mejorar imagen <Sparck />
									</button>
								)}
								<button
									type="button"
									className={styles.downloadButton}
									onClick={handleDownload}
								>
									<DownloadIcon className={styles.downloadIcon} />
								</button>
							</div>
						</>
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
				</div>
			</div>
			<ViewImage
				url={url}
				isOpen={isOpenImageView}
				onClose={() => setIsOpenImageView(false)}
			/>
		</div>
	) : messageType === "image-improve" ? (
		<MessageImageImprove imageContext={imageContext} />
	) : (
		<>No se reconoce el tipo de mensaje</>
	);
};

export default MessageImage;
