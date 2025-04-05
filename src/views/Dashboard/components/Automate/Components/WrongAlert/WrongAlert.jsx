import React from "react";
import { ReactComponent as WrongAlertIcon } from "../../../../assets/WrongAlert.svg";
import styles from "./WrongAlert.module.css";

const WrongAlert = ({ message, addConnection, customCss }) => {
  return (
    <div className={styles.wrongAlert} style={customCss}>
      <div className={styles.leftSide}></div>
      <div className={styles.iconContainer}>
        <WrongAlertIcon className={styles.icon} />
      </div>
      <div className={styles.messageContainer}>
        <span className={styles.message}>
          {message} {addConnection && <Link>{addConnection}</Link>}
        </span>
      </div>
    </div>
  );
};

export default WrongAlert;
