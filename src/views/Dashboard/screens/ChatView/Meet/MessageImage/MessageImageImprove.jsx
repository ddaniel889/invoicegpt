import { useState } from "react";
import styles from "./MessageImageImprove.module.css";
import { ReactComponent as ExitIcon } from "./assets/exit.svg";
import { ReactComponent as ReplicateIcon } from "./assets/replicateIcon.svg";
import improvementOptions from "./improvementOptions.js";
import SelectModel from "./components/SelectModel.jsx";
import { useImageImprovement } from "./useImageImprovement.js";
import { IMAGE_MODELS, REGENERATION_SERVICES } from "./imageConfig.js";

/**
 * Componente refactorizado para mejorar imágenes
 * Ahora usa configuración centralizada y lógica de negocio separada
 */
const MessageImageImprove = ({
  imageData, // Objeto con toda la información de la imagen
  sendMessage,
}) => {
  // Extraer datos de la imagen
  const { imageContext, imageId, prompt, model } = imageData;

  // Usar hook personalizado para lógica de negocio
  const {
    selectedModel,
    isLoading,
    handleOptionClick,
    handleRegenerateClick,
    handleModelChange,
  } = useImageImprovement(imageData, sendMessage);

  // Configuraciones centralizadas
  const MODEL_OPTIONS = Object.values(IMAGE_MODELS);
  const REGENERATION_BUTTONS = Object.values(REGENERATION_SERVICES);

  // Validación de contexto
  if (!imageContext) {
    return (
      <div style={{ color: "red" }}>
        Valla, parece que no hay contexto de imagen disponible, por favor,
        verifica tu conexión, si el problema persiste, contacta al soporte.
      </div>
    );
  }

  return (
    <div className={styles.messageImproveMain}>
      {/* Header con título y selector */}
      <div className={styles.headerSection}>
        <div className={styles.titleSection}>
          <h3 className={styles.mainTitle}>🎨 Mejora tu imagen</h3>
          <p className={styles.subtitle}>
            Hemos reunido opciones de mejora basadas en el análisis de tu imagen
          </p>
        </div>
        <div className={styles.modelSelectorSection}>
          <label className={styles.modelLabel}>Modelo:</label>
          <SelectModel
            isDark={false}
            onChange={(e) => handleModelChange(e.target.value)}
            options={MODEL_OPTIONS}
            value={selectedModel}
          />
        </div>
      </div>

      {/* Botones de regeneración */}
      <div className={styles.replicateButtonsContainer}>
        {REGENERATION_BUTTONS.map((service) => (
          <ReplicateButton
            key={service.model}
            label={service.label}
            onClick={() => handleRegenerateClick(service.model)}
            cost={service.cost}
            isLoading={isLoading}
          />
        ))}
      </div>

      {/* Panel de mejoras */}
      <ImprovePanel
        context={imageContext}
        onOptionClick={handleOptionClick}
        isLoading={isLoading}
      />
    </div>
  );
};

export default MessageImageImprove;

/**
 * Panel de opciones de mejora
 */
const ImprovePanel = ({ context, onOptionClick, isLoading }) => {
  if (!context || !Array.isArray(context)) {
    return <Loading message="Analizando imagen..." />;
  }

  // Filtrar secciones relevantes basadas en el contexto
  const relevantSections = Object.entries(improvementOptions).filter(([key]) =>
    context.includes(key)
  );

  return !isLoading ? (
    <div className={styles.improvePanelContainer}>
      {relevantSections.length > 0 ? (
        relevantSections.map(([key, section]) => (
          <OptionGroup
            key={key}
            section={section}
            onOptionClick={onOptionClick}
          />
        ))
      ) : (
        <div className={styles.noOptions}>
          No se detectaron categorías de mejora para esta imagen.
        </div>
      )}
    </div>
  ) : (
    <Loading message="Generando mejora..." />
  );
};

/**
 * Grupo de opciones (categoría)
 */
const OptionGroup = ({ section, onOptionClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.optionGroup}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className={`${styles.secondaryImageButton} ${isOpen ? styles.active : ''}`}
      >
        <div className={styles.buttonGroupContent}>
          <section.icon className={styles.categoryIcon} />
          <span className={styles.categoryLabel}>{section.label}</span>
          <div className={`${styles.arrow} ${isOpen ? styles.rotated : ''}`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 8L2 4h8L6 8z"/>
            </svg>
          </div>
        </div>
      </button>

      <div
        className={`${styles.optionsContainer} ${isOpen ? styles.expanded : ''}`}
      >
        {section.options.map((option) => (
          <button
            type="button"
            key={option.id}
            className={styles.actionButton}
            onClick={() =>
              onOptionClick({
                mask: section.mask,
                model: section.model,
                option: option.label,
                prompt: option.prompt,
              })
            }
          >
            <div className={styles.optionContent}>
              {option.icon && <option.icon className={styles.optionIcon} />}
              <span className={styles.optionLabel}>{option.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * Componente de carga mejorado
 */
const Loading = ({ message }) => {
  return (
    <div className={styles.loadingWrapper}>
      <div className={styles.loadingContent}>
        <div className={styles.loadingSpinner}></div>
        <div className={styles.loadingText}>
          <span>{message}</span>
          <div className={styles.shimmerEffect}></div>
        </div>
      </div>
    </div>
  );
};

/**
 * Botón de regeneración mejorado con animación
 */
const ReplicateButton = ({ label, onClick, cost, isLoading }) => {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`${styles.replicateButton} ${isLoading ? styles.loading : ''}`}
      disabled={isLoading}
    >
      <div className={styles.buttonInner}>
        <ReplicateIcon className={styles.replicateIcon} />
        <span className={styles.buttonLabel}>{label}</span>
        <span className={styles.replicateButtonChip}>$ {cost}</span>
        {isLoading && <div className={styles.buttonShimmer}></div>}
      </div>
    </button>
  );
};