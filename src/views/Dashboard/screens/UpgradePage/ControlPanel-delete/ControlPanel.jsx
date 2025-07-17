import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./ControlPanel.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as DotsNotification } from "../../../assets/DotsNotificationGray.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ControlPanelGreenIcon } from "../../../assets/ControlPanelGreenIcon.svg";
import { useTranslation } from "react-i18next";

const ControlPanel = ({setSelectedCategory}) => {
  const { t } = useTranslation("helpPage");

  const [activeArticles, setActiveArticles] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
  });

  const handleClick = (index) => {
    setActiveArticles((prevState) => ({
      ...prevState,
      [index]: !prevState[index], 
    }));
  };

  return (
    <div>
      <TemplateArticleHelp
        title={t('controlPanel')}
        description={t('controlPanelDesc')}
        Icon={ControlPanelGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} 
            >
              {t('kpiMonitoring')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
              <ul>
                <li>
                  {t('kpiMonitoringList1')}
                </li>
                <li>{t('kpiMonitoringList2')}</li>
              </ul>
              <div style={{ margin: "20px auto", width: "fit-content" }}>
                  <DotsNotification />
                </div>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} 
            >
              {t('incomeExpenses')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
            {t('incomeExpensesDec')}
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} 
            >
              {t('timeTrackingManagement')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
            {t('timeTrackingManagementDesc')}
            <div style={{ margin: "20px auto", width: "fit-content" }}>
                  <ConectionsGrayIcon />
                </div>
            </div>
          </div>
        
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default ControlPanel;
