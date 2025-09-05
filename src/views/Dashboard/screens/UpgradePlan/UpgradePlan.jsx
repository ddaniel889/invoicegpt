import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./UpgradePlan.module.css";
import greenStar from "../../assets/greenStar.svg";
import grayCard from "../../assets/grayCard.svg";
import InputWithTitle from "../../components/InputWithTitle/InputWithTitle";
import CheckboxWithText from "../../components/CheckboxWithText/CheckboxWithText";
import greenTagIcon from "../../assets/greenTagIcon.svg";
import { ReactComponent as MoreInfoIcon } from "../../assets/moreInfoIcon.svg";
import PaymentSingleOption from "../../components/PaymentSingleOption/PaymentSingleOption";
import PlanUpdatedModal from "../../components/PlanUpdatedModal/PlanUpdatedModal";
import HeaderCard from "../../components/HeaderCard/HeaderCard";
import useCloseOnEsc from "../../../../utils/useClose";

import { paymentMethods, plansPricing } from "./consts";

import visaIcon from "../../assets/visaIcon.svg";

import DetailsBillLabel from "../../components/InfoContact/DetailsBillLabel/DetailsBillLabel";

import { updateAccount } from "@src/actions/user";
import { attachCustomPaymentMethod } from "@src/actions/stripe";

