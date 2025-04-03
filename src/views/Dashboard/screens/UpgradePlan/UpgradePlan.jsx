import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./UpgradePlan.module.css";
import greenStar from "../../assets/greenStar.svg";
import grayCard from "../../assets/grayCard.svg";
import InputWithTitle from "../../components/InputWithTitle/InputWithTitle";
import CheckboxWithText from "../../components/CheckboxWithText/CheckboxWithText";
import greenTagIcon from "../../assets/greenTagIcon.svg";
import PaymentSingleOption from "../../components/PaymentSingleOption/PaymentSingleOption";
// import SelectPlanModal from "./SelectPlanModal/SelectPlanModal";
import PlanUpdatedModal from "../../components/PlanUpdatedModal/PlanUpdatedModal";
import HeaderCard from "../../components/HeaderCard/HeaderCard";
import useCloseOnEsc from "../../../../utils/useClose";

import {
  // currentPaymentMethods, 
  paymentMethods,
  plansPricing
} from "./consts";

import visaIcon from "../../assets/visaIcon.svg";

import DetailsBillLabel from "../../components/InfoContact/DetailsBillLabel/DetailsBillLabel";


import {
  updateAccount,
} from "@src/actions/user";

import {
  attachCustomPaymentMethod
} from "@src/actions/stripe"



