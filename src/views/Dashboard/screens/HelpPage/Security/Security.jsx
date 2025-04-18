import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./Security.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as SecurityGreenIcon } from "../../../assets/SecurityGreenIcon.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { useTranslation } from "react-i18next";

const Security = ({ setSelectedCategory }) => {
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
        title={t("security")}
        description={t("securityDesc")}
        Icon={SecurityGreenIcon}
        setSelectedCategory={setSelectedCategory}
      >
        <div className={styles.articlesContent}>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(1)} // Establecer el índice correspondiente
            >
              {t("documentCustody")} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[1] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              {t("documentCustodyDesc")}
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} // Establecer el índice correspondiente
            >
              {t("deleteAccount")} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              <BlackWarningIcon /> {t("deleteAccountWarning")}
              <ol>
                <li>{t("deleteAccountList1")}</li>
                <li>{t("deleteAccountList2")}</li>
                <li>{t("deleteAccountList3")}</li>
              </ol>
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} // Establecer el índice correspondiente
            >
              {t("passwordRecovery")} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", // Ajuste de altura
                overflow: "hidden", // Evitar que el contenido desborde
              }}
            >
              {t("stepsToRecoveryPassword")}
              <br />
              <br />
              <ol>
                <li>{t("stepsToRecoveryPasswordList1")}</li>
                <li>{t("stepsToRecoveryPasswordList2")}</li>
                <li>{t("stepsToRecoveryPasswordList3")}</li>
                <li>{t("stepsToRecoveryPasswordList4")}</li>
                <li>{t("stepsToRecoveryPasswordList5")}</li>
                <li>{t("stepsToRecoveryPasswordList6")}</li>
              </ol>
              <br />
              <br />
              {t("codeRecoveryPassword")}
            </div>
          </div>
        </div>
      </TemplateArticleHelp>
    </div>
  );
};

export default Security;
