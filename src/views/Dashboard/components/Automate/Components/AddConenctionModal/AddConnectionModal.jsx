import React from "react";
import Header from "./components/Header";
import styles from "./addConnection.module.css";
import HeaderCard from "../../../HeaderCard/HeaderCard";
import { useTranslation } from "react-i18next";
const AddConnectionModal = ({
  children,
  type,
  icon,
  close,
  headerColor,
  IconHeader,
  customCss,
  customCssChildernContent,
  showTitle = true,
}) => {
  const {t} = useTranslation('Preview')
  return (
    <div
      onClick={close}
      className={customCss ? styles.containerCustom : styles.container}
    >
      <div onClick={(e) => e.stopPropagation()} className={styles.content}>
      
        {showTitle && (
          <HeaderCard
            title={
              <div
                className={styles.title}
                style={customCss && { fontSize: "16px" }}
              >
                {t('addConnectionWith')} {type}
                {IconHeader && (
                  <div className={styles.iconTitle}>{IconHeader}</div>
                )}
              </div>
            }
            setState={close}
          />
        )}
        <div className={styles.children_content} style={customCssChildernContent}>{children}</div>
      </div>
    </div>
  );
};

export default AddConnectionModal;
