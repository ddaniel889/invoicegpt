import { useTranslation } from "react-i18next";
import React from "react";
import styles from "./Reviews.module.css";
import diagonalArrow from "../../../assets/diagonalArrow.svg";
import Carousel from "./Carousel/Carousel";
import CircleProgressBar from "./CircleProgressBar/CircleProgressBar";
import FAQ from "../../../components/Faqs/Faqs";
import TagsLanding from "./TagsLanding/TagsLanding";

const Reviews = ({primaryColor}) => {
  const { t } = useTranslation("Landing");
  return (
    <div className={styles.reviewsContainer}>
      <section className={`${styles.reviewsSection} section`}>
        <h2 className={styles.reviewsTitle}><strong>{t('pay')}</strong> {' '} {t('forWhat')} {' '} <strong>{t('youUse')}</strong> {' '} {t('withOur')} {' '} <strong>{t('packs')}</strong> {' '} {t('flexibles')} </h2>
 
        <div className={styles.startsFrom} style={{color:primaryColor}}>
          <div>
            <span>{t("plan")}</span>
            <span>{t("basic")}</span>
          </div>
          {t("priceSubTitle")}
        </div>
        <div className={styles.price}>
          €15 <span>/{t("priceTime")}</span>
        </div>
    
        <h2
        className={styles.subtitle}
        style={{ padding: "0 20px", fontWeight: "200" }}
        >
          {t("taxesNotIncluded")}
        </h2>
        <TagsLanding />
      </section>
      <section className={`${styles.CarrouselContainer} section`}>
        <h2 className={styles.reviewsTitle}>{t("title")}</h2>
  
        <h2
        className={styles.subtitle}
        style={{ padding: "0 20px", fontWeight: "200" }}
        >
          {t("subTitle")}
        </h2>
        <Carousel primaryColor={primaryColor}/>
      </section>

      <FAQ primaryColor={primaryColor}/>
      <CircleProgressBar primaryColor={primaryColor}/>

      <section className={`${styles.startNowSection} section`}>
        <h2 className={styles.reviewsTitle} style={{width:"100%"}}>{t("joinUsTitle")}</h2>

        <h2
        style={{ padding: "0 20px" }}
        className={styles.subtitle}
        >
          {t("joinUsSubTitle")}
        </h2>

        <a href="/freetrial" className={styles.startButton} style={{backgroundColor:primaryColor}}>
          {t("joinUsButton")} <img src={diagonalArrow} />
        </a>
      </section>
    </div>
  );
};

export default Reviews;
