import { useState } from "react";
import styles from "./MessageImageImprove.module.css";
import { ReactComponent as ExitIcon } from "./assets/exit.svg";
import { ReactComponent as ReplicateIcon } from "./assets/replicateIcon.svg";
import improvementOptions from "./improvementOptions.js";

const MessageImageImprove = ({ imageContext, onOptionClick, sendMessage, imageId, prompt, model, isPanelOpen, isLoading }) => {
  console.log("MessageImageImprove", imageId, prompt);
  const handleOptionClick = (improveOption) => {
    onOptionClick(improveOption);
  };

  if (!imageContext) {
    return (
      <div style={{ color: "red" }}>
        Valla, parece que no hay contexto de imagen disponible, por favor,
        verifica tu conexión, si el problema persiste, contacta al soporte.
      </div>
    );
  }


  const handleReplicateClick = (service) => {
	let serviceModel = "";
	switch (service) {
	  case "dall-e-2":
		serviceModel = "dall-e-2";
		break;
	  case "google":
		serviceModel = "google/imagen-4-fast";
		break;
	  case "prunaai":
		serviceModel = "prunaai/wan-2.2-image";
		break;
	  case "gpt-image-1":
		serviceModel = "gpt-image-1";
		break;
	  default:
		serviceModel = "dall-e-2";
	}

  console.log("handleReplicateClick", serviceModel, imageId, prompt);
	sendMessage(
	  {
		action: "regenerate-image",
		model: serviceModel,
		imageId: imageId,
		prompt: prompt,
	  },
	  null
	);
  };

  return (
    <div className={styles.messageImproveMain}>
      <div className={styles.ReplicateButtonsContainer}>
        <ReplicateButton label="Regenerar con DALL-E-2" onClick={() => handleReplicateClick("dall-e-2")} />
        <ReplicateButton label="Regenerar con Google" onClick={() => handleReplicateClick("google")} />
        <ReplicateButton label="Regenerar con Prunaai" onClick={() => handleReplicateClick("prunaai")} />
        <ReplicateButton label="Regenerar con GPT Image 1" onClick={() => handleReplicateClick("gpt-image-1")} />
      </div>

      <ImprovePanel context={imageContext} onOptionClick={handleOptionClick} />
    </div>
  );
};

export default MessageImageImprove;

const ImprovePanel = ({ context, onOptionClick }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleOptionClick = (improveOption) => {
    console.log("Option clicked:", improveOption);
    onOptionClick(improveOption);
    setIsLoading(true);
  };

  if (!context || !Array.isArray(context)) return <Loading />;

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
            onOptionClick={handleOptionClick}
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

const OptionGroup = ({ section, onOptionClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.optionGroup}>
      <button
        onClick={() => {
          setIsOpen(true);
        }}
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

const ReplicateButton = ({ label, onClick }) => {
  return (
    <button onClick={onClick} type="button" className={styles.replicateButton}>
      <ReplicateIcon />
      <span style={{ flex: 1 }}>{label}</span>
    </button>
  );
};