import Button from "../../components/Button/Button";
import {
  CardCvcElement,
  CardElement,
  CardExpiryElement,
  CardNumberElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import { loadStripe } from "@stripe/stripe-js";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { handleSaveUpgrade } from "../../../../utils/createPaymethod";

const UpgradePlanModal = ({
  user,
  isClosing,
  handleClose,
  selectedPaymentOption,
  setSelectedPaymentOption,
  afiliatedCode,
  setAfiliatedCode,
  handleSaveData,
  selectedPlan,
  setCardNumber,
  isProcessing,
  expirationDate,
  selectedCurrentPaymentMethond,
  cardNumber,
  securityCode,
  handleExpirationChange,
  savePaymentInfo,
  setSavePaymentInfo,
  setSecurityCode,
  setExpirationDate,
  setShowSelectCurrencyPopup
}) => {
  const { t } = useTranslation("navbarAdmin");
  const dispatch = useDispatch();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [billingDetails, setBillingDetails] = useState([]);

  useEffect(() => {
    if (user?.billingDetails) {
      setBillingDetails([...user.billingDetails]);
    }
  }, [user]);
  const [message, setMessage] = useState("");

  // const handleSaveUpgrade = async () => {
  //   alert(1)
  //   const { paymentMethod } = await stripe.createPaymentMethod({
  //     type: 'card',
  //     card: elements.getElement(CardNumberElement),
  //     billing_details: {
  //       email: billingDetails.email,
  //       address: {
  //         country: billingDetails.country,
  //         postal_code: billingDetails.zipCode
  //       }
  //     }
  //   });


  //   if (paymentMethod) {

  //     const userDataToSave = {
  //       payMethod: [
  //         ...(user.payMethod || []),
  //         {
  //           id: paymentMethod?.id,
  //           brand: paymentMethod?.card?.brand,
  //           last4: paymentMethod?.card?.last4,
  //           exp_month: paymentMethod?.card?.exp_month,
  //           exp_year: paymentMethod?.card?.exp_year,
  //           country: paymentMethod?.card?.country,
  //           funding: paymentMethod?.card?.funding,
  //           type: "creditCard",
  //           createdAt: Date.now()
  //         }],
  //       billingDetails: billingDetails,
  //     };
  //     ("saving1 user data 2", userDataToSave);
      
  //     const response = await dispatch(attachCustomPaymentMethod({
  //       id: paymentMethod.id,
  //       type: paymentMethod.type,
  //       brand: paymentMethod.card.brand,
  //       last4: paymentMethod.card.last4,
  //       exp_month: paymentMethod.card.exp_month,
  //       exp_year: paymentMethod.card.exp_year,
  //       country: paymentMethod.card.country,
  //     }));


  //     console.log("response", response)
      
  //     if (response?.payload?.success) {
  //       dispatch(updateAccount({ data: userDataToSave }));
  //       setMessage("Se valido el metodo de pago correctamente");
  //     } else {
  //       setMessage(result?.error?.message);
  //     }
  //   }

  // };

  const handleCardNumberChange = (event) => {
    setCardNumber(event.complete);
  };

  const handleExpiryChange = (event) => {
    setExpirationDate(event.complete);
  };

  const handleCvcChange = (event) => {
    setSecurityCode(event.complete);
  };
  const [inputsEditing, setInputsEditing] = useState({
    email: false,
    zipCode: false,
    country: false,
  });

  const handleContactData = (field, value) => {
    const formattedValue = value;

    setBillingDetails((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${styles.upgradePlanContainer} ${isClosing ? styles.scaleDown : ""}`}
    >
      <HeaderCard
        title={
          <div className={styles.titleWithIcon}>
            <h3>{t("improvePlan")}</h3>
            <img src={greenStar} alt="greenStar" />
          </div>
        }
        setState={handleClose}
      >
        <Button
          headerStyle={{ all: "unset" }}
          action={() => navigate("/contact")}
        >
          <MoreInfoIcon className={styles.moreInfoContainer} />
        </Button>
      </HeaderCard>
      <div className={styles.content}>
        <div className={styles.rightContainer}>
          <span className={styles.lightText}>{t("billingFirstDay")}</span>
          <h2 className={styles.upgradePlanTitle}>{t("payMethod")}</h2>
          <div
            className={`${styles.paymentMethodsContainer} ${styles.paymentMethodsContainerGrid}`}
          >
            {paymentMethods?.map((method, index) => (
              <PaymentSingleOption
                key={index}
                {...method}
                paymentMethod={selectedPaymentOption}
                setPaymentMethod={setSelectedPaymentOption}
                showDate={false}
              />
            ))}
          </div>

          <div className={styles.separator} />
          <span className={styles.lightTextRight}>
            {t("localTaxesNotIncluded")}
          </span>
          <div className={styles.greenTag}>
            <img src={greenTagIcon} alt="greenTagIcon" />
            <span className={styles.greenText}>{t("addAffiliateCode")}</span>
          </div>
          <div className={styles.validateContainer}>
            <input
              className={styles.validateInput}
              type="text"
              value={afiliatedCode}
              placeholder="0000"
              onChange={(e) => {
                const value = e.target.value;
                setAfiliatedCode(value);
              }}
              onKeyDown={(e) => {
                if (e.key === "e" || e.key === "+" || e.key === "-") {
                  e.preventDefault();
                }
              }}
            />
            <span className={styles.validateButton}>{t("validate")}</span>
          </div>
          <div className={styles.spacedBetween}>
            <span>{t("discount")}</span>
            <span style={{ color: "#929598" }}>10 %</span>
          </div>
          <div className={styles.separator} />
          <button
            onClick={() => {
              handleSaveData();
            }}
            className={styles.upgradePlanButton}
          >
            {isProcessing ? (
              <span>{t("processing")}</span>
            ) : (
              <span>
                {t("improvePlan")}
                <strong> {selectedPlan}</strong>
              </span>
            )}
          </button>
          <div className={styles.currencyContainer}>
            {t("pricesIn")}
            <span onClick={() => setShowSelectCurrencyPopup(true)}>
              {t("changeCurrency")}
            </span>
          </div>
          <p className={styles.bottomText}>
            * {t("obtain")}{" "}
            <a href="/help/yourAccount" className={styles.link}>
              {t("moreInformation")}
            </a>{" "}
            {t("aboutTaxesDuties")}
          </p>
        </div>
        <div className={styles.leftContainer}>
          <h2 className={styles.upgradePlanTitle}>{t("pay")}</h2>
          <div className={styles.stripeContainerFlex}>
            <div>
              <span>{t('cardNumber')}</span>
              <CardNumberElement
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#424770",
                      backgroundColor: "#f0f0f0",
                      padding: "12px",
                      borderRadius: "4px",
                      lineHeight: "24px",
                      iconColor: "#666EE8",
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                    invalid: {
                      color: "#9e2146",
                      iconColor: "#9e2146",
                    },
                  },
                  hideIcon: false,
                  disableLink: true,
                }}
                onChange={handleCardNumberChange}
              />
            </div>
          </div>

          <div className={styles.stripeContainerFlex}>
            <div>
              <span>{t('expiryDate')}</span>
              <CardExpiryElement
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#424770",
                      backgroundColor: "#f0f0f0",
                      width: "100%",
                      padding: "10px",
                      borderRadius: "4px",
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                    invalid: {
                      color: "#9e2146",
                    },
                  },
                  disableLink: true,
                }}
                onChange={handleExpiryChange}
              />
            </div>
            <div>
              <span>{t('securityCode')}</span>
              <CardCvcElement
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#424770",
                      backgroundColor: "#f0f0f0",
                      width: "100%",
                      borderRadius: "4px",
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                    invalid: {
                      color: "#9e2146",
                    },
                  },
                  disableLink: true,
                }}
                onChange={handleCvcChange}
              />
            </div>
          </div>
          <span
            style={{
              color:
                message !== t('common.errorProcessingRequest')
                  ? "green"
                  : "red",
            }}
          >
            {message}
          </span>
          <CheckboxWithText
            state={savePaymentInfo}
            setState={setSavePaymentInfo}
            text={t("savePaymentInformation")}
          />
          <h3>{t('billingDetails')}</h3>
          <DetailsBillLabel
            user={user}
            billingDetails={billingDetails}
            setBillingDetails={setBillingDetails}
            handleSave={() => handleSaveUpgrade(stripe, elements, billingDetails, user, dispatch,CardNumberElement,setMessage,updateAccount,attachCustomPaymentMethod,t)}
          />
        </div>
      </div>
    </div>
  );
};

const ShowPaymentMethodsModal = ({
  user,
  isClosing,
  handleClose,
  selectedCurrentPaymentMethond,
  currentPaymentMethods,
  setSelectedCurrentPaymentMethod,
  handleSave,
  billingDetails,
  setBillingDetails,
}) => {
  const { t } = useTranslation("navbarAdmin");
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [payMethods, setPaymethods] = useState([])
  const [userData, setUserData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    setUserData(user)
    setPaymethods(Array.isArray(user?.payMethod) ? user.payMethod : [])
    setIsLoading(false)
  }, [user])

  const handleSaveUser = (data) => {
    if (data) {

      const userDataToSave = {
        ...user,
        payMethod: data,
      };

      dispatch(updateAccount({ data: userDataToSave }));
    }
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${styles.upgradePlanContainer} ${isClosing ? styles.scaleDown : ""}`}
    >
      <HeaderCard
        title={
          <div className={styles.titleWithIcon}>
            <h3>{t("improvePlan")}</h3>
            <img src={greenStar} alt="greenStar" />
          </div>
        }
        setState={handleClose}
      ></HeaderCard>
      <div className={styles.content}>
        <div
          className={styles.leftContainer}
          style={{
            borderRight: "1px solid #E3E3E3",
            paddingBottom: "24px",
            width: "100%",
          }}
        >
          <h2 className={styles.upgradePlanTitle}>{t("payMethod")}</h2>
          <div

            className={styles.spacedBetween}
          >
            <span>
              {
                Array.isArray(userData?.payMethod) ?
                  userData.payMethod.find((method) => method.default)?.type || "" : ""
              }{" "}
              {t("endingIn")}{" "}
              {
                Array.isArray(userData?.payMethod) ?
                  userData.payMethod.find((method) => method.default)?.last4 || "" : ""
              }
            </span>


          </div>
          <div className={styles.paymentMethodsContainer}>
            {isLoading ? (
              <div className={styles.loadingContainer}>
                <span>{t("loading")}</span>
              </div>
            ) : Array.isArray(userData?.payMethod) && userData.payMethod.length > 0 ? (
              [...userData.payMethod]
                .sort((a, b) => (b.default === true) - (a.default === true))
                .map((method, index) => (
                  <PaymentSingleOption
                    key={index}
                    {...method}
                    isDefault={method.default}
                    setPaymethods={setUserData}
                    payMethods={userData.payMethod}
                    onSaveUser={handleSaveUser}
                  />
                ))
            ) : (
              <div className={styles.noPaymentMethods}>
                <span>{t("noPaymentMethods")}</span>
              </div>
            )}
          </div>
          <strong
            onClick={() => {
              const currentPath = location.pathname;

              const cleanedPath = currentPath.replace(/\/settings\/[^/]+$/, '');

              navigate(`${cleanedPath}/settings/account`);
              handleClose()
            }}
            className={styles.addPaymentMethod}
          >
            {t("addPayMethod")}
          </strong>
          <DetailsBillLabel
            user={user}
            billingDetails={billingDetails}
            setBillingDetails={setBillingDetails}
            handleSave={handleSave}
          />
        </div>
      </div>
    </div>
  );
};

const UpgradePlan = ({
  onClose,
  setShowSelectCurrencyPopup,
  setSeeHistory,
  seeHistory,
  isAnimating,
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation("navbarAdmin");
  const { user } = useSelector((state) => state.user);
  const [selectedModal, setSelectedModal] = useState("upgradePlan");
  const [billingDetails, setBillingDetails] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(user?.userPlan || "Plus");

  useEffect(() => {
    if (user?.billingDetails) {
      setBillingDetails([...user.billingDetails]);
    }
  }, [user]);

  const [cardNumber, setCardNumber] = useState(
    user?.payMethod?.cardNumber || ""
  );
  const [expirationDate, setExpirationDate] = useState(
    user?.payMethod?.expirationDate || ""
  );
  const [securityCode, setSecurityCode] = useState(
    user?.payMethod?.securityCode || ""
  );
  const [email, setEmail] = useState(
    user?.facturationEmail || user?.email || ""
  );
  const [areaCode, setAreaCode] = useState(user?.areaCode || "");
  const [country, setCountry] = useState(user?.country || "");
  const [savePaymentInfo, setSavePaymentInfo] = useState(true);
  const [afiliatedCode, setAfiliatedCode] = useState(
    user?.referralCode || localStorage.getItem("referralCode")
  );
  const [showUpdatedSuccessfully, setShowUpdatedSuccessfully] = useState(false);
  const [selectedPaymentOption, setSelectedPaymentOption] = useState(
    user?.payMethod?.paymentMethod || "creditCard"
  );
  const [selectedCurrentPaymentMethond, setSelectedCurrentPaymentMethod] =
    useState(user?.payMethod?.paymentMethod || "gPay");
  const [isClosing, setIsClosing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setAfiliatedCode(localStorage.getItem("referralCode"));
  }, [localStorage.getItem("referralCode")]);

  useCloseOnEsc(onClose);

  useEffect(() => {
    if (user.paymentMethodId) {
      setSelectedModal("methodPlan");
    }
  }, [user]);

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
        referralCode: afiliatedCode,
        paymentMethod: {
          method: selectedPaymentOption,
          details: {
          },
        },
      };

      const response = await dispatch(
        attachCustomPaymentMethod({
          cardNumber,
          expirationDate,
          securityCode,
        })
      );

      const _response = await dispatch(
        updateAccount({
          data: afiliatedCode,
        })
      );






      setShowUpdatedSuccessfully(true);
    } catch (error) {
      console.error("Error during update or payment intent creation:", error);
    } finally {
      setIsProcessing(false);
    }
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


  const handleSave = async () => {
    const userDataToSave = {
      id: user.id,
      billingDetails: billingDetails,
    };
    dispatch(updateAccount({ data: userDataToSave }));
  };

  const publicKey =
    "pk_test_51RN35zQ4aaP8AJy7HHcwnhM2EqrDNRyPWIohL4cTCQTV7xdeDcKjkYNrcY1yXZeDdcRaUIyupOujuQCgigStxkXZ001iU32eOG"
    // "pk_live_51RU836ArbxvCEfvZCcefKJ0VvOkw9ZxQa5XsZiltbdqoA21LcGKLJU6WkKZUJuUge4g34NEoURvF41n9KcFGe79y00vmB4eBWo";
  const [stripePromise, setStripePromise] = useState(null);

  useEffect(() => {
    setStripePromise(loadStripe(publicKey));
  }, []);

  return (
    <div
      onClick={handleClose}
      className={`${styles.modalContainer} ${isClosing ? styles.fadeOut : ""}`}
    >
      {user?.payMethod?.length == 0 || !user?.payMethod ? (
        <Elements stripe={stripePromise}>
          <UpgradePlanModal
            user={user}
            isClosing={isClosing}
            handleClose={handleClose}
            selectedPaymentOption={selectedPaymentOption}
            setSelectedPaymentOption={setSelectedPaymentOption}
            afiliatedCode={afiliatedCode}
            setAfiliatedCode={setAfiliatedCode}
            handleSaveData={handleSaveData}
            selectedPlan={selectedPlan}
            setCardNumber={setCardNumber}
            setExpirationDate={setExpirationDate}
            isProcessing={isProcessing}
            expirationDate={expirationDate}
            selectedCurrentPaymentMethond={selectedCurrentPaymentMethond}
            cardNumber={cardNumber}
            securityCode={securityCode}
            handleExpirationChange={handleExpirationChange}
            savePaymentInfo={savePaymentInfo}
            setSavePaymentInfo={setSavePaymentInfo}
            setSecurityCode={setSecurityCode}
            setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          />
        </Elements>
      ) : (
        <ShowPaymentMethodsModal
          user={user}
          isClosing={isClosing}
          handleClose={handleClose}
          selectedCurrentPaymentMethond={selectedCurrentPaymentMethond}
          setSelectedCurrentPaymentMethod={setSelectedCurrentPaymentMethod}
          handleSave={handleSave}
          billingDetails={billingDetails}
          setBillingDetails={setBillingDetails}
        />
      )}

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
