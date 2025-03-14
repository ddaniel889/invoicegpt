import React from "react";
import styles from "./CancelDocument.module.css";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import wolters from "../../assets/wolters-icon.svg";

const CancelDocument = ({ setCancelDocument }) => {
  const close = () => {
    setCancelDocument(false);
  };
  const documents = [
    { img: wolters, state: "Anulado" },
    { img: wolters, state: "Anulado" },
  ];
  return (
    <div>
      {" "}
      <div>
        <ModalBlackBgTemplate close={close}>
          <HeaderCard title={"Documento Anulado"} setState={setCancelDocument}>
            <Button action={() => setCancelDocument(false)}>Aceptar</Button>
          </HeaderCard>
          <div className={styles.cancelledDocuments}>
            <div className={styles.documents}>
              {documents.map((document) => (
                <div className={styles.document}>
                  <img src={document.img} alt="" />
                  {document.state}
                </div>
              ))}
            </div>
            <div className={styles.errors}>
              <p>Errores: </p>
              <span>Sin Errores</span>
            </div>
          </div>
        </ModalBlackBgTemplate>
      </div>
    </div>
  );
};

export default CancelDocument;
