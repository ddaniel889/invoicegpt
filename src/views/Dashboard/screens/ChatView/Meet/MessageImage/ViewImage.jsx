// ViewImage.jsx
import { useEffect } from "react";
import styles from "./ViewImage.module.css";

const ViewImage = ({ url, isOpen, onClose }) => {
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
  );
};

export default ViewImage;
