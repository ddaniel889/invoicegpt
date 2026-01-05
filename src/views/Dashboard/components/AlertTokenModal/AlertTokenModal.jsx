import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";
import styles from "./AlertTokenModal.module.css";




const AlertTokenModal = ({automatization}) => {
  console.log('INTEGRACIONES PRESENTES')
  console.log(automatization)
   const [t] = useTranslation(["ChatView", "Preview"]);
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [showHelp, setShowHelp] = useState(() => {
    return sessionStorage.getItem("showHelp") !== "false";
  });

  useEffect(() => {
    const cookiesAccepted = document.cookie
      .split("; ")
      .find((row) => row.startsWith("cookiesAccepted="));

    if (!cookiesAccepted) {
      setVisible(true);
    }

    const prevPage = sessionStorage.getItem("prevPage");

    if (
      prevPage !== location.pathname &&
      sessionStorage.getItem("showHelp") !== "false"
    ) {
      setShowHelp(true);
      sessionStorage.setItem("showHelp", "true");
    }

    sessionStorage.setItem("prevPage", location.pathname);
  }, [location.pathname]);

  const handleResponse = (accepted) => {
    if (accepted) {
      document.cookie = "cookiesAccepted=true; path=/; max-age=31536000";
    }
    setVisible(false);

    setTimeout(() => {
      if (sessionStorage.getItem("showHelp") !== "false") {
        setShowHelp(true);
        sessionStorage.setItem("showHelp", "true");
      }
    }, 5000);
  };

    const closeAlert = () => {
    setVisible(false);
  };

  return (
    <>
       {visible && (
      <div className={styles.cookiePopup}>
          <div className={styles.headerRow}>
      <p className={styles.headerTitle}> 
          {t("messageGPT")}
      </p>
      </div>
      <div className={styles.headerRow}>
       <p className={styles.headerTitle}> 
          {t("messageGPTN")}
      </p>
      </div>
      <div className={styles.headerRow}>
        <div className={styles.actions}>
          <button
              className={styles.newBtn}
              onClick={() => navigate("admin/chats/settings/connectedApps")}
              >
               {t("enterToken")}
          </button>
          <button className={styles.cancelBtn} onClick={() => closeAlert()}>
              {t("cancel", "Cancel")}
          </button>
        </div>
      </div>
      </div>
      )}

      {/*visible ? (
        <div className={styles.cookiePopup}>
          <div className={styles.textCookies}>
            <p>{t("weUseCookies")}</p>
            <span>
              {t("checkOur")} <a href="/terms">{t("linkText")}</a>{" "}
              {t("clickAcceptAll")}
            </span>
          </div>
          <div className={styles.buttons}>
            <button onClick={() => handleResponse(true)} className={styles.acceptButton}>
              {t("acceptAll")}
            </button>
            <button onClick={() => handleResponse(false)} className={styles.recjectButton}>
              {t("rejectNonEssential")} {' '} <ArrowDownBold/>
            </button>
          </div>
        </div>
      ) : (
        showHelp && <HelpComponent setShowHelp={setShowHelp} />
      )*/}
    </>
  );
};

export default AlertTokenModal;
