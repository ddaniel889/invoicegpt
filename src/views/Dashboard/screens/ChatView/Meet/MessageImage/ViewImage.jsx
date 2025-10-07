import React, { useEffect, useState } from "react";
import styles from "./ViewImage.module.css";
import { IoClose, IoDownload } from "react-icons/io5";

const ViewImage = ({
	url,
	isOpen,
	onClose,
}) => {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [isImageError, setIsImageError] = useState(false);

  const handleDownload = async () => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const urlObj = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = urlObj;
      a.download = 'imagen.jpg';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(urlObj);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading image:', error);
      alert('Error al descargar la imagen');
    }
  };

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
				{/* Botón de cerrar */}
				<button
					type="button"
					className={styles.viewImageCloseButton}
					onClick={onClose}
					aria-label="Cerrar visor de imagen"
				>
					<IoClose />
				</button>

				{/* Botón de descargar */}
				<button
					type="button"
					className={styles.viewImageDownloadButton}
					onClick={(e) => {
						e.stopPropagation();
						handleDownload();
					}}
					aria-label="Descargar imagen"
					title="Descargar imagen"
				>
					<IoDownload />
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
            <div className={styles.imageLoading}>
              <div className={styles.loadingSpinner}></div>
              <span>Cargando imagen...</span>
            </div>
          )}
          {isImageError && (
            <div className={styles.imageError}>
              <div className={styles.errorIcon}>⚠️</div>
              <span>No se pudo cargar la imagen</span>
            </div>
          )}
				</div>
			</div>
		</div>
	);
};

export default ViewImage;
