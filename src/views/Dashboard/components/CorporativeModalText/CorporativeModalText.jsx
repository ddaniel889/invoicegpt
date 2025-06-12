import React from "react";
import styles from "./CorporativeModalText.module.css";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { useTranslation } from "react-i18next";
import facturaGPT from "../../assets/FacturaGPTBlack.svg";
import circleLock from "../../assets/circleLock.svg"
const CorporativeModalText = ({ title, message, setState,action,setAction,father }) => {
  const { t } = useTranslation("navbarAdmin");

  const close = () => {
    setState(false);
  };
  return (
    <div style={{
      zIndex:"9099",
      position:"absolute"
    }}>
      <ModalBlackBgTemplate
        close={close}
        customStyle={father === "logout" ? {
          // maxHeight: "fit-content",
          minHeight: "fit-content",
          width: "40%",
          maxWidth: "400px",
          // padding:"2% 0 2% 0"
        }: {
          // maxHeight: "fit-content",
          minHeight: "fit-content",
          width: "40%",
          height:"20%",
          zIndex:""
          // padding:"2% 0 2% 0"
        }}
      >

        <div className={styles.modalAndHeaderContainer} style={{padding: father == "logout" && "0 0 8px 0"}} >
        <HeaderCard title={title} setState={setState}>

        </HeaderCard>
        {father !== 'logout' &&
         <div className={styles.textContainerGeneral}>

          <p>{message}</p>
          </div>}
        {father === 'logout' &&
        <div className={styles.modalContainer}>
        <div className={styles.CorporativeModalText}>
        {father === 'logout' &&  <div>
          <img src={circleLock} alt="Icon" />
          </div>}

          {father === 'logout' &&
        <div className={styles.textContainer}>
          {t('AreYouSureYouWantToLogOut?')}
          <p>{t('YouWillNeedToLogInAgainToContinue.')}</p>
          </div>}
          {action && (
<Button headerStyle={{width:"90%"}} action={() => setAction(true)}>{t('confirm')}</Button>
  )}
  {action && (
<Button headerStyle={{background:"var(--white-background)", color:'var(--595959-color)',width:"90%",}} action={() => setState(false)}>{t('cancel')}</Button>
  )}


          </div>
          </div>}
           {father === 'logout' &&
          <div className={styles.iconContainer}>
          <img src={facturaGPT} alt="Icon" />
          </div>}
          </div>
      </ModalBlackBgTemplate>
    </div>
  );
};

export default CorporativeModalText;
