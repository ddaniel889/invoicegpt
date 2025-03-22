import React from "react";
import styles from "./Landing.module.css";
import Navbar from "../../components/Navbar/Navbar";
import NavHeader from "../../components/NavHeader/NavHeader";
import CookiePopup from "../../components/CookiePopup/CookiePopup";
import Packs from "../Packs/Packs";
import FooterLanding from "../../components/FooterLanding/FooterLanding";

const Landing = () => {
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
