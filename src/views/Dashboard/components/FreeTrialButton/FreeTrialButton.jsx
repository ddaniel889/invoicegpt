import React from "react";
import styles from "./FreeTrialButton.module.css";
import diagonalArrow from "../../assets/diagonalArrow.svg";
import { useTranslation } from "react-i18next";

const FreeTrialButton = () => {
  const { t } = useTranslation("navBarHeader");
  return (
    <a href="/freetrial" className={styles.startButton}>
      {t("tryFree")} <img src={diagonalArrow} />
    </a>
  );
};

export default FreeTrialButton;
