import React from "react";
import styles from "./Landing.module.css";
import Navbar from "../../components/Navbar/Navbar";
import NavHeader from "../../components/NavHeader/NavHeader";
import CookiePopup from "../../components/CookiePopup/CookiePopup";
import Packs from "../Packs/Packs";
import FooterLanding from "../../components/FooterLanding/FooterLanding";
import { useParams } from "react-router-dom";
import { reinitI18n } from "../../../../i18";

const Landing = () => {
  const params = useParams()
  console.log('params',params)
  localStorage.setItem('translationId', params.id)
  if (params.referralCode) {
    localStorage.setItem('referralCode', params.referralCode);
  }
  reinitI18n(); 
  return (
    <div className={styles.landingContainer}>
      <Navbar />
      <NavHeader />
      <Packs />
      <CookiePopup />
      <FooterLanding/>
    </div>
  );
};

export default Landing;
