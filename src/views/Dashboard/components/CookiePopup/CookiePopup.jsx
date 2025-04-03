import React, { useState, useEffect } from "react";
import styles from "./CookiePopup.module.css";
import { ReactComponent as Arrow } from "../../assets/arrowDiagonalWhite.svg";
import { ReactComponent as Close } from "../../assets/closeGray.svg";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const HelpComponent = ({ setShowHelp }) => {
  const { t } = useTranslation("cookiePopup");
  const navigate = useNavigate();

  const handleClose = () => {
    setShowHelp(false);
    sessionStorage.setItem("showHelp", "false"); // Guardar en sessionStorage
  };

  return (
    <div className={styles.HelpComponent}>
      <div className={styles.helpText}>
        <p>{t("helpText")} 🚀</p>
        <Close className={styles.icon} onClick={handleClose} />
      </div>
      <div className={styles.helpContentArrow} onClick={() => navigate("/contact")}>
        <Arrow />
      </div>
    </div>
  );
};

const CookiePopup = () => {
  const { t } = useTranslation("cookiePopup");
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [showHelp, setShowHelp] = useState(() => {
    return sessionStorage.getItem("showHelp") !== "false"; // Se mantiene oculto si fue cerrado antes
  });

  useEffect(() => {
    // Verificar si las cookies han sido aceptadas
    const cookiesAccepted = document.cookie
      .split("; ")
      .find((row) => row.startsWith("cookiesAccepted="));

    if (!cookiesAccepted) {
      setVisible(true);
    }

    // Verificar la última página visitada
    const prevPage = sessionStorage.getItem("prevPage");

    if (prevPage !== location.pathname && sessionStorage.getItem("showHelp") !== "false") {
      // Si la página cambió y no se ha cerrado antes, mostrar el help
      setShowHelp(true);
      sessionStorage.setItem("showHelp", "true");
    }

    // Guardar la página actual en sessionStorage
    sessionStorage.setItem("prevPage", location.pathname);
  }, [location.pathname]);

  const handleResponse = (accepted) => {
    if (accepted) {
      document.cookie = "cookiesAccepted=true; path=/; max-age=31536000"; // Expira en 1 año
    }
    setVisible(false);

    setTimeout(() => {
      if (sessionStorage.getItem("showHelp") !== "false") {
        setShowHelp(true);
        sessionStorage.setItem("showHelp", "true");
      }
    }, 5000);
  };

  return (
    <>
      {visible ? (
        <div className={styles.cookiePopup}>
          <p>
            {t("cookiePopupText1")} <a href="/terms">{t("linkText")}</a> {t("cookiePopupText2")}
          </p>
          <div className={styles.buttons}>
            <button onClick={() => handleResponse(false)}>{t("declineText")}</button>
            <button onClick={() => handleResponse(true)}>{t("acceptText")}</button>
          </div>
        </div>
      ) : (
        showHelp && <HelpComponent setShowHelp={setShowHelp} />
      )}
    </>
  );
};

export default CookiePopup;
