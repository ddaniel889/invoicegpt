import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {ReactComponent as Logo} from "../../assets/FacturaLogoIconGreen.svg";
import { ReactComponent as SeeVideoIcon } from "../../assets/PlayIcon.svg";
import starIcon from "../../assets/starGroup.svg";
import FreeTrialButton from "../FreeTrialButton/FreeTrialButton";
import SubtitleTemplate from "../SubtitleTemplate/SubtitleTemplate";
import styles from "./NavHeader.module.css";
import StartIcon from "./StartIcon"; // Ruta correcta al nuevo componente


const NavHeader = ({logo, primaryColor}) => {
  const { t } = useTranslation("Landing");

  const handleScrollToFacturation = () => {
    const facturationElement = document.getElementById("facturation");
    if (facturationElement) {
      const rect = facturationElement.getBoundingClientRect();
      const offsetTop =
        rect.top +
        window.pageYOffset -
        (window.innerHeight / 2 - rect.height / 2);

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") {
        setIsVideoOpen(false);
      }
    };

    if (isVideoOpen) {
      document.addEventListener("keydown", handleEscKey);
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isVideoOpen]);

  const handleClosePopup = () => {
    setIsVideoOpen(false);
  };

  const [idVariant, setIdVariant] = useState(() => {
    return localStorage.getItem("translationId") || "Factura";
  });
  // const [primaryColor, setPrimaryColor] = useState(() => {
  //   return localStorage.getItem("primaryColor") || "#4DA387";
  // });
  
  useEffect(() => {
    const translationId = localStorage.getItem("translationId");
    // const primaryColor = localStorage.getItem("primaryColor");
    if (translationId !== idVariant) {
      if(translationId){
        setIdVariant(translationId);
        // setPrimaryColor(primaryColor);
      }
    }
  }, [ localStorage.getItem("translationId")]);
  

function darken(color, factor) {
  const hex = color.replace("#", "");
  const r = Math.max(0, parseInt(hex.substr(0, 2), 16) * (1 - factor));
  const g = Math.max(0, parseInt(hex.substr(2, 2), 16) * (1 - factor));
  const b = Math.max(0, parseInt(hex.substr(4, 2), 16) * (1 - factor));
  return `#${[r, g, b]
    .map((x) => Math.round(x).toString(16).padStart(2, "0"))
    .join("")}`;
}
  return (
    <div className={styles.navHeaderContainer}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          marginTop: "35px",
        }}
      >
        <div >
          {logo ? (
            <div className={styles.logoSvg}>{logo}</div>
          ) : (
            <Logo className={styles.logo} />
          )}
        </div>
        <div className={styles.navHeaderSubtitle}>
        
        
          <span
            className={styles.factura}
            style={
              primaryColor
                ? {
                    '--primary-color-start': primaryColor,
                    '--primary-color-end': primaryColor, // opcional: color más oscuro para el final
                  }
                : {}
            }
          >
            {idVariant === "Factura" ? idVariant : idVariant?.slice(0, -3)}
          </span>
         <span
            className={styles.gpt}
            style={
              primaryColor
                ? {
                    '--gpt-color-start': primaryColor,
                    '--gpt-color-end': primaryColor, // más oscuro para contraste
                  }
                : {}
            }
          >
            GPT
          </span>
        </div>
      </div>
     <div className={`${styles.iconfloat} ${styles.starIconR}`}>
        <StartIcon primaryColor={primaryColor} />
      </div>
      {/* <img
        src={starIcon}
        className={`${styles.iconfloat} ${styles.starIconR} `}
      /> */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <SubtitleTemplate
          text={t("description")}
          stylesProp={{ padding: "0 20px" }}
        />
        <div className={styles.navButtons}>
          <FreeTrialButton/>
          <button
            onClick={() =>setIsVideoOpen(true)}
            className={styles.button}
          >
            <SeeVideoIcon/>
            {t("seeVideo")} 
          </button>
        </div>
       <div
          className={styles.navHeaderTitle}
          style={
            primaryColor
              ? {
                  '--primary-color-start': primaryColor,
                  '--primary-color-end': darken(primaryColor, 0.3),
                }
              : {}
          }
        >
          {t("3millionDocuments")}
        </div>
      </div>

      {isVideoOpen && (
        <div className={styles.videoPopupOverlay} onClick={handleClosePopup}>
          <div
            className={styles.videoPopupContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeButton} onClick={handleClosePopup}>
              ×
            </button>
            <div className={styles.videoWrapper}>
              <video
                controls
                autoPlay
                className={styles.video}
                src={"./assets/video.mp4"}
              >
                {t('yourBrowserNotSupportVideo')}
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavHeader;
