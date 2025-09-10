import React, { useState } from "react";
import styles from "./MessageImageAIEstudio.module.css";
import { IoSend, IoImageOutline, IoAttach, IoClose } from "react-icons/io5";

const MODEL_OPTIONS = [
  { value: "dall-e-2", label: "DALL-E 2", cost: 0.01 },
  { value: "stability-ai/sdxl", label: "Stable Diffusion XL", cost: 0.02 },
  { value: "runwayml/stable-diffusion-v1-5", label: "Stable Diffusion 1.5", cost: 0.015 },
];

const MessageImageAIEstudio = ({ sendMessage, onClose }) => {
  const [prompt, setPrompt] = useState("");
  const [selectedModel, setSelectedModel] = useState(MODEL_OPTIONS[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);
  
  const handleModelChange = (e) => {
    const selectedValue = e.target.value;
    const model = MODEL_OPTIONS.find(option => option.value === selectedValue) || MODEL_OPTIONS[0];
    setSelectedModel(model.value);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim() && selectedFiles.length === 0) {
      setError("Por favor ingresa un prompt o selecciona una imagen");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await sendMessage({
        action: "generate-image",
        model: selectedModel.value,
        prompt: prompt,
      });
      setPrompt(""); // Clear prompt after sending
    } catch (err) {
      setError("Error al generar la imagen. Intenta de nuevo.");
      console.error("Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.previewContainer}>
        {selectedFiles.length === 0 ? (
          <div className={styles.placeholder}>
            <IoImageOutline size={48} />
            <p>Tu imagen generada aparecerá aquí</p>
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
              multiple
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
            {selectedFiles.length > 0 && (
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
              value={selectedModel}
              onChange={handleModelChange}
              className={styles.select}
              disabled={isLoading}
            >
              {MODEL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} (${option.cost.toFixed(2)}/imagen)
                </option>
              ))}
            </select>
          </div>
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