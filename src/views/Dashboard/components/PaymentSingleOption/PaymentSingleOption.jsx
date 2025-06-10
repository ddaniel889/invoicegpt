import React, { useState } from "react";
import styles from "./PaymentSingleOption.module.css";
import checkedCircle from "../../assets/checkedCircle.svg";
import uncheckedCircle from "../../assets/uncheckedCircle.svg";
import visaIcon from "../../assets/visaIcon.svg";
import {agoDate} from "../../../../utils/agoDateUtil";
import { useDispatch } from "react-redux";
import { defaultPaymentIntent } from "../../../../actions/stripe";
import { updateAccount } from "../../../../actions/user";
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
  onSaveUser
}) => {
  const [cvcNumber, setCvcNumber] = useState("");
   const paymentIcons = [
    { type: "visa", icon: visaIcon },
    { type: "creditCard", icon: visaIcon },

  ];
  const dispatch = useDispatch()
  
  const matchedIcon = paymentIcons.find((item) => item.type === type);

  return (
    <div key={id} className={`${styles.paymentSingleOptionContainer} ${disabledInput && styles.paymentSingleOptionContainerDisabled}`} >
     
         <input
        type="radio"
        id={id}
        name="paymentMethod"
        checked={isDefault}
        onChange={async () => {
          // await dispatch(defaultPaymentIntent({ paymentMethodId: id }));
          
          const updatedPayMethods = payMethods.map((method) => ({
            ...method,
            default: method.id === id, // Solo este método tendrá default: true
          }));
          
          setPaymethods((prev) => ({
            ...prev,
            payMethod:updatedPayMethods
          }));
     
  // Forzamos el update en el siguiente ciclo del event loop
  setTimeout(() => {
    onSaveUser(updatedPayMethods);
  }, 0);

        
        }}
        
        className={disabledInput &&  styles.radioInputDisabled}
        disabled={disabledInput}
      />
      
      <div className={styles.paymentSingleOptionIcons}>
      {matchedIcon && (
          <div className={styles.iconWrapper}>
            <img src={matchedIcon.icon} alt={type} />
          </div>
        )}
      </div>
      {type && (
        <div className={styles.paymentSingleOptionText}>
          <div>{type}</div>
          <span>***** **** ***** {last4}</span>
        </div>
      )}
      {agoDate({dateString: createdAt})}
      {/* <AgoDate dateString={createdAt} />  */}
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
