import React from "react";
import styles from "./CorporativeModalText.module.css";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
const CorporativeModalText = ({ title, message, setState,action,setAction }) => {
  const close = () => {
    setState(false);
  };
  return (
    <div>
      <ModalBlackBgTemplate
        close={close}
        customStyle={{
          maxHeight: "fit-content",
          minHeight: "fit-content",
          width: "600px",
        }}
      >
        <HeaderCard title={title} setState={setState}>
            {action && (

          <Button action={() => setAction(true)}>Confirmar</Button>
            )}
        </HeaderCard>
        <div className={styles.CorporativeModalText}>{message}</div>
      </ModalBlackBgTemplate>
    </div>
  );
};

export default CorporativeModalText;
