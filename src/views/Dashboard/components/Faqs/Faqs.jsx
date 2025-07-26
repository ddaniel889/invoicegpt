import React, { useState } from "react";
import styles from "./Faqs.module.css";
import showMoreIcon from "../../assets/showMoreIcon.svg";
import arrowDown from "../../assets/arrowRightContact.png";
import { useTranslation } from "react-i18next";
const FAQ = () => {
  const { t } = useTranslation("Landing");

  const faqs = [
    {
      question: t("whatIsFacturaGpt"),
      answer: t("whatIsFacturaGptAnswer"),
    },
    {
      question: t("whatFormatAccept"),
      answer: t("whatFormatAcceptAnswer"),
    },
    {
      question: t("howDoesFacturaHelp"),
      answer: t("howDoesFacturaHelpAnswer"),
    },
    ,
    {
      question: t("canOtherSoftwareBeIntegrated"),
      answer: t("canOtherSoftwareBeIntegratedAnswer"),
    },
    {
      question: t("canTryFacturaBeforePurchasing"),
      answer: t("canTryFacturaBeforePurchasingAnswer"),
    },
    {
      question: t("doesFacturaTerchnicalSupport"),
      answer: t("doesFacturaTerchnicalSupportAnswer"),
    },
    {
      question: t("usefulForSmallBusinesses"),
      answer: t("usefulForSmallBusinessesAnswer"),
    },
    {
      question: t("facturaWorkWithoutInternet"),
      answer: t("facturaWorkWithoutInternetAnswer"),
    },
    {
      question: t("facturaAllowMultipleCompanies"),
      answer: t("facturaAllowMultipleCompaniesAnswer"),
    },
    {
      question: t("facturaCustomizedCompanyNeed"),
      answer: t("facturaCustomizedCompanyNeedAnswer"),
    },
    {
      question: t("isFacturaSafe"),
      answer: t("isFacturaSafeAnswer"),
    },
    {
      question: t("whatDifferentiatesFacturaSimilarSolutions"),
      answer: t("whatDifferentiatesFacturaSimilarSolutionsAnswer"),
    },
    {
      question: t("facturaUpdateAutomatically"),
      answer: t("facturaUpdateAutomaticallyAnswer"),
    },
  ];
  const [activeIndexes, setActiveIndexes] = useState([]);

  const toggleFAQ = (index) => {
    if (activeIndexes.includes(index)) {
      setActiveIndexes(activeIndexes.filter((i) => i !== index));
    } else {
      setActiveIndexes([...activeIndexes, index]);
    }
  };

  return (
    <section className={`${styles.faqSection} section`}>
      <h2>{t("titleFaq")}</h2>
      <div className={styles.faqContainer}>
        {faqs.map((faq, index) => (
          <div key={index} className={styles.faqItem}>
            <button
              className={styles.faqQuestion}
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              <span
                className={`${styles.icon} 
                `}
              >
                <img src={showMoreIcon} alt="" />
              </span>
            </button>
            <div
              className={`${styles.faqAnswer} ${
                activeIndexes.includes(index) ? styles.show : ""
              }`}
            >
              <span>
                {faq.answer.split("\n").map((line, index) => (
                  <span key={index}>
                    {line}
                    <br />
                  </span>
                ))}
              </span>
            </div>
          </div>
        ))}
        <p className={styles.contact}>
          {t("moreInfo")}{" "}
          <a href="/contact">
            {t("contact")} <img src={arrowDown} alt="" />
          </a>
        </p>
      </div>
    </section>
  );
};

export default FAQ;
