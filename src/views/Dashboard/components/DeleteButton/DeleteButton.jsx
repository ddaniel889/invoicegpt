import React from "react";
import minus from "../../assets/minus.svg";
import styles from "./DeleteButton.module.css";
const DeleteButton = ({ action, CustonIcon, type,disabled, customIconStyles,customStyleAssetLine }) => {
  return CustonIcon ? (
    <div className={styles.deleteContainer} onClick={action} style={{
      background: type == "black" && "black",
      ...customIconStyles
    }}>
      <CustonIcon alt="Icon" style={{ width: "10px", height: "10px" }} />
    </div>
  ) : (
    <img
      src={minus}
      alt="Icon"
      className={`${styles.delete} ${disabled && styles.disabled}`}
      style={{
        background: type == "black" && "black",  ...customStyleAssetLine
      }}
      onClick={(e) => action(e)}
    />
  );
};

export default DeleteButton;
