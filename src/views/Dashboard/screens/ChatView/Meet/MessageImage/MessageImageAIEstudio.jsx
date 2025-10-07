import React, { useState, useRef } from "react";
import styles from "./MessageImageAIEstudio.module.css";
import { IoSend, IoImageOutline, IoAttach, IoClose } from "react-icons/io5";
import modelOptions from "./modelOptions";
import useImageChat from "./hooks/useImageChat";

const MODEL_OPTIONS = modelOptions;

const MessageImageAIEstudio = ({ insertMessage, chatId, message, onClose }) => {
  const [prompt, setPrompt] = useState("");
  const [description, setDescription] = useState("dall-e-2 es un modelo de generación de imágenes que utiliza una arquitectura de red neuronal profunda para crear imágenes realistas y detalladas.");
  const [selectedModel, setSelectedModel] = useState(MODEL_OPTIONS[0]);
  const [supportsFiles, setSupportsFiles] = useState(false);
  const [maxFiles, setMaxFiles] = useState(1);
  const [error, setError] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const { sendMessage, isLoading } = useImageChat(insertMessage, "image-ai-studio", "image");

  const handleModelChange = (e) => {
    const selectedValue = e.target.value;
    const model = MODEL_OPTIONS.find(option => option.value === selectedValue) || MODEL_OPTIONS[0];
    setSelectedModel(model);
    setSupportsFiles(model.supportsFiles);
    setMaxFiles(model.maxFiles);
    setDescription(model.description);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }));
    setSelectedFiles(prev => [...prev, ...newFiles]);
  };

  const removeImage = (id) => {
    setSelectedFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  const onFinish = () => {
   console.log("onFinish");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim() && selectedFiles.length === 0) {
      setError("Por favor ingresa un prompt o selecciona una imagen");
      return;
    }

    if(selectedModel.requires){
      if(selectedModel.requires.prompt && !prompt.trim()){
        setError("Se requiere un prompt para este modelo");
        return;
      }
      if(selectedModel.requires.files && selectedFiles.length < selectedModel.requires.files){
        setError(`Se requieren ${selectedModel.requires.files} imágenes para este modelo`);
        return;
      }
    }

    setError(null);

    try {
      const messageData = {
        action: "regenerate-image",
        model: selectedModel.model, 
        prompt: prompt,
        imageUrl: false,
      };

      
      if (selectedFiles.length > 0) {
        const base64Files = await Promise.all(
          selectedFiles.map(fileObj => fileToBase64(fileObj.file))
        );
        messageData.files = base64Files;
      }

      await sendMessage(messageData, null, onFinish);
      
      setPrompt("");
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setError("Error al generar la imagen. Intenta de nuevo.");
      console.error("Error:", err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.previewContainer}>
        {selectedFiles.length === 0 ? (
          <div className={styles.placeholder}>
            <IoImageOutline size={48} />
            <p>Las imagenes seleccionadas se mostrarán aquí</p>
          </div>
        ) : (
          <div className={styles.imagePreview}>
            {selectedFiles.map((file) => (
              <div key={file.id} className={styles.previewItem}>
                <img 
                  src={file.preview} 
                  alt="Preview" 
                  className={styles.thumbnail}
                />
                <button 
                  type="button" 
                  className={styles.removeButton}
                  onClick={() => removeImage(file.id)}
                >
                  <IoClose />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <div className={styles.uploadContainer}>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/*"
              multiple={supportsFiles}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className={styles.uploadButton}
              onClick={() => fileInputRef.current?.click()}
            >
              <IoAttach className={styles.uploadIcon} />
              Adjuntar imágenes
            </button>
            {selectedFiles.length > 0 && supportsFiles && (
              <span className={styles.fileCount}>
                {selectedFiles.length} {selectedFiles.length === 1 ? 'imagen' : 'imágenes'} seleccionada(s)
              </span>
            )}
          </div>
          <label className={styles.label}>Descripción de la imagen</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className={styles.textarea}
            placeholder="Describe la imagen que deseas generar..."
            rows={3}
            disabled={isLoading}
          />
        </div>

        <div className={styles.field}>
          <div className={styles.modelSelector}>
            <label htmlFor="model-select">Modelo:</label>
            <select
              id="model-select"
              value={selectedModel.value}
              onChange={handleModelChange}
              className={styles.select}
              disabled={isLoading}
            >
              {MODEL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} (${option.precie}/imagen)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.description}>
          <strong>Descripción del modelo:</strong> {description}
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isLoading || !prompt.trim()}
        >
          {isLoading ? "Generando..." : "Generar Imagen"}
          <IoSend className={styles.sendIcon} />
        </button>
      </form>
    </div>
  );
};

export default MessageImageAIEstudio;