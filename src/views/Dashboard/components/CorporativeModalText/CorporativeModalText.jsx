import React from "react";
import styles from "./CorporativeModalText.module.css";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { useTranslation } from "react-i18next";
import facturaGPT from "../../assets/FacturaGPTBlack.svg";
import circleLock from "../../assets/circleLock.svg"
const CorporativeModalText = ({ title, message, setState,action,setAction }) => {
  const { t } = useTranslation("navbarAdmin");

  const close = () => {
    setState(false);
  };
  return (
    <div>
      <ModalBlackBgTemplate
        close={close}
        customStyle={{
          // maxHeight: "fit-content",
          minHeight: "fit-content",
          width: "40%",
          height:"60%",
          padding:"2% 0 2% 0"
        }}
      >
        <HeaderCard title={title} setState={setState}>
          
        </HeaderCard>
        <div className={styles.modalContainer}>
        <div className={styles.CorporativeModalText}>
          <div className={styles.circleIcon}>
          <img src={circleLock} alt="Icon" />
          </div>

        <div className={styles.textContainer}>
          {t('AreYouSureYouWantToLogOut?')}
          <p>{t('YouWillNeedToLogInAgainToContinue.')}</p>
          </div>
          {action && (
<Button headerStyle={{width:"90%"}} action={() => setAction(true)}>{t('confirm')}</Button>
  )}
  {action && (
<Button headerStyle={{background:"white", color:'#595959',width:"90%",}} action={() => setState(false)}>{t('cancel')}</Button>
  )}


          </div>
          </div>
          <div className={styles.iconContainer}>
          <img src={facturaGPT} alt="Icon" />
          </div>
          
      </ModalBlackBgTemplate>
    </div>
  );
};

export default CorporativeModalText;
