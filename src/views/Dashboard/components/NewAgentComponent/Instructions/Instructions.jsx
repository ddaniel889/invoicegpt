import React, { useState } from "react";
import styles from "../NewAgentComponent.module.css";
import { useTranslation } from "react-i18next";
import Button from "../../Button/Button";
import DeleteButton from "../../DeleteButton/DeleteButton";
import { ReactComponent as PromptsIcon } from "../../../assets/PromptsIcon.svg";
import { ReactComponent as YourPromptsIcon } from "../../../assets/YourPromptsIcon.svg";
const Instructions = ({
  localAgent,
  setLocalAgent,
  setTempInstruction,
  tempInstruction,
  handleEnterPress,
}) => {
  const [t] = useTranslation("ChatView");
  const [selectedType, setSelectedType] = useState("prompts");
  const [tempPromptInstructions, setTempPromptInstructions] = useState([]);
  const [maxCharacters,setMaxCharacters] = useState(2000)

  const handleDeleteInstruction = (indexToRemove) => {
    setLocalAgent((prev) => ({
      ...prev,
      instructions: prev.instructions.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handleTextareaKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (tempInstruction.trim()) {
        if (selectedType === "prompts") {
          setTempPromptInstructions((prev) => [
            ...prev,
            tempInstruction.trim(),
          ]);
          setTempInstruction("");
        }
        // Si quisieras agregar a yourPrompts directamente desde Enter:
        // else if (selectedType === "yourPrompts") {
        //   setLocalAgent((prev) => ({
        //     ...prev,
        //     instructions: [...prev.instructions, tempInstruction.trim()],
        //   }));
        //   setTempInstruction('');
        // }
      }
    }
  };

  const handleSavePrompt = () => {
    if (selectedType === "prompts") {
      setLocalAgent((prev) => ({
        ...prev,
        instructions: [...prev.instructions, ...tempPromptInstructions],
      }));
      setTempPromptInstructions([]);
    }
  };

  const defaultInstructions = [
    {
      title: t("summaryAgent"),
      actions: [],
    },
    {
      title: t("objectDetectionAgent"),
      actions: [],
    },
    {
      title: t("editorialAgent"),
      actions: [],
    },
    {
      title: t("transcriptionAgent"),
      actions: [],
    },
    {
      title: t("classificationAndLabelingAgent"),
      actions: [],
    },
    {
      title: t("referralAgent"),
      actions: [],
    },
    {
      title: t("imageGenerationAgent"),
      actions: [],
    },
  ];

  return (
    <div className={styles.newAgentSection}>
      <div className={styles.typesPrompts}>
        <div
          onClick={() => setSelectedType("prompts")}
          className={selectedType === "prompts" ? styles.selectedType : ""}
        >
          <PromptsIcon className={styles.PromptsIcon} />
          {t("prompts")}
        </div>

        <div
          onClick={() => setSelectedType("yourPrompts")}
          className={selectedType === "yourPrompts" ? styles.selectedType : ""}
        >
          <YourPromptsIcon />
          {t("yourPrompts")}
        </div>

        <div
          onClick={() => setSelectedType("default")}
          className={selectedType === "default" ? styles.selectedType : ""}
        >
          {t("default")}
        </div>
      </div>

      {selectedType === "default" && (
        <div
          className={`${styles.listAgents} ${styles.defaultInstructionsContainer}`}
        >
          {defaultInstructions.map((instruction) => (
            <Button
              action={() => {}}
              type="border"
              headerStyle={{
                borderRadius: "100px",
                // width: "fit-content",
                // fontSize: "12px",
                // padding: "5px",
                // fontWeight: 400,
              }}
            >
              {instruction.title}
            </Button>
          ))}
        </div>
      )}


{selectedType === 'yourPrompts' && (
        <div className={styles.listAgents}>
          {localAgent?.instructions?.map((agentType, index) => (
            <Button
              key={index}
              action={() => {}}
              type="border"
              headerStyle={{ borderRadius: "100px" }}
            >
              {agentType}
              <DeleteButton action={() => handleDeleteInstruction(index, 'yourPrompts')} />
            </Button>
          ))}
        </div>
      )}

      {selectedType === 'prompts' && (
        <div className={styles.listAgents}>
          {tempPromptInstructions.map((agentType, index) => (
            <Button
              key={index}
              action={() => {}}
              type="border"
              headerStyle={{ borderRadius: "100px" }}
            >
              {agentType}
              <DeleteButton action={() => handleDeleteInstruction(index, 'prompts')} />
            </Button>
          ))}
        </div>
      )}

      {/* <div className={styles.listAgents}>
        {localAgent?.instructions?.map((agentType, index) => (
          <Button
            key={index}
            action={() => {}}
            type="border"
            headerStyle={{
              borderRadius: "100px",
              // width: "fit-content",
              // fontSize: "12px",
              // padding: "5px",
              // fontWeight: 400,
            }}
          >
            {agentType}{" "}
            <DeleteButton action={() => handleDeleteInstruction(index)} />
          </Button>
        ))}
      </div> */}
      <div className={styles.instructionsContainer}>
      <textarea
  value={tempInstruction}
  name="description"
  onChange={(e) => {
    const newValue = e.target.value;
    if (newValue.length <= maxCharacters) {
      setTempInstruction(newValue);
    }
  }}
  onKeyDown={handleTextareaKeyDown}
  className={styles.textareaPrompt}
  placeholder={t("newCustomPrompt")}
/>
        <p>{t("whatDoesThisGpt")}</p>

        <div className={styles.footerInstructions}>
          <span>{tempInstruction?.length}/{maxCharacters}</span>
          <Button type="green">{t("generatePrompt")}</Button>
          <Button type="white"action={handleSavePrompt}>{t("savePrompt")}</Button>
        </div>
      </div>
    </div>
  );
};

export default Instructions;
