import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React from "react";
import styles from "./LogoSelector.module.css";
import facturaGPT from "../../assets/FacturaLogoIconGreen.svg";
import Button from "../Button/Button";
import DeleteButton from "../DeleteButton/DeleteButton";

const LogoSelector = ({
  logos = [],
  selectedLogo,
  onAddLogo,
  onDeleteLogo,
  onSelectLogo,
  fileInputRef,
  onFileChange,
  text,
  buttonDown = false,
  flexBetWeen,
  disabled
}) => {
  const [t] = useTranslation("Preview");
  const { user } = useSelector((state) => state.user)
  return (
    <div className={`${styles.labelLogoSelector} ${flexBetWeen && styles.flexBetWeen}`}>
      <div className={styles.row}>
        <p>{text}</p>
        {!buttonDown && <Button action={onAddLogo} type="white"headerStyle={{borderRadius:"999px"}} >{t('add')} {text}</Button>}
      </div>
      <div className={`${styles.logoCorporativo} ${text === t("signature") && styles.signatureMain}`}>
        {logos?.length === 0 && (
          <div className={styles.container}>
            <span>{t('notYetAddedLogo')}</span>
          </div>
        )}
        {logos?.map((logo) => ( text === t("signature") ? ( 
          <div className={styles.signatureContainer} key={logo.id}>
            <div className={styles.signatureContainerLeft}>
          {/* <input
            checked={selectedLogo === logo.id}
            onChange={() => onSelectLogo(logo.id)}
            type="radio"
            name="corporativeLogo"
            className={styles.radioInputLogoSelector}
          /> */}
      <img
src={logo.logo}
alt={t('corporateLogo')}
onError={(e) => {
  e.target.onerror = null; 
  e.target.src = facturaGPT;
}}
/>
<span style={{ maxWidth: "90%", display: "inline-block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={logo.name}>{logo.name}</span>
</div>
<div className={styles.delete} onClick={!disabled ? () => onDeleteLogo(logo.logo) : undefined}>
              -
            </div>
         
        </div>) 
          : (
          <div className={styles.container} key={logo.id}>
            <input
              checked={selectedLogo === logo.id}
              onChange={!disabled ? () => onSelectLogo(logo.id) : undefined}
              type="radio"
              name="corporativeLogo"
              className={styles.radioInputLogoSelector}
            />
        <img
  src={logo.logo}
  alt={t('corporateLogo')}
  onError={(e) => {
    e.target.onerror = null; 
    e.target.src = facturaGPT;
  }}
/>

            <div className={styles.delete} onClick={!disabled ? () => onDeleteLogo(logo.logo) : undefined}>
              -
            </div>
          </div>)
        ))}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: "none" }}
        accept="image/*"
        onChange={onFileChange}
      />
      {buttonDown && (
        <Button disabledOption={disabled} type="white" headerStyle={{ width: "100%" }} action={!disabled ? onAddLogo : undefined}>
          {t('addYour')} {text}
        </Button>
      )}
    </div>
  );
};

export default LogoSelector;
