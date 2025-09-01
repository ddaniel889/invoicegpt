import { useEffect, useState } from "react";
import styles from "./ViewImage.module.css";

// Model options with their display names and costs
const MODEL_OPTIONS = [
  { id: 'dall-e-2', name: 'DALL-E 2', cost: '0.01' },
  { id: 'google/imagen-4-fast', name: 'Google Imagen 4 Fast', cost: '0.02' },
  { id: 'prunaai/wan-2.2-image', name: 'Prunaai Wan 2.2', cost: '0.02' },
  { id: 'gpt-image-1', name: 'GPT Image 1', cost: '0.0001' },
];

const ViewImage = ({ url, isOpen, onClose, sendMessage, originPrompt, currentModel = 'dall-e-2' }) => {
  const [selectedModel, setSelectedModel] = useState(currentModel);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [prompt, setPrompt] = useState(originPrompt);
  
  const selectedModelData = MODEL_OPTIONS.find(m => m.id === selectedModel) || MODEL_OPTIONS[0];
  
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
      // setTimeout(() => setIsRegenerating(false), 2000);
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
					&times;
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

					<div>
						<textarea
							value={prompt}
							onChange={(e) => setPrompt(e.target.value)}
							className={styles.promptTextarea}
						/>
						<div className={styles.modelSelectorContainer}>
							<label className={styles.modelLabel} htmlFor="model">Modelo:</label>
							<select
								id="model"
								value={selectedModel}
								onChange={(e) => setSelectedModel(e.target.value)}
								className={styles.modelSelect}
							>
								{MODEL_OPTIONS.map((option) => (
									<option key={option.id} value={option.id}>
										{option.name} (${option.cost})
									</option>
								))}
							</select>
						</div>
						<button
							className={`${styles.regenerateButton} ${isRegenerating ? styles.regenerating : ''}`}
							onClick={(e) => {
								e.stopPropagation();
								handleRegenerate();
							}}
							disabled={isRegenerating}
						>
							{isRegenerating ? 'Regenerando...' : 'Regenerar'}
						</button>
					</div>
					<div className={styles.toolbarActions}>
						<a
							href={url}
							download
							className={styles.viewImageDownloadButton}
							onClick={(e) => e.stopPropagation()}
						>
							Descargar
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewImage;