const UpgradePlan = ({
  onClose,
  setShowSelectCurrencyPopup,
  setSeeHistory,
  seeHistory,
  isAnimating,
}) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [selectedModal, setSelectedModal] = useState("upgradePlan");
  const [selectedPlan, setSelectedPlan] = useState(user?.userPlan || "Plus");
  const [cardNumber, setCardNumber] = useState(user?.paymentMethod?.details?.cardNumber || "");
  const [paymentDetailsData, setPaymentDetailsData] = useState(true);
  const [expirationDate, setExpirationDate] = useState(user?.paymentMethod?.details?.expirationDate || "");
  const [securityCode, setSecurityCode] = useState(user?.paymentMethod?.details?.securityCode || "");
  const [showPlansModal, setShowPlansModal] = useState(false);
  const [email, setEmail] = useState(user?.facturationEmail || user?.email || "");
  const [areaCode, setAreaCode] = useState(user?.areaCode || "");
  const [country, setCountry] = useState(user?.country || "");
  const [savePaymentInfo, setSavePaymentInfo] = useState(true);
  const [afiliatedCode, setAfiliatedCode] = useState(user?.afiliatedCode || "");
  const [showUpdatedSuccessfully, setShowUpdatedSuccessfully] = useState(false);
  const [selectedPaymentOption, setSelectedPaymentOption] = useState(user?.paymentMethod?.method || "creditCard");
  const [selectedCurrentPaymentMethond, setSelectedCurrentPaymentMethod] = useState(user?.paymentMethod?.details?.method || "gPay");
  const [isClosing, setIsClosing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  useCloseOnEsc(onClose)
const rates = {
    "EUR": 1,
    "AED": 3.95,
    "AFN": 76.69,
    "ALL": 98.73,
    "AMD": 422.76,
    "ANG": 1.93,
    "AOA": 1011.31,
    "ARS": 1153.79,
    "AUD": 1.71,
    "AWG": 1.93,
    "AZN": 1.83,
    "BAM": 1.96,
    "BBD": 2.15,
    "BDT": 130.74,
    "BGN": 1.96,
    "BHD": 0.405,
    "BIF": 3199.06,
    "BMD": 1.08,
    "BND": 1.44,
    "BOB": 7.47,
    "BRL": 6.16,
    "BSD": 1.08,
    "BTN": 92.33,
    "BWP": 14.83,
    "BYN": 3.47,
    "BZD": 2.15,
    "CAD": 1.54,
    "CDF": 3080.57,
    "CHF": 0.952,
    "CLP": 993.61,
    "CNY": 7.83,
    "COP": 4434.23,
    "CRC": 538.72,
    "CUP": 25.83,
    "CVE": 110.27,
    "CZK": 24.91,
    "DJF": 191.27,
    "DKK": 7.46,
    "DOP": 68.22,
    "DZD": 144.7,
    "EGP": 54.54,
    "ERN": 16.14,
    "ETB": 141.76,
    "FJD": 2.48,
    "FKP": 0.835,
    "FOK": 7.46,
    "GBP": 0.835,
    "GEL": 2.99,
    "GGP": 0.835,
    "GHS": 16.76,
    "GIP": 0.835,
    "GMD": 78.29,
    "GNF": 9283.79,
    "GTQ": 8.32,
    "GYD": 225.71,
    "HKD": 8.37,
    "HNL": 27.63,
    "HRK": 7.53,
    "HTG": 141.52,
    "HUF": 400.43,
    "IDR": 17870.14,
    "ILS": 3.97,
    "IMP": 0.835,
    "INR": 92.33,
    "IQD": 1415.75,
    "IRR": 45935.61,
    "ISK": 143.67,
    "JEP": 0.835,
    "JMD": 168.74,
    "JOD": 0.763,
    "JPY": 161.87,
    "KES": 139.54,
    "KGS": 93.64,
    "KHR": 4320.81,
    "KID": 1.71,
    "KMF": 491.97,
    "KRW": 1580.75,
    "KWD": 0.333,
    "KYD": 0.897,
    "KZT": 539.72,
    "LAK": 23614.81,
    "LBP": 96321.32,
    "LKR": 319.32,
    "LRD": 215.88,
    "LSL": 19.66,
    "LYD": 5.21,
    "MAD": 10.36,
    "MDL": 19.43,
    "MGA": 4919.23,
    "MKD": 61.7,
    "MMK": 3051.35,
    "MNT": 3761.41,
    "MOP": 8.62,
    "MRU": 43.05,
    "MUR": 49.25,
    "MVR": 16.68,
    "MWK": 1879,
    "MXN": 21.71,
    "MYR": 4.77,
    "MZN": 68.9,
    "NAD": 19.66,
    "NGN": 1658.3,
    "NIO": 39.72,
    "NOK": 11.35,
    "NPR": 147.72,
    "NZD": 1.88,
    "OMR": 0.414,
    "PAB": 1.08,
    "PEN": 3.92,
    "PGK": 4.44,
    "PHP": 62.23,
    "PKR": 301.57,
    "PLN": 4.18,
    "PYG": 8693.17,
    "QAR": 3.92,
    "RON": 4.98,
    "RSD": 117.21,
    "RUB": 90.62,
    "RWF": 1549.54,
    "SAR": 4.04,
    "SBD": 8.85,
    "SCR": 15.78,
    "SDG": 482.18,
    "SEK": 10.82,
    "SGD": 1.44,
    "SHP": 0.835,
    "SLE": 24.54,
    "SLL": 24541.79,
    "SOS": 616.11,
    "SRD": 39.76,
    "SSP": 4904.86,
    "STN": 24.5,
    "SYP": 13945.16,
    "SZL": 19.66,
    "THB": 36.59,
    "TJS": 11.78,
    "TMT": 3.78,
    "TND": 3.35,
    "TOP": 2.57,
    "TRY": 41,
    "TTD": 7.89,
    "TVD": 1.71,
    "TWD": 35.69,
    "TZS": 2856,
    "UAH": 44.88,
    "UGX": 3957.26,
    "USD": 1.08,
    "UYU": 45.48,
    "UZS": 13910.2,
    "VES": 74.45,
    "VND": 27669.65,
    "VUV": 131.27,
    "WST": 3,
    "XAF": 655.96,
    "XCD": 2.91,
    "XCG": 1.93,
    "XDR": 0.814,
    "XOF": 655.96,
    "XPF": 119.33,
    "YER": 265.61,
    "ZAR": 19.65,
    "ZMW": 31.19,
    "ZWL": 28.82
  }

  useEffect(() => {
    console.log('%%%%%%%', user)
    if (user.paymentMethodId) {
      setSelectedModal("methodPlan")
    }
  }, [user])

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleSaveData = async () => {
    try {
      setIsProcessing(true);

      const dataAccount = {
        email,
        areaCode,
        country,
        userPlan: selectedPlan,
        facturationEmail: email,
        afiliatedCode,
        paymentMethod: {
          method: selectedPaymentOption,
          details: {
            // cardNumber,
            // expirationDate,
            // securityCode,
          },
        },
      };

      // alert(2)

      console.log("Updating user with", dataAccount);

      const response = await dispatch(
        attachCustomPaymentMethod({
          cardNumber,
          expirationDate,
          securityCode,
        })
      )

      console.log('response update card', response)


      // return false

      const _response = await dispatch(
        updateAccount({
          afiliatedCode
        })
      )

      console.log('response update account', _response)
      // await dispatch(updateUser({ userId: user?.id, toUpdate: data }));

      // const amountInCents = getMinPricingInCents(selectedPlan);

      // if (!amountInCents) {
      //   console.error("Unable to calculate the amount for the selected plan.");
      //   return;
      // }

      // const paymentIntentResult = await dispatch(
      //   createCustomPaymentIntent({
      //     // amount: amountInCents,
      //     currency: "eur",
      //   })
      // );

      // console.log("Result from PAYMENT INTENT:", paymentIntentResult);

      setShowUpdatedSuccessfully(true);
    } catch (error) {
      console.error("Error during update or payment intent creation:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // const handleSaveCardData = () => {
  //   const data = {
  //     userPlan: selectedPlan,
  //     facturationEmail: email,
  //     areaCode,
  //     country,
  //     paymentMethod: {
  //       method: selectedPaymentOption,
  //       details: {
  //         cardNumber,
  //         expirationDate,
  //         securityCode,
  //       },
  //     },
  //   };
  //   console.log("updating user with", data);

  //   dispatch(attachCustomPaymentMethod(data));
  //   // dispatch(updateUser({ userId: user?.id, toUpdate: data })).then(() => {
  //   //   dispatch(attachCustomPaymentMethod({ userId: user?.id }));
  //   // });
  // };

  const getMinPricingInCents = (selectedPlan) => {
    const pricingString = plansPricing[selectedPlan].pricing;

    const [minPriceString] = pricingString.split(" - ");

    const minPriceInEuros = parseFloat(
      minPriceString.replace("€", "").replace(".", "").replace(",", ".").trim()
    );

    const minPriceInCents = Math.round(minPriceInEuros * 100);

    return minPriceInCents;
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleExpirationChange = (e) => {
    let val = e.target.value.replace(/\D/g, "");

    if (val.length >= 3) {
      val = val.slice(0, 2) + "/" + val.slice(2);
    }

    if (val.length > 5) {
      val = val.slice(0, 5);
    }

    setExpirationDate(val);
  };


  const [currentPaymentMethods, setCurrentPaymentMethods] = useState([{
      icons: [visaIcon],
      name: "visa",
      title: "Visa",
      description: "***** **** ***** 0880",
      cvc: true,
      default: true
  }])

  const showPaymentMethodsModal = () => {
    const [billingDetails, setBillingDetails] = useState([]);
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${styles.upgradePlanContainer} ${isClosing ? styles.scaleDown : ""}`}
      >
        {/* <div className={styles.upgradePlanHeader}>
          <div className={styles.headerLeft}>
            <img src={greenStar} alt="greenStar" />
            <h2>Mejorar Plan</h2>
          </div>
          <div onClick={handleClose} className={styles.closeIcon}>
            Editar
          </div>
        </div> */}
        <HeaderCard
          title={
            <div className={styles.titleWithIcon}>
              <h3>Mejorar Plan</h3>
              <img src={greenStar} alt="greenStar" />
            </div>
          }
          setState={handleClose}
        >
          {/* <div className={styles.upgradePlanHeader}>
            <div className={styles.headerLeft}></div>
            <div onClick={handleClose} className={styles.closeIcon}>
              Editar
            </div>
          </div> */}
        </HeaderCard>
        {/* ================ CONTENT ================ */}
        <div className={styles.content}>
          {/* ================ LEFT ================ */}
          {/* ================ RIGHT ================ */}
          <div
            className={styles.leftContainer}
            style={{
              borderRight: "1px solid #E3E3E3",
              paddingBottom: "24px",
              width: '100%'
            }}
          >
            <h2 className={styles.upgradePlanTitle}>Forma de pago</h2>
            <div
              style={{ marginTop: "-24px", marginBottom: "12px" }}
              className={styles.spacedBetween}
            >
              <span>Google Pay, Visa terminada en 2069</span>
            </div>
            <div className={styles.paymentMethodsContainer}>
              {currentPaymentMethods?.map((method, index) => (
                <PaymentSingleOption
                  key={index}
                  {...method}
                  paymentMethod={selectedCurrentPaymentMethond}
                  setPaymentMethod={setSelectedCurrentPaymentMethod}
                />
              ))}
            </div>
            <strong
              onClick={() => setSelectedModal("upgradePlan")}
              className={styles.addPaymentMethod}
            >
              Añadir metodo de pago
            </strong>
            <DetailsBillLabel
              billingDetails={billingDetails}
              setBillingDetails={setBillingDetails}
            />
          </div>
        </div>
      </div>
    );
  };

  const upgradePlanModal = () => {
    const [billingDetails, setBillingDetails] = useState([]);

    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${styles.upgradePlanContainer} ${isClosing ? styles.scaleDown : ""}`}
      >
        {/* <div className={styles.upgradePlanHeader}>
          <div className={styles.headerLeft}>
            <img src={greenStar} alt="greenStar" />
            <h2>Mejorar Plan</h2>
          </div>
          <div onClick={handleClose} className={styles.closeIcon}>
            
          </div>
        </div> */}
        <HeaderCard
          title={
            <div className={styles.titleWithIcon}>
              <h3>Mejorar Plan</h3>
              <img src={greenStar} alt="greenStar" />
            </div>
          }
          setState={handleClose}
        >
          {/* <div className={styles.upgradePlanHeader}>
            <div className={styles.headerLeft}></div>
            <div onClick={handleClose} className={styles.closeIcon}>
              Cambiar Plan
            </div>
          </div> */}
        </HeaderCard>
        {/* ================ CONTENT ================ */}
        <div className={styles.content}>
          {/* ================ LEFT ================ */}
          <div className={styles.rightContainer}>
            <span className={styles.lightText}>
              La facturación se realiza el primer día de cada mes, según los
              documentos reconocidos durante el mes anterior
            </span>
            {/* <span className={styles.lightText}>
              Si superas tu plan actual, te pediremos autorización para
              actualizarlo antes de aplicar cualquier cargo adicional.
            </span> */}
            <h2 className={styles.upgradePlanTitle}>
              Forma de pago{" "}
              {/* <strong
                onClick={() => setSelectedModal("paymentMethods")}
                style={{
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 400,
                  marginLeft: "5px",
                }}
              >
                Ver metodos de pago configurados
              </strong> */}
            </h2>
            <div
              className={`${styles.paymentMethodsContainer} ${styles.paymentMethodsContainerGrid}`}
            >
              {paymentMethods?.map((method, index) => (
                <PaymentSingleOption
                  key={index}
                  {...method}
                  paymentMethod={selectedPaymentOption}
                  setPaymentMethod={setSelectedPaymentOption}
                />
              ))}
            </div>
            {/* <span className={styles.planPlusTitle}>
              Plan {selectedPlan}{" "}
             
            </span>
            <div className={styles.spacedBetween}>
              <span>{plansPricing[selectedPlan].docs}</span>
              <span>{plansPricing[selectedPlan].pricing}</span>
            </div> */}
            <div className={styles.separator} />
            <span className={styles.lightTextRight}>
              Impuestos locales no incluidos
            </span>
            <div className={styles.greenTag}>
              <img src={greenTagIcon} alt="greenTagIcon" />
              <span className={styles.greenText}>
                Añadir código de afiliado
              </span>
            </div>
            <div className={styles.validateContainer}>
              <input
                className={styles.validateInput}
                type="number"
                value={afiliatedCode}
                placeholder="0000"
                onChange={(e) => {
                  const value = e.target.value;
                  if (value.length <= 4) {
                    setAfiliatedCode(value);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "e" || e.key === "+" || e.key === "-") {
                    e.preventDefault();
                  }
                }}
              />
              <span className={styles.validateButton}>Validar</span>
            </div>
            <div className={styles.spacedBetween}>
              <span>Descuento</span>
              <span style={{ color: "#929598" }}>10 %</span>
            </div>
            <div className={styles.separator} />
            <button
              onClick={() => {
                console.log("showing modal..");
                handleSaveData();
              }}
              className={styles.upgradePlanButton}
            >
              {isProcessing ? (
                <span>Procesando...</span>
              ) : (
                <span>
                  Mejorar a plan
                  <strong> {selectedPlan}</strong>
                </span>
              )}
            </button>
            <div className={styles.currencyContainer}>
              Prices in USD/EUR/ETH/BTC/USDC
              <span onClick={() => setShowSelectCurrencyPopup(true)}>
                Change Currency
              </span>
            </div>
            <p className={styles.bottomText}>
              * Obtén{" "}
              <a href="/terms" className={styles.link}>
                más información
              </a>{" "}
              sobre los impuestos, los aranceles y las tasas adicionales que
              pueden aplicarse.
            </p>
          </div>
          {/* ================ RIGHT ================ */}
          <div className={styles.leftContainer}>
            <h2 className={styles.upgradePlanTitle}>Pago</h2>
            <InputWithTitle
              title="Número de tarjeta"
              value={cardNumber}
              onChange={(e) => {
                let digits = e.target.value.replace(/\D/g, "");
                digits = digits.slice(0, 16);
                const chunks = digits.match(/.{1,4}/g) || [];
                const formatted = chunks.join(" ");
                setCardNumber(formatted);
              }}
              onKeyDown={(e) => {
                if (["e", "+", "-"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              placeholder="1234 1234 1234 1234"
              type="text"
              rightElement={
                <img
                  style={{ width: "21px", height: "14px" }}
                  src={grayCard}
                  alt="grayCard"
                />
              }
            />

            <div className={styles.fullWidth}>
              <InputWithTitle
                title={"Fecha de expiración"}
                value={expirationDate}
                onChange={handleExpirationChange}
                maxLength="5"
                placeholder="MM/AA"
              />
              <InputWithTitle
                title={"Codigo de seguridad"}
                value={securityCode}
                type="password"
                maxLength="3"
                placeholder="CVC"
                onChange={(e) => {
                  const value = e.target.value;
                  if (value.length <= 3) {
                    setSecurityCode(value);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "e" || e.key === "+" || e.key === "-") {
                    e.preventDefault();
                  }
                }}
              />
            </div>
            <CheckboxWithText
              state={savePaymentInfo}
              setState={setSavePaymentInfo}
              text={"Guardar información de pago"}
            />

            <DetailsBillLabel
              billingDetails={billingDetails}
              setBillingDetails={setBillingDetails}
            />

            {/* <button
              onClick={() => {
                console.log("Saving card data..");
                handleSaveCardData();
                // setShowUpdatedSuccessfully(true);
              }}
              className={styles.upgradePlanButton}
            >
              <span>Guardar datos de facturación</span>
            </button> */}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      onClick={handleClose}
      className={`${styles.modalContainer} ${isClosing ? styles.fadeOut : ""}`}
    >
      {/* {false ? upgradePlanModal() : showPaymentMethodsModal()} */}
      {selectedModal === "upgradePlan"
        ? upgradePlanModal()
        : showPaymentMethodsModal()}
      {/* {showPlansModal && (
        <SelectPlanModal
          setSelectedPlan={setSelectedPlan}
          onClose={() => setShowPlansModal(false)}
        />
      )} */}
      {showUpdatedSuccessfully && (
        <PlanUpdatedModal
          setSeeHistory={setSeeHistory}
          onClose={async () => {
            setShowUpdatedSuccessfully(false);
            setTimeout(() => {
              handleClose();
            }, 80);
          }}
        />
      )}
    </div>
  );
};

export default UpgradePlan;
