import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./ContactManagement.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";
import { useTranslation } from "react-i18next";

const ContactManagement = ({setSelectedCategory}) => {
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
        title={t('contactManagement')}
        description={t('contactManagementDesc')}
        Icon={ContactsGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              {t('contactRegistrationControl')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              <ul>
                <li>
                  {t('addContacts')}
                </li>

                <li>
                  {t('editInformation')}
                </li>
                <li>
                  {t('facturagptDetectsDuplicates')}
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              {t('importContacts')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             {t('importContactsDesc')}
              <ul>
                <li>
                 {t('importcontactsList1')}
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <DownloadButtonIcon />
              </div>
              <ul>
                <li>
                 {t('importcontactsList2')}
                </li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t('settingsParameters')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              {t('configurationOptions')}
              <ul>
                <li>
                {t('configurationOptionsList1')}
                </li>
                <li>
                {t('configurationOptionsList2')}
                </li>
                <li>
                {t('configurationOptionsList3')}
                </li>
              </ul>
              <br />
              <br />
              {t('configurationOptionsList4')}
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t('exportContacts')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              {t('exportYourList')}
              <ul>
                <li>{t('exportToSpreadsheet')}</li>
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
                {t('contactManagementExport')} <DownloadButtonIcon /> &gt; {t('export')}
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
          {t('historyTraceabilityDesc')}
              <ul>
                <li>{t('historyTraceabilityList1')}</li>
                <li>{t('historyTraceabilityList2')}</li>
                <li>{t('historyTraceabilityList3')}</li>
                <li>{t('historyTraceabilityList4')}</li>
              </ul>
              <br />
              <br />
              {t('historyTraceabilityList5')}
             
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default ContactManagement;
