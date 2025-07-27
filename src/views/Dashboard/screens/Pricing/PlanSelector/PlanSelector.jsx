import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./PlanSelector.module.css";
import { ReactComponent as FreelancePeopleIcon } from "../../../assets/FreelancePeopleIcon.svg";
import { ReactComponent as ProfesionalPeopleIcon } from "../../../assets/ProfesionalPeopleIcon.svg";
import { ReactComponent as CorporationPeopleIcon } from "../../../assets/CorporationPeopleIcon.svg";
import { ReactComponent as PartnersPeopleIcon } from "../../../assets/PartnersPeopleIcon.svg";
import { ReactComponent as CheckCircleFeatures } from "../../../assets/checkCircleFeatures.svg";
import { ReactComponent as GrayDiagonalArrow } from "../../../assets/GrayDiagonalArrow.svg";
import { ReactComponent as ArrowDiagonal } from "../../../assets/diagonalArrowWhite.svg";
import { ReactComponent as GreenCheck } from "../../../assets/GreenCheckCircle.svg";
const PlanSelector = () => {
  const { t } = useTranslation(["pricingCard", "Landing"]);

  const [planType, setPlanType] = useState("Freelance");
  const [billingType, setBillingType] = useState("monthly");

  const planTypes = [
    {
      value: "1-5",
      label: "Freelance",
      icon: <FreelancePeopleIcon />, // Puedes usar un componente o una imagen
    },
    {
      value: "5-20",
      label: "Professional",
      icon: <ProfesionalPeopleIcon />,
    },
    {
      value: "+25",
      label: "Corporation",
      icon: <CorporationPeopleIcon />,
    },
    {
      value: "",
      label: "Partners",
      icon: <PartnersPeopleIcon />,
    },
  ];

  const plansByType = {
    Freelance: [
      {
        title: t("basic"),
        features: [
          t("features_free1"),
          t("features_free2"),
          t("features_free3"),
          t("features_free4"),
        ],
        info: [t("info_free1"), t("info_free2")],
        pricing: {
          monthly: "15",
          yearly: "144",
        },
        saving: "180,00",
      },
      {
        title: t("autonomous"),
        features: [
          t("features_plus1"),
          t("features_plus2"),
          t("features_plus3"),
          t("features_plus4"),
        ],
        info: [t("info_plus1")],
        pricing: {
          monthly: "50",
          yearly: "480",
        },
        saving: "600,00",
      },
    ],
    Professional: [
      {
        title: t("profesional"),
        features: [
          t("features_pro1"),
          t("features_pro2"),
          t("features_pro3"),
          t("features_pro4"),
          t("features_pro5"),
        ],
        info: [t("info_pro1"), t("info_pro2")],
        pricing: {
          monthly: "70,00",
          yearly: "672",
        },
        saving: "840,00",
      },
      {
        title: t("business"),
        features: [
          t("features_enterprise1"),
          t("features_enterprise2"),
          t("features_enterprise3"),
          t("features_enterprise4"),
          t("features_enterprise5"),
        ],
        info: [t("info_enterprise1"), t("info_enterprise2")],
        pricing: {
          monthly: "150",
          yearly: "1.440",
        },
        saving: "1.800,00",
      },
    ],
    Corporation: [
      {
        title: t("corporation"),
        features: [
          t("features_enterprise1"),
          t("features_enterprise2"),
          t("features_enterprise3"),
          t("features_enterprise4"),
          t("features_enterprise5"),
        ],
        info: [t("info_enterprise1"), t("info_enterprise2")],
        pricing: {
          monthly: "500",
          yearly: "4.800",
        },
        saving: "6.000,00",
      },
      {
        title: t("personalized"),
        features: [
          t("features_enterprise1"),
          t("features_enterprise2"),
          t("features_enterprise3"),
          t("features_enterprise4"),
          t("features_enterprise5"),
        ],
        info: [t("info_enterprise1"), t("info_enterprise2")],
        pricing: {
          monthly: "",
          yearly: "",
        },
        saving: "",
      },
    ],
    Partners: [
      {
        title: t("personalized"),
        features: [
          t("features_enterprise1"),
          t("features_enterprise2"),
          t("features_enterprise3"),
          t("features_enterprise4"),
          t("features_enterprise5"),
        ],
        info: [t("info_enterprise1"), t("info_enterprise2")],
        pricing: {
          monthly: "",
          yearly: "",
        },
        saving: "",
      },
      {
        title: t("planReseller"),
        features: [
          t("features_enterprise1"),
          t("features_enterprise2"),
          t("features_enterprise3"),
          t("features_enterprise4"),
          t("features_enterprise5"),
        ],
        info: [t("info_enterprise1"), t("info_enterprise2")],
        pricing: {
          monthly: "",
          yearly: "",
        },
        saving: "",
      },
    ],
  };

  return (
    <div className={styles.containerPlanSelector}>
      {/* Selector de tipo de plan */}
      <div className={styles.planTypeSelector}>
        {planTypes.map((type) => (
          <button
            key={type.label}
            className={`${styles.planTypeButton} ${planType === type.label ? styles.active : ""}`}
            onClick={() => setPlanType(type.label)}
          >
            <span className={styles.planTypeLabel}>{type.label}</span>
            <div className={styles.quantity}>
              <span className={styles.planTypeIcon}>{type.icon}</span>
              {type.value && (
                <span className={styles.planTypeLabel}>{type.value}</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Selector mensual / anual */}
      {planType !== "Partners" && (
        <div className={styles.planTypeSelector}>
          <button
            className={`${billingType === "monthly" ? styles.activeBilling : ""} ${styles.planTypeButton} ${styles.planSelector}`}
            onClick={() => setBillingType("monthly")}
          >
            {t("monthly")}
            <div className={styles.quantity}>-20%</div>
          </button>
          <button
            className={`${billingType === "yearly" ? styles.activeBilling : ""} ${styles.planTypeButton} ${styles.planSelector}`}
            onClick={() => setBillingType("yearly")}
          >
            {t("yearly")}
          </button>
        </div>
      )}

      {/* Mostrar planes */}
      <div className={styles.cardsContainer}>
        {plansByType[planType].map((plan, index) => (
          <div key={index} className={styles.card}>
            <h3>
              {plan.title.split(" ").length > 1 &&
              plan.title === t("planReseller") ? (
                <>
                  <span>{plan.title.split(" ")[0]}</span>{" "}
                  {plan.title.split(" ").slice(1).join(" ")}
                </>
              ) : (
                plan.title
              )}
            </h3>

            <ul className={styles.listFeatures}>
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  {plan.title !== "personalized" ? (
                    <CheckCircleFeatures />
                  ) : (
                    <GreenCheck />
                  )}
                  {feature}
                </li>
              ))}
            </ul>
            {/* <div className={styles.extraInfo}>
              {plan.info.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
            </div> */}
            {plan.title !== "personalized" && plan.title !== "planReseller" ? (
              <>
                <div className={styles.pricing}>
                  <p className={styles.price}>{plan.pricing[billingType]}€</p>{" "}
                  <span>{billingType === "yearly" && `${plan.saving}€`}</span>
                </div>
                <a href="#" className={styles.hireButton}>
                  {t("hire")} <ArrowDiagonal />
                </a>
              </>
            ) : (
              <div className={styles.contactUsButton}>
                {t("contactUs")} <GrayDiagonalArrow />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanSelector;
