import React, { useEffect, useState } from "react";
import styles from "./Packs.module.css";
import Reviews from "../../components/Reviews/Reviews";
import { useTranslation } from "react-i18next";
import LinesLandingSection from "../../components/LinesLandingSection/LinesLandingSection";
import FlowSection from "../../components/FlowSection/FlowSection";
import SubtitleTemplate from "../../components/SubtitleTemplate/SubtitleTemplate";

const Packs = () => {
  const { t } = useTranslation("Landing");

  const steps = [
    {
      step: t("step1"),
      title: t("step1Title"),
      description: t("step1Description"),
    },
    {
      step: t("step2"),
      title: t("step2Title"),
      description: t("step2Description"),
    },
    {
      step: t("step3"),
      title: t("step3Title"),
      description: t("step3Description"),
    },
  ];


  return (
    <div className={styles.packsContainer}>
      <div className={styles.stepsContainer} id="facturation">
        <section className={`${styles.wrapper} section`}>
          <div className={styles.stepContainer}>
            <div>
              <h2>{t("packsTitle")}</h2>
              <h3>{t("helpYou")}</h3>
            </div>
            <div className={styles.stepsContent}>
              {steps.map((step, index) => (
                <div key={index} className={styles.card}>
                  <p className={styles.step}>{step.step}</p>
                  <h4 className={styles.title}>{step.title}</h4>
                  <SubtitleTemplate text={step.description} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <LinesLandingSection />
      </div>

    

      <section className="section"	>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div className={styles.extensionsTitle}>
            <h2>{t("programsTitle")}</h2>
          </div>
          <div>
            <SubtitleTemplate
              text={t("programsDescription")}
              stylesProp={{ padding: "0 20px" }}
            />
        </div>
          <FlowSection />
        </div>
      </section>
      <Reviews />
    </div>
  );
};

export default Packs;
