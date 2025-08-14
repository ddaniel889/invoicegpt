import { useState, useEffect, useRef } from 'react';
import styles from './MessageImage.module.css';
import { ReactComponent as Sparck } from "./assets/sparck.svg";
import { ReactComponent as SaveIcon } from "./assets/saveIcon.svg";
import { ReactComponent as OpenIcon } from "./assets/openIcon.svg";
import { ReactComponent as Edit } from "./assets/editor.svg";
import ImprovePanel from './ImprovePanel.jsx';
import improvementOptions from './improvementOptions.js';
import useImageAnalyze from './hooks/useImageAnalyze.js';

import { safeText } from '../utils.js';

const MessageImage = ({ message }) => {
  // Estado para el panel de mejora
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [imageContext, setImageContext] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  // const [isMaskingMode, setIsMaskingMode] = useState(false);
  const imgRef = useRef(null);

  // Estado local del componente
  const [version, setVersion] = useState('');
  const [url, setUrl] = useState(null);
  const [size, setSize] = useState('');
  const [type, setType] = useState('png');
  const [fileName, setFileName] = useState('');

  const { isAnalyzing, handleImageAnalyze } = useImageAnalyze({
    message,
    url,
    improvementOptions,
    setImageContext,
  });

  useEffect(() => {
    if (message?.text) {
      const text = safeText(message.text);
      // Comprueba si el texto es una URL o una cadena base64
      if (text.startsWith('http')) {
        setUrl(text);
      } else {
        setUrl(`data:image/png;base64,${text}`);
      }
    }
  }, [message]);

  const handleImproveClick = () => {
    setIsPanelOpen(true);
    handleImageAnalyze();
  };


  const handleClosePanel = () => {
    setIsPanelOpen(false);
    setImageContext(null);
  };

  const handleSave = () => {
    // Lógica para guardar la imagen
  };

  return (
    <>
      <div className={styles.imageWrapper}>
        <div className={styles.imageFrame}>
          <div className={styles.topBar}>
            <div className={styles.dateVersion}>
              <span className={styles.date}>{formatSimpleDate(message.timestamp)}</span>
            </div>
            <div className={styles.topBarRight}>
              <span className={styles.version}>{version}</span>
              <a target='_blank' href={url} rel="noopener noreferrer">
                <button className={styles.openButton}>
                  <OpenIcon className={styles.openIcon} />
                </button>
              </a>
              <a target='_blank' download href={url}>
                <button className={styles.saveButton} onClick={handleSave}>
                  <SaveIcon className={styles.saveIcon} />
                  Guardar
                </button>
              </a>
            </div>
          </div>

          <div className={styles.imageContainer}>
            {url && (
              <>
                <img
                  ref={imgRef}
                  src={url}
                  alt="Generated image"
                  className={styles.mainImage}
                  onLoad={(e) => {
                    setSize(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
                  }}
                />
                {!isPanelOpen && (
                  <button className={styles.improveButton} onClick={handleImproveClick}>
                    Mejorar imagen <Sparck />
                  </button>
                )}
              </>
            )}

          </div>

          <div className={styles.bottomSection}>
            <div className={styles.fileInfo}>
              <div className={styles.fileInfoName}>
                <span className={styles.fileName}>{fileName.length === 0 ? "Imagen generada" : fileName}.{type}</span>
                <Edit />
              </div>
              <span className={styles.fileSize}>{size}</span>
            </div>
            <div className={styles.nameInput}>
              <input
                type="text"
                placeholder="Añade un nombre.png"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className={styles.nameInputField}
              />
            </div>
          </div>
        </div>
        <div className={styles.actions}>

          {isPanelOpen && (
            <div>
              <ImprovePanel
                context={isLoading ? null : imageContext}
                onClose={handleClosePanel}
                isAnalyzing={isAnalyzing}
              />

            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MessageImage;


const formatSimpleDate = (isoDate) => {
  const date = new Date(isoDate);
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};