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
      {/* Botones de regeneración */}
      <div className={styles.replicateButtonsContainer}>
        {REGENERATION_BUTTONS.map((service) => (
          <ReplicateButton
            key={service.model}
            label={service.label}
            onClick={() => handleRegenerateClick(service.model)}
            cost={service.cost}
          />
        ))}
      </div>

      {/* Selector de modelo */}
      <div className={styles.improveTitlecontainer}>
        <span className={styles.improveTitle}>
          Hemos reunido algunas opciones de mejora para ti
        </span>
        <SelectModel
          isDark={false}
          onChange={(e) => handleModelChange(e.target.value)}
          options={MODEL_OPTIONS}
          value={selectedModel}
        />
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
    return <Loading />;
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
        <div>No se detectaron categorías de mejora para esta imagen.</div>
      )}
    </div>
  ) : (
    <Loading />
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
        className={styles.secondaryImageButton}
      >
        <div className={styles.buttonGroupContent}>
          <section.icon />
          <span style={{ flex: 1 }}>{section.label}</span>
          {isOpen && (
            <ExitIcon
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
            />
          )}
        </div>
      </button>
      
      <div
        style={{ display: isOpen ? "flex" : "none" }}
        className={styles.optionsContainer}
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
            {option.icon && <option.icon className={styles.optionIcon} />}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * Componente de carga
 */
const Loading = () => {
  return (
    <div className={styles.analyzingWrapper}>
      <div className={styles.analyzingText}>Analizando</div>
      <div className={styles.analyzingDots}>
        <span className={styles.dot1}>.</span>
        <span className={styles.dot2}>.</span>
        <span className={styles.dot3}>.</span>
      </div>
    </div>
  );
};

/**
 * Botón de regeneración
 */
const ReplicateButton = ({ label, onClick, cost }) => {
  return (
    <button onClick={onClick} type="button" className={styles.replicateButton}>
      <ReplicateIcon className={styles.replicateIcon} />
      <span style={{ flex: 1 }}>{label}</span>
      <span className={styles.replicateButtonChip}>$ {cost}</span>
    </button>
  );
};