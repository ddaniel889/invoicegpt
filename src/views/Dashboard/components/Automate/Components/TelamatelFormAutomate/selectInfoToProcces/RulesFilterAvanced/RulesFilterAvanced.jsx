import React, { useState } from "react";
import styles from "./RulesFilterAvanced.module.css";
import { ReactComponent as WindMagic } from "../../../../../../assets/WindMagic.svg";
import { ReactComponent as Imagen } from "../../../../../../assets/telematelImage.svg";
import { ReactComponent as Retry } from "../../../../../../assets/retry.svg";
import DeleteButton from "../../../../../DeleteButton/DeleteButton";
import Button from "../../../../../Button/Button";

const RulesFilterAvanced = () => {
  // State for the filter name
  const [filterName, setFilterName] = useState("");

  // State for the prompt input
  const [promptInput, setPromptInput] = useState("");

  // State for the conditions (buttons with X)
  const [conditions, setConditions] = useState([
    { id: 1, prompt: "Condición 1", selected: true },
    { id: 2, prompt: "Condición 2", selected: true },
    { id: 3, prompt: "Condición 3", selected: true },
    { id: 4, prompt: "Condición 4", selected: true },
  ]);

  // Toggle condition selection
  const toggleCondition = (id) => {
    setConditions(
      conditions.map((condition) =>
        condition.id === id
          ? { ...condition, selected: !condition.selected }
          : condition
      )
    );
  };

  const deleteLabel = (index) => {
    const updatedLabels = conditions.filter((_, i) => i !== index);
    setConditions(updatedLabels);
    // handleConfigurationChange("labels", updatedLabels);
    // setEditIndex(null);
  };

  // Handle detecting variables
  const handleDetectVariables = () => {
    console.log("Detecting variables from prompt:", promptInput);
    // Implementation would go here
  };

  // Handle retry
  const handleRetry = () => {
    console.log("Retrying...");
    // Implementation would go here
  };

  return (
    <div className={styles.container}>
      {/* Filter name input */}
      <div className={styles.inputGroup}>
        <input
          type="text"
          placeholder="Nombre del filtro"
          className={styles.input}
          value={filterName}
          onChange={(e) => setFilterName(e.target.value)}
        />
      </div>

      {/* Condition label */}
      <div className={styles.labelContainer}>
        <label className={styles.label}>Condición</label>
      </div>

      <div className={styles.containerElements}>
        {/* Condition buttons */}
        <div className={styles.conditionsContainer}>
          {conditions.map((condition, index) => (
            <div className={styles.optionsContentInput}>
              <button
                type="button"
                action={() => {
                  // if (editIndex === index) {
                  // handleConfigurationChange("labels", labels);
                  // editLabel(null);
                  // } else {
                  //   editLabel(index);
                  // }
                  console.log("entro en Buuton");
                }}
                style={{ background: "none", border: "none" }}
              >
                <span style={{ fontSize: "12px", decorate: "none" }}>
                  {condition.prompt}
                </span>
              </button>
              <DeleteButton action={() => deleteLabel(index)} />
            </div>
          ))}
        </div>

        {/* Prompt input */}
        <div className={styles.inputGroup}>
          <textarea
            placeholder="Escribe el prompt para identificar variables"
            className={styles.textarea}
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
          />
        </div>

        {/* Action buttons */}
        <div className={styles.actionButtons}>
          <button
            className={styles.detectButton}
            onClick={handleDetectVariables}
          >
            <WindMagic size={18} className={styles.buttonIcon} />
            Detectar variables
          </button>

          <button className={styles.retryButton} onClick={handleRetry}>
            <Retry size={18} className={styles.buttonIcon} />
            Retry
          </button>
        </div>
      </div>
    </div>
  );
};

export default RulesFilterAvanced;
