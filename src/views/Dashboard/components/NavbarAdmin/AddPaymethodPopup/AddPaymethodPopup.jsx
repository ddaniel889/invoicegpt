import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { useTranslation } from "react-i18next";
import { loadStripe } from "@stripe/stripe-js";
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import styles from "./AddPaymethodPopup.module.css";
import Button from "../../Button/Button";

import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../../HeaderCard/HeaderCard";

import { updateAccount } from "../../../../../actions/user";
import { attachCustomPaymentMethod } from "../../../../../actions/stripe";
import { handleSaveUpgrade } from "../../../../../utils/createPaymethod";

const StripeCardForm = ({ 
  setMessage, 
  message, 
  onClose 
}) => {
  const { t } = useTranslation("navbarAdmin");
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch()
  const [cardNumber, setCardNumber] = useState();
  const [expirationDate, setExpirationDate] = useState();
  const [securityCode, setSecurityCode] = useState();
  const [billingDetails, setBillingDetails] = useState([]);

  useEffect(() => {
    if (user?.billingDetails) {
      setBillingDetails([...user.billingDetails]);
    }
  }, [user]);

  const stripe = useStripe();
  const elements = useElements();







  
  const handleCardNumberChange = (event) => {
    setCardNumber(event.complete);
  };

  const handleExpiryChange = (event) => {
    setExpirationDate(event.complete);
  };

  const handleCvcChange = (event) => {
    setSecurityCode(event.complete);
  };
  return (
    <div className={styles.contentContainer}>
    <HeaderCard
        title={
          <div className={styles.titleWithIcon}>
            <h3>{t("createPayMethod")}</h3>
          </div>
        }
        setState={onClose}
      >
        <Button action={() => handleSaveUpgrade(stripe, elements, billingDetails, user, dispatch,CardNumberElement,setMessage,updateAccount,attachCustomPaymentMethod,t)}>{t("create")}</Button>
      </HeaderCard>
    <div className={styles.content}>
    <div className={styles.stripeContainerFlex}>
        <div>
          <span>{t("cardNumber")}</span>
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
          <span>{t("expiryDate")}</span>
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
          <span>{t("securityCode")}</span>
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

    </div>
    </div>
  );
};

const AddPaymethodPopup = ({ setShowAddPayMethodPopup }) => {
  const { t } = useTranslation("navbarAdmin");
  const [message, setMessage] = useState("");
  const [stripePromise, setStripePromise] = useState(null);

  const publicKey = "pk_test_51RN35zQ4aaP8AJy7HHcwnhM2EqrDNRyPWIohL4cTCQTV7xdeDcKjkYNrcY1yXZeDdcRaUIyupOujuQCgigStxkXZ001iU32eOG";

  useEffect(() => {
    setStripePromise(loadStripe(publicKey));
  }, []);

  const handleClose = () => {
    setShowAddPayMethodPopup(false);
  };

  return (
    <ModalBlackBgTemplate
      close={handleClose}
      customStyle={{ maxWidth: "400px", minHeight: "fit-content" }}
    >
   

      {stripePromise && (
        <Elements stripe={stripePromise}>
          <StripeCardForm
            setMessage={setMessage}
            message={message}
            onClose={handleClose}
          />
        </Elements>
      )}
    </ModalBlackBgTemplate>
  );
};

export default AddPaymethodPopup;
