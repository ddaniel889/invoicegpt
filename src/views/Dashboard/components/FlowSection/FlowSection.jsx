import React from "react";
import styles from "./FlowSection.module.css";
import { ReactComponent as EntradaIcon } from "../../assets/entradaIcon.svg";
import { ReactComponent as EstructuracionIcon } from "../../assets/estructuracionIcon.svg";
import { ReactComponent as SalidaIcon } from "../../assets/salidaIcon.svg";
import SubtitleTemplate from "../SubtitleTemplate/SubtitleTemplate";
import { useTranslation } from "react-i18next";

const FlowSection = () => {
  const { t } = useTranslation("packs"); // ✅ Ahora está dentro del componente

  const steps = [
    {
      icon: <EntradaIcon className={styles.icon} />,
      title: t("steps1Programs"),
      description: t("steps1ProgramsDesc"),
    },
    {
      icon: <EstructuracionIcon className={styles.icon} />,
      title: t("steps2Structuring"), // ✅ Traducción agregada
      description: t("steps2StructuringDesc"),
    },
    {
      icon: <SalidaIcon className={styles.icon} />,
      title: t("steps3Output"), // ✅ Traducción agregada
      description: t("steps3OutputDesc"),
    },
  ];

  return (
    <div className={styles.stepsContainer}>
      {steps.map((step, index) => (
        <div key={index} className={styles.steps}>
          <div className={styles.iconContainer}>{step.icon}</div>
          <h3>{step.title}</h3>
          <SubtitleTemplate
            text={step.description}
            stylesProp={{ fontSize: "17px" }}
          />
        </div>
      ))}
    </div>
  );
};

export default FlowSection;
