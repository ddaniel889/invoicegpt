import React from "react";
import styles from "./FooterLanding.module.css";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { ReactComponent as BlackInstagramIcon } from "../../assets/BlackInstagramIcon.svg";
import { ReactComponent as BlackLinkedinIcon } from "../../assets/BlackLinkedinIcon.svg";
import { ReactComponent as English_flag } from "../../assets/english_flag.svg";
import { ReactComponent as Spain_flag } from "../../assets/spain_flag.svg";
import i18n from "../../../../i18";
import { useTranslation } from "react-i18next";

const FooterLanding = () => {
  const currentYear = new Date().getFullYear(); // Obtiene el año actual dinámicamente
  const handleLanguage = (lng) => {
    localStorage.setItem("language", lng);
    i18n.changeLanguage(lng);
  };
  const { t } = useTranslation("footer");

  return (
    <footer className={styles.footer}>
      <div className={styles.leftSection}>
        <p>FacturaGPT &copy; {currentYear}</p>
        <a href="https://www.instagram.com/facturagpt/?igsh=MXA4NGdnY3p3YWRxZw%3D%3D&utm_source=qr#">
          <BlackInstagramIcon className={styles.icon} />
        </a>
        <a href="https://www.instagram.com/facturagpt/?igsh=MXA4NGdnY3p3YWRxZw%3D%3D&utm_source=qr#">
          <BlackLinkedinIcon className={styles.icon} />
        </a>
      </div>
      <div className={styles.rightSection}>
        <a href="/login" className={styles.link}>
          {t("login")}
        </a>
        <a href="/register" className={styles.link}>
          {t("register")}
        </a>
        <a href="/pricing" className={styles.link}>
          {t("pricing")}
        </a>
        <a href="/terms" className={styles.link}>
          {t("terms")}
        </a>
        <a href="/help" className={styles.link}>
          {t("help")}
        </a>
        <div className={styles.flags}>
          {" "}
          <div
            className={styles.flagContainer}
            onClick={() => handleLanguage("en")}
          >
            <English_flag className={styles.flag} />
          </div>
          <div
            className={styles.flagContainer}
            onClick={() => handleLanguage("es")}
          >
            <Spain_flag className={styles.flag} />
          </div>{" "}
        </div>
      </div>
    </footer>
  );
};

export default FooterLanding;
