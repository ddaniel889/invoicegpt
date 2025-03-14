import React, { useState, useEffect } from "react";
import styles from "./Pricing.module.css";
import Navbar from "../../components/Navbar/Navbar";
import { plansData } from "./plans";
import PricingPlanCard from "../../components/PricingPlanCard/PricingPlanCard";
import { PricingCard } from "../../components/PricingCard/PricingCard";
import star from "../../assets/star.svg";
import diagonalArrow from "../../assets/diagonalArrow.svg";
import topTrustpilotStar from "../../assets/topTrustpilotStar.svg";
import bottomTrustpilotStar from "../../assets/bottomTrustpilotStar.svg";
import googleLogo from "../../assets/googleLogo.svg";
import googleStar from "../../assets/googleStar.svg";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import CookiePopup from "../../components/CookiePopup/CookiePopup";
import SubtitleTemplate from "../../components/SubtitleTemplate/SubtitleTemplate";
import { benefits } from "./BenefitsPlans";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import { ReactComponent as Included } from "../../assets/includedIcon.svg";
import { ReactComponent as NotIncluded } from "../../assets/notIncludedIcon.svg";
import { ReactComponent as CheckCircleFeatures } from "../../assets/checkCircleFeatures.svg";
import { ReactComponent as ArrowDiagonalGreen } from "../../assets/diagonalArrowGreen.svg";
import { ReactComponent as ArrowDiagonalWhite } from "../../assets/diagonalArrowWhite.svg";
import BillingSlider from "../../components/BillingSlider/BillingSlider";
const Pricing = () => {
  const navigate = useNavigate();
  const [sliderValue, setSliderValue] = useState(10);
  const [selectedCard, setSelectedCard] = useState(0);
  const [currentPlan, setCurrentPlan] = useState({
    documents: "+100.000 Documentos",
    price: "0,05",
  });

  // const cardsData = [
  //   { title: "Hasta 20 Documentos", price: "GRATIS" },
  //   { title: "+20 Documentos", price: "0,20" },
  //   { title: "+200 Documentos", price: "0,19" },
  //   { title: "+500 Documentos", price: "0,18" },
  //   { title: "+1000 Documentos", price: "0,16" },
  //   { title: "+2.000 Documentos", price: "0,15" },
  //   { title: "+5.000 Documentos", price: "0,13" },
  //   { title: "+10.000 Documentos", price: "0,12" },
  //   { title: "+20.000 Documentos", price: "0,11" },
  //   { title: "+50.000 Documentos", price: "0,09" },
  //   { title: "+100.000 Documentos", price: "0,05" },
  // ];
  const { t } = useTranslation("pricingCard");

  const cardsData = [
    {
      title: t("title1"),
      price: t("price1"),
      min: 0,
      max: 12799,
      sliding: 0,
    },
    {
      title: "20 Documentos",
      price: t("price2"),
      min: 12800,
      max: 22099,
      sliding: 12800,
    },
    {
      title: t("title3"),
      price: t("price3"),
      min: 22100,
      max: 31699,
      sliding: 22100,
    },
    {
      title: t("title4"),
      price: t("price4"),
      min: 31700,
      max: 41099,
      sliding: 31700,
    },
    {
      title: t("title5"),
      price: t("price5"),
      min: 41100,
      max: 49999,
      sliding: 41100,
    },
    {
      title: t("title6"),
      price: t("price6"),
      min: 50000,
      max: 59999,
      sliding: 50000,
    },
    {
      title: t("title7"),
      price: t("price7"),
      min: 60000,
      max: 68599,
      sliding: 60000,
    },
    {
      title: t("title8"),
      price: t("price8"),
      min: 68600,
      max: 77999,
      sliding: 68600,
    },
    {
      title: t("title9"),
      price: t("price9"),
      min: 78000,
      max: 86999,
      sliding: 78000,
    },
    {
      title: t("title10"),
      price: t("price10"),
      min: 87000,
      max: 96599,
      sliding: 87000,
    },
    {
      title: t("title11"),
      price: t("price11"),
      min: 96600,
      max: 100000,
      sliding: 96600,
    },
  ];

  useEffect(() => {
    const index = cardsData.findIndex(
      (card) => sliderValue >= card.min && sliderValue <= card.max
    );
    const card = cardsData[index];
    if (card) {
      setCurrentPlan({
        documents: card.title,
        price: card.price,
      });
      setSelectedCard(index);
    }
    console.log(card);
  }, [sliderValue]);

  const handleSliderChange = (event) => {
    setSliderValue(Number(event.target.value));
  };

  const getSelectedPlanIndex = () => {
    if (sliderValue <= 9000) return 0;
    if (sliderValue <= 49000) return 1;
    if (sliderValue <= 69000) return 2;
    if (sliderValue <= 99000) return 3;
    return 4;
  };

  const selectedPlanIndex = getSelectedPlanIndex();
  const selectedPlan = plansData[selectedPlanIndex];

  const calculateProgress = () => {
    const min = 0;
    const max = 100;
    return (sliderValue - min) / (max - min) / 10; // Calcula el progreso en porcentaje
  };

  const tableHeaders = [
    { label: "" },
    { label: "Free" },
    { label: "Plus" },
    { label: "Pro" },
    { label: "Enterprise" },
  ];

  const renderRow = (row, index, onSelect) => (
    <tr key={row.name}>
      <td>{row.name}</td>
      <td>
        {row.basic == "include" ? (
          <Included />
        ) : row.basic == "not include" ? (
          <NotIncluded />
        ) : (
          row.basic
        )}
      </td>
      <td>
        {" "}
        {row.standard == "include" ? (
          <Included />
        ) : row.standard == "not include" ? (
          <NotIncluded />
        ) : (
          row.standard
        )}
      </td>
      <td>
        {" "}
        {row.pro == "include" ? (
          <Included />
        ) : row.pro == "not include" ? (
          <NotIncluded />
        ) : (
          row.pro
        )}
      </td>
      <td>
        {" "}
        {row.enterprise == "include" ? (
          <Included />
        ) : row.enterprise == "not include" ? (
          <NotIncluded />
        ) : (
          row.enterprise
        )}
      </td>
    </tr>
  );

  return (
    <div className={styles.pricingContainer}>
      <Navbar />
      <div className={styles.containerP}>
        <div className={styles.plansHeader}>
          <h1 className={styles.plansTitle}>
            Planes de precios flexibles y escalables
          </h1>
          <SubtitleTemplate
            text={
              <>
                <p>Elige el plan que mejor se adapte a tu negocio. </p>
                <p>
                  Comienza con Plus y crece a medida que evolucionan tus
                  necesidades.
                </p>
              </>
            }
          />

          <div className={styles.cardsPlansContainer}>
            <div className={styles.cardsContainer}>
              {plansData.slice(0, 2).map((plan, index) => (
                <div key={index} className={styles.card}>
                  <h3>
                    Plan <strong>{plan.title}</strong>
                  </h3>
                  <div className={styles.featuresContainer}>
                    {plan.features.map((feat) => (
                      <p>
                        <CheckCircleFeatures /> {feat}
                      </p>
                    ))}
                  </div>
                  <button
                    className={plan.buttonType && styles.customButton}
                    onClick={() =>
                      navigate(plan.buttonType ? "/contact" : "/freetrial")
                    }
                  >
                    {plan.pricing}
                    {plan.buttonType ? (
                      <ArrowDiagonalWhite />
                    ) : (
                      <ArrowDiagonalGreen />
                    )}
                  </button>
                </div>
              ))}
            </div>
            <div>
              <SubtitleTemplate
                text={
                  <>
                    <p>Impuestos indirectos no incluidos.</p>
                    <p>
                      Sin gastos de instalación. Cancela en cualquier momento.
                    </p>
                  </>
                }
              />
            </div>
            <div className={styles.cardsContainer}>
              {plansData.slice(2, 5).map((plan, index) => (
                <div key={index} className={styles.card}>
                  <h3>
                    Plan <strong>{plan.title}</strong>
                  </h3>
                  <div className={styles.featuresContainer}>
                    {plan.features.map((feat) => (
                      <p>
                        <CheckCircleFeatures /> {feat}
                      </p>
                    ))}
                  </div>
                  <button
                    className={plan.buttonType && styles.customButton}
                    onClick={() =>
                      navigate(plan.buttonType ? "/contact" : "/freetrial")
                    }
                  >
                    {plan.pricing}
                    {plan.buttonType ? (
                      <ArrowDiagonalWhite />
                    ) : (
                      <ArrowDiagonalGreen />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* <span className={styles.microText}>
          Impuestos indirectos no incluidos. Sin gastos de instalación. Cancela
          en cualquier momento.
        </span> */}
        </div>
        {/* <SubtitleTemplate
          stylesProp={{ marginTop: "80px" }}
          text={
            "Las empresas tardan entre 2 y 5 minutos en gestionar una factura. Con FacturaGPT, lo haces en segundos..."
          }
        /> */}

        <div className={styles.parent}>
          {cardsData.map((card, index) => (
            // <div className={styles[`div${index + 1}`]}>
            <div className={styles.pricingCardContainer}>
              <PricingCard
                key={index}
                index={index}
                title={card.title || "Hasta 20 Documentos"}
                price={card.price || "FREE"}
                setSelectedCard={setSelectedCard}
                selectedCard={selectedCard}
                buyBtn={false}
                compareSelected={true}
                customStyles={true}
                setSliderValue={setSliderValue}
                min={card.min}
              />
            </div>
          ))}
        </div>
        {/* <input
          type="range"
          min="0"
          max="100000"
          value={sliderValue}
          onChange={handleSliderChange}
          className={styles.slider}
          style={{
            background: `linear-gradient(to right, #16c098 ${calculateProgress()}%, rgba(91, 123, 253, 0.15) ${calculateProgress()}%)`,
          }}
        /> */}
        <BillingSlider
          setSliderValue={setSliderValue}
          sliderValue={sliderValue}
        />
      </div>

      <div className={styles.tableBenefitsContainer}>
        <h2 className={styles.plansTitle}>
          Comparación de las características de los planes
        </h2>
        <SubtitleTemplate
          stylesProp={{ maxWidth: "800px" }}
          text={
            <>
              <p>
                Las empresas tardan entre 2 y 5 minutos en gestionar una
                factura.
              </p>
              <p>Con FacturaGPT, lo haces en segundos...</p>
            </>
          }
        />

        <div className={styles.benefitsTable}>
          <DynamicTable
            columns={tableHeaders}
            data={benefits}
            renderRow={renderRow}
            hideCheckbox={true}
          />
        </div>
      </div>

      <div className={styles.trustContainer}>
        <div className={styles.googleCard}>
          <div className={styles.starsContainer}>
            <img
              className={styles.topTrustpilotStar}
              src={googleStar}
              alt="googleStar"
            />
            <img
              className={styles.topTrustpilotStar}
              src={googleStar}
              alt="googleStar"
            />
            <img
              className={styles.topTrustpilotStar}
              src={googleStar}
              alt="googleStar"
            />
            <img
              className={styles.topTrustpilotStar}
              src={googleStar}
              alt="googleStar"
            />
            <img
              className={styles.topTrustpilotStar}
              src={googleStar}
              alt="googleStar"
            />
          </div>
          <img className={styles.googleLogo} src={googleLogo} alt="google" />
        </div>
        <div className={styles.trustpilotCard}>
          <div className={styles.topContainer}>
            <img
              className={styles.topTrustpilotStar}
              src={topTrustpilotStar}
              alt="topTrustpilotStar"
            />
            Trustpilot
          </div>
          <div className={styles.bottomContainer}>
            <div className={styles.trustpilotBottomStars}>
              <div className={styles.trustStarContainer}>
                <img src={bottomTrustpilotStar} alt="bottomTrustpilotStar" />
              </div>
              <div className={styles.trustStarContainer}>
                <img src={bottomTrustpilotStar} alt="bottomTrustpilotStar" />
              </div>
              <div className={styles.trustStarContainer}>
                <img src={bottomTrustpilotStar} alt="bottomTrustpilotStar" />
              </div>
              <div className={styles.trustStarContainer}>
                <img src={bottomTrustpilotStar} alt="bottomTrustpilotStar" />
              </div>
              <div className={styles.trustStarContainer}>
                <img src={bottomTrustpilotStar} alt="bottomTrustpilotStar" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <SubtitleTemplate
        stylesProp={{ maxWidth: "800px" }}
        text={"No te olvides, si ha sido útil, escribe una reseña."}
      />

      <h1 className={styles.reviewsTitle}>¡Únase a nosotros hoy!</h1>
      <SubtitleTemplate
        stylesProp={{ maxWidth: "800px" }}
        text={"Estás un paso más cerca de obtener el mejor servicio..."}
      />

      <a href="/freetrial" className={styles.startButton}>
        Probar Gratis <img src={diagonalArrow} />
      </a>
      <CookiePopup />
    </div>
  );
};

export default Pricing;
