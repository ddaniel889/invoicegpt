import React, { useEffect, useState } from "react";
import styles from "./ViewImage.module.css";
import { IoClose, IoSend, IoDownload, IoAddCircle } from "react-icons/io5";
import SelectModel from "./components/SelectModel";
import Button from "./components/Button";

const MODEL_OPTIONS = [
	{ id: "dall-e-2", name: "DALL-E 2", cost: "0.01" },
	{ id: "google/imagen-4-fast", name: "Imagen 4 Fast", cost: "0.02" },
	{ id: "prunaai/wan-2.2-image", name: "Wan 2.2", cost: "0.02" },
	{ id: "gpt-image-1", name: "GPT Image 1", cost: "0.0001" },
	{ id: "bytedance/seedance-1-lite", name: "Seedance", cost: "0.09" },
];

const ViewImage = ({
	url,
	isOpen,
	onClose,
	sendMessage,
	originPrompt,
	currentModel = "dall-e-2",
}) => {
	const [selectedModel, setSelectedModel] = useState(currentModel);
	const [isRegenerating, setIsRegenerating] = useState(false);
	const [prompt, setPrompt] = useState(originPrompt);
	const [fileList, setFileList] = useState([]);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [isImageError, setIsImageError] = useState(false);

	const selectedModelData =
		MODEL_OPTIONS.find((m) => m.id === selectedModel) || MODEL_OPTIONS[0];

	const handleRegenerate = () => {
		if (!isRegenerating && sendMessage) {
			setIsRegenerating(true);
			sendMessage({
				action: "regenerate-image",
				model: selectedModel,
				prompt: prompt,
				imageUrl: url,
			});
			// Reset state after a delay to show loading state
			// TODO: indicar loadin real aqui
			setTimeout(() => setIsRegenerating(false), 2000);
		}
	};
	// Bloquear el scroll del body cuando el modal está abierto
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}

		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);

	if (!isOpen) return null;

	const handleBackdropClick = (e) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	return (
		<div className={styles.viewImageBackdrop} onClick={handleBackdropClick}>
			<div className={styles.viewImageContainer}>
				<button
					type="button"
					className={styles.viewImageCloseButton}
					onClick={onClose}
					aria-label="Cerrar visor de imagen"
				>
					<IoClose />
				</button>

				<div className={styles.viewImageContent}>
          {!isImageError && (
            <img
              src={url}
              alt="Vista previa a pantalla completa"
              className={styles.viewImage}
              onClick={(e) => e.stopPropagation()}
              onLoad={() => setIsImageLoading(false)}
              onError={() => {
                setIsImageLoading(false);
                setIsImageError(true);
              }}
            />
          )}
          {isImageLoading && (
            <div style={{ width: "100%", height: "100%", background: "#0b0f19" }} />
          )}
          {isImageError && (
            <div style={{ width: "100%", height: "100%", background: "#1f2937", border: "1px dashed #ef4444" }} />
          )}
				</div>

				<div className={styles.viewImageToolbar}>
					<div className={styles.modelSelectorContainer}>
						{fileList.map((file, index) => {
							return (
								<div key={index} className={styles.previewContainer}>
									{file && (
										<img
											src={URL.createObjectURL(file)}
											alt={`Preview ${index}`}
											className={styles.previewImage}
										/>
									)}
									<button
										className={styles.deleteButton}
										onClick={() => {
											const newFileList = [...fileList];
											newFileList.splice(index, 1);
											setFileList(newFileList);
										}}
									>
										<IoClose />
									</button>
								</div>
							);
						})}

						<Button
							variation="secondary"
							size="xxxs"
							isIcon
							onClick={() => {
								const link = document.createElement("a");
								link.href = url;
								// Generate a filename based on the current timestamp
								const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
								link.download = `image-${timestamp}.png`;
								document.body.appendChild(link);
								link.click();
								document.body.removeChild(link);
							}}
						>
							<IoDownload />
						</Button>

						<Button
							variation="secondary"
							size="xxxs"
							isIcon
							onClick={() => {
								// Crear un input file temporal para seleccionar una imagen
								const input = document.createElement("input");
								input.type = "file";
								input.accept = "image/*";
								input.onchange = (e) => {
									const file = e.target.files[0];
									if (file) {
										const newFiles = Array.from(e.target.files);
										setFileList([...fileList, ...newFiles]);
									}
								};
								input.click();
							}}
						>
							<IoAddCircle /> Adjuntar imagen
						</Button>

						<SelectModel
							onChange={(e) => setSelectedModel(e.target.value)}
							value={selectedModel}
							options={MODEL_OPTIONS}
							isDark={true}
						/>
					</div>

					<div className={styles.imageChatContainer}>
						<textarea
							className={styles.promptTextarea}
							value={prompt}
							onChange={(e) => setPrompt(e.target.value)}
							placeholder="Describe los cambios que deseas realizar..."
							rows={1}
						/>
						<div className={styles.toolbarActions}>
							<button
								type="button"
								className={`${styles.actionButton} ${styles.regenerateButton} ${
									isRegenerating ? styles.regenerating : ""
								}`}
								onClick={(e) => {
									e.stopPropagation();
									handleRegenerate();
								}}
								disabled={isRegenerating}
								title="Regenerar imagen"
							>
								{!isRegenerating && <IoSend />}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewImage;
