import React, { useState } from "react";
import styles from "./RulesFilterAvanced.module.css";
import { ReactComponent as WindMagic } from "../../../../../../assets/WindMagic.svg";
import { ReactComponent as SelectMultiple } from "../../../../../../assets/SelectMultiple.svg";
import { ReactComponent as Retry } from "../../../../../../assets/retry.svg";
import { ReactComponent as WhiteClock } from "../../../../../../assets/whiteClock.svg";
import DeleteButton from "../../../../../DeleteButton/DeleteButton";
import Button from "../../../../../Button/Button";
import CustomAutomationsWrapper from "../../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import SelectDataToExport from "../SelectDataToExport/SelectDataToExport";
import CustomDropdown from "../../../../../CustomDropdown/CustomDropdown";

const RulesFilterAvanced = () => {
  const [filterName, setFilterName] = useState("");
  const [promptInput, setPromptInput] = useState("");
  const [conditions, setConditions] = useState([
    { id: 1, prompt: "Condición 1", selected: true },
    { id: 2, prompt: "Condición 2", selected: true },
    { id: 3, prompt: "Condición 3", selected: true },
    { id: 4, prompt: "Condición 4", selected: true },
  ]);
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
    info8: false,
    info9: false,
  });
  const [aplicationOffsetTime, setAplicationOffsetTime] = useState("");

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

  const handleSetShowContent = (infoNumber) => {
    setShowContent({ ...showContent, [infoNumber]: !showContent[infoNumber] });
    // handleConfigurationChange("showContentSelectInfoToProcess", {
    //   ...showContent,
    //   [infoNumber]: !showContent[infoNumber],
    // });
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
      <CustomAutomationsWrapper
        Icon={<SelectMultiple />}
        showContent={showContent.info9}
        minWidth={39}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() => handleSetShowContent("info9")}
        >
          {/* <GrayChevron /> */}
          <div className={styles.infoContainer}>
            <div>Selección de datos a exportar</div>
            <span>Selecciona las variables identificadas</span>
          </div>
        </div>
        <div
          className={`${styles.contentContainer} ${
            showContent.info9 ? styles.active : styles.disabled
          }`}
        >
          <SelectDataToExport />
        </div>
      </CustomAutomationsWrapper>

      <CustomAutomationsWrapper
        Icon={<WhiteClock />}
        showContent={showContent.info8}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() => handleSetShowContent("info8")}
        >
          <div className={styles.infoContainer}>
            <div>
              Selecciona el offset de tiempo que se aplicará a la acción
            </div>
            <span>
              Sin no se marca esta opción se ejecutara siempre y de forma
              inmediata
            </span>
          </div>

          {/* <OptionsSwitchComponent
                border={"none"}
                marginLeft={"auto"}
                isChecked={configuration?.actionFrequency || false}
                setIsChecked={(value) =>
                  handleConfigurationChange("actionFrequency", value)
                }
              /> */}
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
        >
          <CustomDropdown
            options={[
              "Inmediatamente",
              "5 Minutos",
              "10 Minutos",
              "30 Minutos",
              "1 Hora",
              "3 Horas",
              "6  Horas",
              "12 Horas",
              "1 Día",
            ]}
            selectedOption={aplicationOffsetTime}
            height="31px"
            textStyles={{
              fontWeight: 300,
              color: "#1E0045",
              fontSize: "13px",
              marginLeft: "6px",
              userSelect: "none",
            }}
            setSelectedOption={(selected) =>
              // handleConfigurationChange("selectedActionFrequency", selected)
              setAplicationOffsetTime(selected)
            }
          />
        </div>
      </CustomAutomationsWrapper>
    </div>
  );
};

export default RulesFilterAvanced;
