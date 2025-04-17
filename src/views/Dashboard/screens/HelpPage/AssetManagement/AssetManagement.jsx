import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./AssetManagement.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as AssetsGreenIcon } from "../../../assets/AssetsGreenIcon.svg";

import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";
import { useTranslation } from "react-i18next";

const AssetManagement = ({setSelectedCategory}) => {
  const { t } = useTranslation("helpPage");

  // Inicializa todos los artículos como visibles (true)
  const [activeArticles, setActiveArticles] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
  });

  // Función para manejar el clic en los títulos
  const handleClick = (index) => {
    setActiveArticles((prevState) => ({
      ...prevState,
      [index]: !prevState[index], // Cambia el estado de visibilidad
    }));
  };

  return (
    <div>
      <TemplateArticleHelp
        title={t('assetManagement')}
        description={t('assetManagementDesc')}
        Icon={AssetsGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              {t('assetRegistrationControl')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
          {t('assetManagementList1')}
          <br />
          {t('assetManagementList2')}
          <br />
          {t('assetManagementList3')}
          <br />
          {t('assetManagementList4')}
          <br />
          {t('assetManagementList5')}
          <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              {t('discountsTaxes')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             {t('discountsTaxesDesc')}
             
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t('customSettings')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
                <ul>
                    <li>{t('customSettingsList1')}</li>
                    <li>{t('customSettingsList2')}</li>
                    <li>{t('customSettingsList3')}</li>
                    <li>{t('customSettingsList4')}</li>
                </ul>

            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t('exportAssets')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              {t('exportAssetsDesc')}
              <ul>
                <li>{t('exportAssetslist')}</li>
              </ul>
              <div
                style={{
                  margin: "20px auto", 
                  width: "fit-content",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {t('contactManagement')} &gt; <DownloadButtonIcon /> &gt; {t('export')}
              </div>
              <div
                style={{
                  margin: "20px auto",
                  width: "fit-content",
                  color: "#B4B1B1",
                }}
              >
                {t('orFrom')}
              </div>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                {t('settingDataControl')}
              </div>
              <ul>
                <li>
                  {t('automateYourContactList')}
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
              <ul>
                <li>
                  {t('advancedContact')}
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <FilterIconBars />
              </div>
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              {t('historyTraceability')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
          {t('historyTraceabilityDesc2')}
              <ul>
                <li>{t('historyTraceabilityDesc2List1')}</li>
                <li>{t('historyTraceabilityDesc2List2')}</li>
                <li>{t('historyTraceabilityDesc2List3')}</li>
                <li>{t('historyTraceabilityDesc2List4')}</li>
              </ul>
              <br />
              <br />
              {t('historyTraceabilityDesc2List5')}
             
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default AssetManagement;
