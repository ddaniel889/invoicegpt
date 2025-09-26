import { useState, useRef, useEffect } from "react";
import styles from "./MessageVideo.module.css";

/**
 * Componente MessageVideo mejorado
 *
 * Características:
 * - Muestra una miniatura del video en lugar de cargarlo directamente
 * - Botón de play centrado sobre la miniatura
 * - Solo carga el video cuando el usuario hace clic en play
 * - Mejor experiencia de usuario y rendimiento optimizado
 * - Estados de carga y error manejados apropiadamente
 */
const MessageVideo = ({ videoUrl }) => {
	const [showVideo, setShowVideo] = useState(false);
	const [thumbnail, setThumbnail] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const videoRef = useRef(null);
	const canvasRef = useRef(null);

	useEffect(() => {
		if (videoUrl && !thumbnail) {
			generateThumbnail();
		}
	}, [videoUrl, thumbnail]);

	const generateThumbnail = async () => {
		try {
			const video = document.createElement('video');
			video.crossOrigin = 'anonymous';
			video.src = videoUrl;
			video.currentTime = 1; // Capturar frame en el segundo 1

			video.addEventListener('loadeddata', () => {
				const canvas = document.createElement('canvas');
				canvas.width = video.videoWidth;
				canvas.height = video.videoHeight;

				const ctx = canvas.getContext('2d');
				ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

				const thumbnailDataUrl = canvas.toDataURL('image/jpeg', 0.8);
				setThumbnail(thumbnailDataUrl);
				setIsLoading(false);
			});

			video.addEventListener('error', () => {
				// Si no se puede generar la miniatura, usar una imagen por defecto
				setThumbnail(null);
				setIsLoading(false);
			});
		} catch (error) {
			console.error('Error generando miniatura:', error);
			setThumbnail(null);
			setIsLoading(false);
		}
	};

	const handlePlayClick = () => {
		setShowVideo(true);
	};

	if (showVideo) {
		return (
			<div className={styles.videoWrapper}>
				<video controls autoPlay>
					<source src={videoUrl} type="video/mp4" />
					Tu navegador no soporta el elemento de video.
				</video>
			</div>
		);
	}

	return (
		<div className={styles.videoWrapper}>
			<div className={styles.thumbnailContainer}>
				{isLoading && (
					<div className={styles.loadingPlaceholder}>
						<div className={styles.loadingSpinner}></div>
						<span>Cargando video...</span>
					</div>
				)}

				{!isLoading && thumbnail && (
					<>
						<img
							src={thumbnail}
							alt="Miniatura del video"
							className={styles.thumbnailImage}
						/>
						<button
							className={styles.playButton}
							onClick={handlePlayClick}
							aria-label="Reproducir video"
						>
							<svg
								width="60"
								height="60"
								viewBox="0 0 60 60"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
								className={styles.playIcon}
							>
								<circle cx="30" cy="30" r="30" fill="rgba(0, 0, 0, 0.7)"/>
								<polygon points="22,18 22,42 42,30" fill="white"/>
							</svg>
						</button>
					</>
				)}

				{!isLoading && !thumbnail && (
					<div className={styles.errorPlaceholder}>
						<div className={styles.errorIcon}>🎥</div>
						<span>No se pudo cargar la miniatura</span>
						<button
							className={styles.playButton}
							onClick={handlePlayClick}
							aria-label="Reproducir video"
						>
							<svg
								width="40"
								height="40"
								viewBox="0 0 40 40"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
								className={styles.playIcon}
							>
								<circle cx="20" cy="20" r="20" fill="rgba(0, 0, 0, 0.7)"/>
								<polygon points="14,12 14,28 28,20" fill="white"/>
							</svg>
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default MessageVideo;
