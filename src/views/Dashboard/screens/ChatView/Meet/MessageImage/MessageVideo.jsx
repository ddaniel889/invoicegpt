import React, { useState } from "react";
import styles from "./MessageVideo.module.css";
import { IoPlay, IoDownload, IoShare } from "react-icons/io5";


const MessageVideo = ({ videoUrl, message, chatId }) => {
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
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = 'video.mp4';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      console.log("handleDownload");
    } catch (error) {
      console.error('Error downloading video:', error);
      alert('Error al descargar el video');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Video compartido',
          text: 'Mira este video',
          url: videoUrl,
        });
        console.log("handleShare");
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(videoUrl);
        alert('Enlace copiado al portapapeles');
        console.log("handleShare");
      } catch (error) {
        console.error('Error copying to clipboard:', error);
        alert('No se pudo compartir el video');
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
                className={styles.downloadButton}
                onClick={handleDownload}
                title="Descargar video"
              >
                <IoDownload />
                Descargar
              </button>

              <button
                className={styles.shareButton}
                onClick={handleShare}
                title="Compartir video"
              >
                <IoShare />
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
            className={`${styles.playButton} ${styles.bottomLeft}`}
            onClick={handlePlayClick}
            aria-label="Reproducir video"
          >
            <IoPlay />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageVideo;
