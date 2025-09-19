import { useTranslation } from "react-i18next";
import React from "react";
import styles from "./FlowSection.module.css";
import { ReactComponent as IntegrationIcon } from "../../../assets/IntegrationIcon.svg";
import { ReactComponent as InteractionIcon } from "../../../assets/InteractionIcon.svg";
import { ReactComponent as RecognitionIcon } from "../../../assets/RecognitionIcon.svg";
import { ReactComponent as StructuringIcon } from "../../../assets/StructuringIcon.svg";

const FlowSection = ({primaryColor}) => {
  const { t } = useTranslation("Landing"); 

  const steps = [
    {
      icon: <IntegrationIcon className={styles.icon} />,
      title: t("integration"),
      description: t("setUpYourAccounts"),
    },
    {
      icon: <RecognitionIcon className={styles.icon} />,
      title: t("recognition"),
      description: t("extractRelevantInformation"),
    },
    {
      icon: <StructuringIcon className={styles.icon} />,
      title: t("structuring"), 
      description: t("sortAndClasifyVariables"),
    },
    {
      icon: <InteractionIcon className={styles.icon} />,
      title: t("interaction"), 
      description: t("drawInformesConclusions"),
    },
  ];

  return (
    <div className={styles.stepsContainer}>
      {steps.map((step, index) => (
        <div key={index} className={styles.steps} >
          <div className={styles.iconContainer} style={{background:primaryColor}}>{step.icon}</div>
          <h3 style={{color:primaryColor}}>{step.title}</h3>
 
          <h2 
          className={styles.subtitle}
          style={{ fontSize: "17px" }}
          >
            {step.description}
            </h2>
        </div>
      ))}
    </div>
  );
};

export default FlowSection;
