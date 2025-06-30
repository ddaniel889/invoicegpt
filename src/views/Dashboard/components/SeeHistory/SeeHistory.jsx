import React, { useEffect, useState } from "react";
import styles from "./SeeHistory.module.css";
import arrow from "../../assets/arrow.svg";
import pdfIcon from "../../assets/pdfmask.svg";
// import optionDots from "../../assets/optionDots.svg";
// import HeaderCard from "../HeaderCard/HeaderCard";
import { useTranslation } from "react-i18next";

const historyData = [
  {
    planType: "Plus",
    invoice: {
      number: "20-2.000",
      paymentDate: "1 ene 2025",
      paymentMethod: "Google Pay, Visa terminada en 2069",
    },
    breakdown: {
      basePlan: "320,10",
      discount: {
        percentage: "10",
        amount: "32,01",
      },
      subtotal: "288,09",
      vat: {
        percentage: "21",
        amount: "60,4989",
      },
      total: "348,5089",
    },
  },
  {
    planType: "Pro",
    invoice: {
      number: "2.000-20.000",
      paymentDate: "1 ene 2025",
      paymentMethod: "Apple Pay, Visa terminada en 2069",
    },
    breakdown: {
      basePlan: "2.400,20",
      discount: {
        percentage: "10",
        amount: "240,02",
      },
      subtotal: "2.160,18",
      vat: {
        percentage: "21",
        amount: "453,6378",
      },
      total: "2.613,8178",
    },
  },
  {
    planType: "Enterprise",
    invoice: {
      number: "20.000-50.000",
      paymentDate: "1 ene 2025",
      paymentMethod: "Mastercard, Visa terminada en 2069",
    },
    breakdown: {
      basePlan: "2.400,20",
      discount: {
        percentage: "10",
        amount: "240,02",
      },
      subtotal: "2.160,18",
      vat: {
        percentage: "21",
        amount: "453,6378",
      },
      total: "2.613,8178",
    },
  },
];

const SeeHistory = ({
  setSeeHistory,
  seeHistory,
  isAnimating,
  setIsAnimating,
  setSeeBill
}) => {
  const { t } = useTranslation("navbarAdmin");

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setSeeHistory(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && seeHistory) {
        setIsAnimating(true);
        setTimeout(() => {
          setSeeHistory(false);
          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [seeHistory]);

  return (
    <>

      <div
        className={`${styles.historyContainer} `}
      >
        <header className={styles.headerHistory}>
          <img src={arrow} onClick={handleCloseNewClient} />
          <p>
            {t('historySavedIn')} /<strong>{t('accountName')}</strong>
          </p>
        </header>
        <div className={styles.contentHistory}>
          {historyData.map((item, index) => (
            <div key={index} className={styles.content}>
              <div className={styles.plan}>
                <p className={styles.planType}>
                  {t('plan')} <strong>{item.planType}</strong>
                </p>
                <div className={styles.btns}>
                  <button onClick={() => setSeeBill(true)}>
                    <img src={pdfIcon} alt="" />
                    {t('seePdf')}
                  </button>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.row}>
                  <p className={styles.docs}>
                    {item.invoice.number} {t('documents')}
                  </p>
                  <p className={styles.payAt}>
                    {t('paidOn')} {item.invoice.paymentDate}
                  </p>
                </div>
                <div className={`${styles.row} ${styles.title}`}>
                  {t('payMethod')}
                </div>
                <div className={styles.row}>{item.invoice.paymentMethod}</div>
              </div>

              <div className={styles.section}>
                <div className={styles.row}>
                  <p className={styles.title}>
                  {t('plan')} {item.planType} {t('vatExcluded')}
                  </p>
                  <p className={styles.price}>{item.breakdown.basePlan} $</p>
                </div>
                <div className={styles.row}>
                  <p>
                    {t('discount')}{" "}
                    <span className={styles.txtTransparent}>
                      {item.breakdown.discount.percentage} %
                    </span>
                  </p>
                  <p className={styles.txtTransparent}>
                    -{item.breakdown.discount.amount}$
                  </p>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.row}>
                  <p className={styles.title}>{t('subtotal')}</p>
                  <p className={styles.price}>{item.breakdown.subtotal}$</p>
                </div>
                <div className={styles.row}>
                  <p>
                    {t('vat')}<sup>*</sup>
                    <span className={styles.txtTransparent}>
                      {item.breakdown.vat.percentage} %
                    </span>
                  </p>
                  <p>{item.breakdown.vat.amount}$</p>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.row}>
                  <p className={styles.totalIVA}>{t('total')} {t('vatExcluded')}</p>
                  <p className={styles.priceTotal}>{item.breakdown.total}$</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SeeHistory;
