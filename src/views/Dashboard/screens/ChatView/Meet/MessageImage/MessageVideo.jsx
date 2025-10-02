import { useState } from "react";
import styles from "./MessageVideo.module.css";

const MessageVideo = ({ videoUrl }) => {
	const [showVideo, setShowVideo] = useState(false);
	const [isVideoLoading, setIsVideoLoading] = useState(false);
	const [videoError, setVideoError] = useState(false);

	const handlePlayClick = () => {
		setShowVideo(true);
		setIsVideoLoading(true);
	};

	const handleVideoLoad = () => {
		setIsVideoLoading(false);
	};

	const handleVideoError = () => {
		setIsVideoLoading(false);
		setVideoError(true);
	};

	const handleDownload = async () => {
		try {
			const response = await fetch(videoUrl);
			const blob = await response.blob();
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.style.display = "none";
			a.href = url;
			a.download = "video.mp4";
			document.body.appendChild(a);
			a.click();
			window.URL.revokeObjectURL(url);
			document.body.removeChild(a);
		} catch (error) {
			console.error("Error downloading video:", error);
			alert("Error al descargar el video");
		}
	};

	const handleShare = async () => {
		if (navigator.share) {
			try {
				await navigator.share({
					title: "Video compartido",
					text: "Mira este video",
					url: videoUrl,
				});
			} catch (error) {
				console.error("Error sharing:", error);
			}
		} else {
			// Fallback: copiar URL al portapapeles
			try {
				await navigator.clipboard.writeText(videoUrl);
				alert("Enlace copiado al portapapeles");
			} catch (error) {
				console.error("Error copying to clipboard:", error);
				alert("No se pudo compartir el video");
			}
		}
	};

	if (showVideo) {
		return (
			<div className={styles.videoWrapper}>
				<div className={styles.videoContainer}>
					{isVideoLoading && !videoError && (
						<div className={styles.videoLoader}>
							<div className={styles.loadingSpinner}></div>
							<span>Cargando video...</span>
						</div>
					)}

					{videoError && (
						<div className={styles.videoError}>
							<div className={styles.errorIcon}>⚠️</div>
							<span>Error al cargar el video</span>
						</div>
					)}

					{!videoError && (
						<video
							controls
							autoPlay
							className={styles.mainVideo}
							onLoadedData={handleVideoLoad}
							onError={handleVideoError}
						>
							<source src={videoUrl} type="video/mp4" />
							Tu navegador no soporta el elemento de video.
						</video>
					)}

					{!isVideoLoading && !videoError && (
						<div className={styles.videoControls}>
							<button
								type="button"
								className={styles.downloadButton}
								onClick={handleDownload}
								title="Descargar video"
							>
								<svg
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M7 10L12 15L17 10"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M12 15V3"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								Descargar
							</button>

							<button
								className={styles.shareButton}
								onClick={handleShare}
								title="Compartir video"
							>
								<svg
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M4 12V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 19.5304 21 19 21V19"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M16 6L12 2L8 6"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M12 2V15"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								Compartir
							</button>
						</div>
					)}
				</div>
			</div>
		);
	}

	return (
		<div className={styles.videoWrapper}>
			<div className={styles.thumbnailContainer}>
				<div className={styles.videoPlaceholder}>
					<div className={styles.videoIconContainer}>
						<svg
							width="80"
							height="80"
							viewBox="0 0 80 80"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							className={styles.videoIcon}
						>
							<rect width="80" height="80" rx="12" fill="rgba(0, 0, 0, 0.1)" />
							<polygon points="28,20 28,60 60,40" fill="rgba(0, 0, 0, 0.6)" />
						</svg>
					</div>
					<span className={styles.videoText}>Video</span>
					<button
						type="button"
						className={`${styles.playButton} ${styles.bottomLeft}`}
						onClick={handlePlayClick}
						aria-label="Reproducir video"
					>
						<svg
							width="32"
							height="32"
							viewBox="0 0 32 32"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							className={styles.playIcon}
						>
							<circle cx="16" cy="16" r="16" fill="rgba(0, 0, 0, 0.8)" />
							<polygon points="12,8 12,24 24,16" fill="white" />
						</svg>
					</button>
				</div>
			</div>
		</div>
	);
};

export default MessageVideo;
