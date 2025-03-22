import React, { useEffect, useState } from "react";
import starIcon from "../../assets/starGroup.svg";
import logo from "../../assets/FacturaLogoIconGreen.svg";
import styles from "./NavHeader.module.css";
// import ArrowDown from "../../assets/ArrowDown.svg";

import { useTranslation } from "react-i18next";
import FreeTrialButton from "../FreeTrialButton/FreeTrialButton";
import SubtitleTemplate from "../SubtitleTemplate/SubtitleTemplate";

// import videoSource from '../../assets/video_home.mp4';  // Importar el video

const NavHeader = () => {
  const { t } = useTranslation("navBarHeader");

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
        <img src={logo} alt="FacturaGPT Logo" className={styles.logo} />
        <div className={styles.navHeaderTitle}>{t("publicity")}</div>
        <div className={styles.navHeaderSubtitle}>
          <span className={styles.factura}>Factura</span>
          <span className={styles.gpt}>GPT</span>
        </div>
      </div>
      <img
        src={starIcon}
        className={`${styles.iconfloat} ${styles.starIconR} `}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          // justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <SubtitleTemplate
          text={t("description")}
          stylesProp={{ padding: "0 20px" }}
        />
        {/* <span className={styles.navHeaderDescription}>{t("description")}</span> */}
        {/* <FreeTrialButton /> */}
        <div className={styles.navButtons}>
          <FreeTrialButton />
          <button
            onClick={() => setIsVideoOpen(true)}
            className={styles.button}
          >
            Ver vídeo
          </button>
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
              >
                {/* <source src={videoSource} /> */}
                Tu navegador no soporta el elemento de video.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavHeader;
