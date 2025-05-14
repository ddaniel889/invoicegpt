import React from "react";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../../HeaderCard/HeaderCard";
import styles from './SeeBill.module.css';
import { useTranslation } from "react-i18next";
import useCloseOnEsc from "../../../../../utils/useClose";
import Button from "../../Button/Button";

const SeeBill = ({ pdfUrl, file, setSeeBill ,setMailModal}) => {
  const { t } = useTranslation("navbarAdmin");

  const close = () => {
    setSeeBill(false);
  };

  const getPdfSrc = () => {
    if (file) return `${URL.createObjectURL(file)}#toolbar=0`;
    if (pdfUrl) return `${pdfUrl}#toolbar=0`;
    return null;
  };
const onClose=() => {
  setSeeBill(false)
}
  const pdfSrc = getPdfSrc();
  useCloseOnEsc(onClose);
  return (
    <ModalBlackBgTemplate
      close={close}
      customStyle={{
        maxHeight: "fit-content",
        minHeight: "fit-content",
        width: "70vw",
      }}
    >
      <HeaderCard title={t('preview')} setState={setSeeBill}>

        <Button action={() => setMailModal(true)}>
          {t('sendByEmail')}
        </Button>
      </HeaderCard>

      <div className={styles.BeforeApproving}>
        {pdfSrc ? (
          <embed
          src={`${pdfSrc}#zoom=20`}
            type="application/pdf"
            width="100%"
          />
        ) : (
          <div style={{ textAlign: "center", padding: "20px" }}>
            {t('noFileToView')}
          </div>
        )}
      </div>
    </ModalBlackBgTemplate>
  );
};

export default SeeBill;
