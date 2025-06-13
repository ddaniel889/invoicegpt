import React, { useState } from "react";
import styles from "./PaymentSingleOption.module.css";
// import checkedCircle from "../../assets/checkedCircle.svg";
// import uncheckedCircle from "../../assets/uncheckedCircle.svg";
import visaIcon from "../../assets/visaIcon.svg";

import mastercardIcon from "../../assets/mastercardIcon.svg";
import americanIcon from "../../assets/americanIcon.svg";
import paypalIcon from "../../assets/paypalIcon.svg";
import gPayIcon from "../../assets/gPayIcon.svg";
import applePayIcon from "../../assets/applePayIcon.svg";
import stripeIcon from "../../assets/stripeIcon.svg";
import metamaskIcon from "../../assets/metamaskIcon.svg";
import coinbaseIcon from "../../assets/coinbaseIcon.svg";
import { formatAgoDate } from "../../../../utils/agoDateUtil";

import { useDispatch } from "react-redux";
// import { defaultPaymentIntent } from "../../../../actions/stripe";
// import { updateAccount } from "../../../../actions/user";
const PaymentSingleOption = ({
  icons,
  name,
  id,
  disabledInput,
  type,
  last4,
  isDefault,
  exp_month,
  exp_year,
  createdAt,
  setPaymethods,
  payMethods,
  onSaveUser,
  showDate = true
}) => {
  const [cvcNumber, setCvcNumber] = useState("");
  const paymentIcons = [
    { type: "visa", icon: visaIcon },
    { type: "creditCard", icon: visaIcon },
    { type: "creditCard", icon: mastercardIcon },
    { type: "creditCard", icon: americanIcon },
    { type: "paypal", icon: paypalIcon },
    { type: "gPay", icon: gPayIcon },
    { type: "applePay", icon: applePayIcon },
    { type: "stripe", icon: stripeIcon },
    { type: "metamask", icon: metamaskIcon },
    { type: "crypto", icon: coinbaseIcon },

  ];
  const dispatch = useDispatch()

  const matchedIcons = paymentIcons.filter((item) => item.type === type);


  return (
    <div key={id} className={`${styles.paymentSingleOptionContainer} ${disabledInput && styles.paymentSingleOptionContainerDisabled}`} >

      <input
        type="radio"
        id={id}
        name="paymentMethod"
        checked={isDefault}
        onChange={async () => {
          // await dispatch(defaultPaymentIntent({ paymentMethodId: id }));
          if (!Array.isArray(payMethods)) return;
          const updatedPayMethods = payMethods.map((method) => ({
            ...method,
            default: method.id === id, // Solo este método tendrá default: true
          }));

          setPaymethods((prev) => ({
            ...prev,
            payMethod: updatedPayMethods
          }));

          // Forzamos el update en el siguiente ciclo del event loop
          setTimeout(() => {
            onSaveUser(updatedPayMethods);
          }, 0);


        }}

        className={disabledInput && styles.radioInputDisabled}
        disabled={disabledInput}
      />

      <div className={styles.paymentSingleOptionIcons}>
        {matchedIcons.map((item, index) => (
          <div key={index} className={styles.iconWrapper}>
            <img src={item.icon} alt={type} />
          </div>
        ))}
      </div>

      {type && showDate && (
        <div className={styles.paymentSingleOptionText}>
          <div>{type}</div>
          <span>***** **** ***** {last4}</span>
        </div>
      )}

      {showDate && formatAgoDate(createdAt,t)}
      {/* {showDate && (
        <AgoDate dateString={createdAt} />
      )} */}


      {/* {exp_month && (

  <div className={styles.paymentExpirationDate}>
     {exp_month}/
     {exp_year}
     </div>
    )} */}
      {/* <input
          className={styles.cvcInput}
          value={cvcNumber}
          type="number"
          placeholder="CVC"
          onChange={(e) => {
            const value = e.target.value;
            if (value.length <= 3) {
              setCvcNumber(value);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "e" || e.key === "+" || e.key === "-") {
              e.preventDefault();
            }
          }}
        /> */}
    </div>
  );
};

export default PaymentSingleOption;
