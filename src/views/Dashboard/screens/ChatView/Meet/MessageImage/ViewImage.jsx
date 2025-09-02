import React, { useEffect, useState } from "react";
import styles from "./ViewImage.module.css";
import { IoClose, IoSend, IoDownload } from "react-icons/io5";

const MODEL_OPTIONS = [
	{ id: "dall-e-2", name: "DALL-E 2", cost: "0.01" },
	{ id: "google/imagen-4-fast", name: "Google Imagen 4 Fast", cost: "0.02" },
	{ id: "prunaai/wan-2.2-image", name: "Prunaai Wan 2.2", cost: "0.02" },
	{ id: "gpt-image-1", name: "GPT Image 1", cost: "0.0001" },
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

	const selectedModelData =
		MODEL_OPTIONS.find((m) => m.id === selectedModel) || MODEL_OPTIONS[0];

	const handleRegenerate = () => {
		if (!isRegenerating && sendMessage) {
			setIsRegenerating(true);
			sendMessage({
				action: "regenerate-image",
				model: selectedModel,
				prompt: prompt,
				// imageUrl: url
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
					className={styles.viewImageCloseButton}
					onClick={onClose}
					aria-label="Cerrar visor de imagen"
				>
					<IoClose />
				</button>

				<div className={styles.viewImageContent}>
					<img
						src={url}
						alt="Vista previa a pantalla completa"
						className={styles.viewImage}
						onClick={(e) => e.stopPropagation()}
					/>
				</div>

				<div className={styles.viewImageToolbar}>
					<div className={styles.modelSelectorContainer}>
						<select
							className={styles.modelSelect}
							value={selectedModel}
							onChange={(e) => setSelectedModel(e.target.value)}
						>
							{MODEL_OPTIONS.map((option) => (
								<option key={option.id} value={option.id}>
									{option.name} (${option.cost})
								</option>
							))}
						</select>
					</div>

					<textarea
						className={styles.promptTextarea}
						value={prompt}
						onChange={(e) => setPrompt(e.target.value)}
						placeholder="Describe los cambios que deseas realizar..."
						rows={1}
					/>

					<div className={styles.toolbarActions}>
						<button
							className={`${styles.actionButton} ${styles.downloadButton}`}
							onClick={(e) => {
								e.stopPropagation();
								// Lógica para descargar la imagen
							}}
							title="Descargar imagen"
						>
							<IoDownload />
						</button>

						<button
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
	);
};

export default ViewImage;
