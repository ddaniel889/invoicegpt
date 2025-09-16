import React from "react";
import styles from "./ModalBlackBgTemplate.module.css";

const ModalBlackBgTemplate = ({
  children,
  isAnimating,
  close,
  customStyle,
  cssToPanelAutomate,
  father,
  customZIndex,
  customStyleBg
}) => {
  const cssFrom = cssToPanelAutomate ? styles.cssToPanelAutomate : styles.modalBlackContent;
  return (
    <div
      className={styles.ModalBlackBgTemplate}
      style={{
        zIndex: father == "newContact" || father == "newAsset" ? "11" : customZIndex || "9"
      }}
    >
      <div className={styles.bgModalBlackBgTemplate} onClick={close} style={customStyleBg}></div>
      <div
        style={customStyle}
        className={`${cssFrom} ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
      >
        {children}
      </div>
    </div>
  );
};

export default ModalBlackBgTemplate;
