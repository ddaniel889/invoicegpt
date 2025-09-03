import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import diagonalArrow from "../../assets/diagonalArrow.svg";
import styles from "./FreeTrialButton.module.css";

const FreeTrialButton = () => {
  const { t } = useTranslation("Landing");

  const [primaryColor, setPrimaryColor] = useState(() => {
    return localStorage.getItem("primaryColor") || "#4DA387";
  });
  
  useEffect(() => {
    const primaryColor = localStorage.getItem("primaryColor");
  
      if(primaryColor){ 
        setPrimaryColor(primaryColor);
      }else{
        setPrimaryColor("#10a37f");
      }      
  }, [ localStorage.getItem("primaryColor")]);
  return (
    <a href="/freetrial" className={styles.startButton} style={{backgroundColor:primaryColor}}>
      {t("tryFree")} <img src={diagonalArrow} />
    </a>
  );
};

export default FreeTrialButton;
