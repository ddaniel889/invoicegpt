import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./Transactions.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as HouseIcon } from "../../../assets/HouseIcon.svg";
import { ReactComponent as RocketIcon } from "../../../assets/rocketIcon.svg";
import { ReactComponent as ArrowRightText } from "../../../assets/arrowRightText.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as PenIconOutline } from "../../../assets/PenIconOutlineGray.svg";
import { ReactComponent as TransactionsGreenIcon } from "../../../assets/TransactionsGreenIcon.svg";

import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";
import { useTranslation } from "react-i18next";

const Transactions = ({setSelectedCategory}) => {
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
        title={t('transactions')}
        description={t('transactionsDesc')}
        Icon={TransactionsGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              {t('invoiceManagement')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
       {t('createATransaction')}
          <div style={{ margin: "20px auto", width: "fit-content" }}>
                <PenIconOutline />
              </div>
            </div>
            {t('configureinvoiceLocation')}
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              {t('queriesTransaction')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             {t('analyzeTransactions')}
             
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t('documentApproval')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
                {t('documentAprovalDesc')}
                <ul>
                    <li>{t('documentAprovalList1')}</li>
                    <li>{t('documentAprovalList2')}</li>
                    <li>{t('documentAprovalList3')}</li>
                </ul>

            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t('transactionStatuses')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
        {t('documentsImpacts')}
             <ul>
                <li>{t("documentsImpactsList1")}</li>
                <li>{t("documentsImpactsList2")}</li>
                <li>{t("documentsImpactsList3")}</li>
                <li>{t("documentsImpactsList4")}</li>
                <li>{t("documentsImpactsList5")}</li>
                <li>{t("documentsImpactsList6")}</li>
             </ul>
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              {t('paymentAutomation')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
                {t('paymentAutomationDesc')}
              <ol>
                <li>{t('paymentAutomationDescList1')}</li>
                <div style={{ margin: "20px auto", width: "fit-content" }}>
                <ConectionsGrayIcon />
              </div>
                <li>{t('paymentAutomationDescList2')}</li>
                <li>{t('paymentAutomationDescList3')}
                    <ul>
                        <li>{t('paymentAutomationDescList4')}</li>
                        <li>{t('paymentAutomationDescList5')}</li>
                    </ul>
                </li>
                <li>{t('paymentAutomationDescList6')}</li>
                <li>{t('paymentAutomationDescList7')}</li>
              </ol>
              <br />
              <br />
              {t('paymentAutomationDescList8')}
             
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} // Establecer el índice correspondiente
            >
              {t('stripeRefunds')} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
             {t('facturagptWillAllowAutomatedInvoice')}
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default Transactions;
