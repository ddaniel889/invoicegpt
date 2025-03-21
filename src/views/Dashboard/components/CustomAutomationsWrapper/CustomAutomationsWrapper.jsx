import React from "react";
import styles from "./CustomAutomationsWrapper.module.css";

const CustomAutomationsWrapper = ({
  color = "#233F39",
  Icon,
  children,
  showContent,
  minWidth,
}) => {
  console.log("showContent 000", showContent);
  return (
    <div className={`${styles.wrapper} ${showContent ? styles.open : ""}`}>
      <div
        style={{
          backgroundColor: color,
          width: showContent && "10px",
        }}
        className={styles.leftContainer}
      >
        {!showContent && Icon}
      </div>
      <div className={styles.rightContainer}>{children}</div>
    </div>
  );
};

export default CustomAutomationsWrapper;
