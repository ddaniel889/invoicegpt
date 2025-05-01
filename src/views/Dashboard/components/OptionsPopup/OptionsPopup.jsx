import React from "react";
import styles from "./OptionsPopup.module.css";

const OptionsPopup = ({ options, close }) => {
  return (
    <>
      <div className={styles.bg} onClick={(e) => {
        e.stopPropagation()
        close(null)
      }}></div>
      <div className={styles.OptionsPopupContainer}>
        {options.map((option, index) => (
          <div key={index} onClick={option.onClick} className={option.askAi && styles.askAi}>
            {option.label}
          </div>
        ))}
      </div>
    </>
  );
};

export default OptionsPopup;
