import React from "react";
import minus from "../../assets/minus.svg";
import styles from "./DeleteButton.module.css";
const DeleteButton = ({ action, CustonIcon }) => {
  return CustonIcon ? (
    <div className={styles.deleteContainer} onClick={action}>
      <CustonIcon alt="Icon" style={{ width: "10px", height: "10px" }} />
    </div>
  ) : (
    <img src={minus} alt="Icon" className={styles.delete} onClick={(e) => action(e)} />
  );
};

export default DeleteButton;
