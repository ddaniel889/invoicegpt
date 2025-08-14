import { useState, useEffect, useRef } from 'react';
import styles from './MessageImage.module.css';
import { ReactComponent as Sparck } from "./assets/sparck.svg";
import { ReactComponent as SaveIcon } from "./assets/saveIcon.svg";
import { ReactComponent as OpenIcon } from "./assets/openIcon.svg";
import { ReactComponent as Edit } from "./assets/editor.svg";
import ImprovePanel from './ImprovePanel.jsx';
import improvementOptions from './improvementOptions.js';
import useImageAnalyze from './hooks/useImageAnalyze.js';

const MessageImage = ({ message }) => {
  // Estado para el panel de mejora
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [imageContext, setImageContext] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMaskingMode, setIsMaskingMode] = useState(false);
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

  /*
  const handleMaskReady = async (maskBase64, prompt) => {
    setIsMaskingMode(false);
    console.log('Iniciando edición con máscara...');

    try {
      let imageBase64 = message.text;
      if (url && url.startsWith('http')) {
        imageBase64 = await imageUrlToBase64(url);
      }

      console.log('--- Datos para la edición ---');
      console.log('Prompt:', prompt);
      // Para no colapsar la consola, solo mostramos los primeros caracteres de los base64
      console.log('Imagen Original (base64):', imageBase64.substring(0, 80) + '...');
      console.log('Máscara (base64):', maskBase64.substring(0, 80) + '...');

      // Simulación de la llamada a la API de edición
      
      const response = await fetch('/api/edit-image-with-mask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          image: imageBase64,
          mask: maskBase64,
          prompt: prompt
        }),
      });
      const newImage = await response.json();
      // Aquí actualizaríamos la imagen con setUrl(`data:image/png;base64,${newImage.data}`);
      

      alert('Datos de edición listos. Revisa la consola para ver los detalles.');

    } catch (error) {
      console.error('Error al preparar los datos para la edición:', error);
    }
  };

  
  const handleCancelMasking = () => {
    setIsMaskingMode(false);
  };
*/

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
              <img
                ref={imgRef}
                src={url}
                alt="Generated image"
                className={styles.mainImage}
                onLoad={(e) => {
                  setSize(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
                }}
              />
            )}
            {!isPanelOpen && (
              <button className={styles.improveButton} onClick={handleImproveClick}>
                Mejorar imagen <Sparck />
              </button>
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
              {/* <button className={styles.secondaryImageButton} onClick={() => setIsMaskingMode(true)}>
                Crear Máscara
              </button> */}
              {/* {isMaskingMode && (
                <MaskingCanvas
                  imageElement={imgRef.current}
                  onMaskReady={handleMaskReady}
                  onCancel={handleCancelMasking}
                />
              )} */}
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

const safeText = (text) => {
  if (typeof text === 'string') {
    return text;
  }
  if (text === null || text === undefined) {
    return '';
  }
  if (typeof text === 'object') {
    return JSON.stringify(text);
  }
  return String(text);
};

const formatSimpleDate = (isoDate) => {
  const date = new Date(isoDate);
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};






/*
const MaskingCanvas = ({ imageElement, onMaskReady, onCancel }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (!imageElement) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = imageElement.clientWidth;
    canvas.height = imageElement.clientHeight;
    ctx.strokeStyle = 'rgba(255, 0, 255, 0.7)';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [imageElement]);

  const startDrawing = ({ nativeEvent }) => {
    const { offsetX, offsetY } = nativeEvent;
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = ({ nativeEvent }) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = nativeEvent;
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.closePath();
    setIsDrawing(false);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleApplyMask = () => {
    if (prompt.trim() === '') {
      alert('Por favor, describe qué quieres cambiar.');
      return;
    }
    const canvas = canvasRef.current;
    const maskBase64 = canvas.toDataURL('image/png');
    onMaskReady(maskBase64, prompt);
  };

  return (
    <div className={styles.maskingOverlay}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
      <div className={styles.controls}>
        <input 
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="¿Qué quieres cambiar?"
          className={styles.promptInput}
        />
        <button onClick={handleClear}>Limpiar</button>
        <button onClick={onCancel}>Cancelar</button>
        <button onClick={handleApplyMask} className={styles.applyButton}>Aplicar</button>
      </div>
    </div>
  );
};

*/
