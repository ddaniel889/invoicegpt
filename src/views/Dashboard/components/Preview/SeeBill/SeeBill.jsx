import React from "react";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../../HeaderCard/HeaderCard";
import Button from "../../Button/Button";
import styles from './SeeBill.module.css';

const SeeBill = ({ pdfUrl, file, setSeeBill }) => {
  const close = () => {
    setSeeBill(false);
  };

  const getPdfSrc = () => {
    if (file) return `${URL.createObjectURL(file)}#toolbar=0`;
    if (pdfUrl) return `${pdfUrl}#toolbar=0`;
    return null;
  };

  const pdfSrc = getPdfSrc();

  return (
    <ModalBlackBgTemplate
      close={close}
      customStyle={{
        maxHeight: "fit-content",
        minHeight: "fit-content",
        width: "70vw",
      }}
    >
      <HeaderCard title={"Preview"} />

      <div className={styles.BeforeApproving}>
        {pdfSrc ? (
          <embed
            src={pdfSrc}
            type="application/pdf"
            height="400px"
            width="100%"
          />
        ) : (
          <div style={{ textAlign: "center", padding: "20px" }}>
            No hay archivo para visualizar.
          </div>
        )}
      </div>
    </ModalBlackBgTemplate>
  );
};

export default SeeBill;
