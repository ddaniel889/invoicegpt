import React, { useEffect, useState } from 'react'
import styles from './PayMethod.module.css'
import { useTranslation } from 'react-i18next';
import visa from "../../../assets/visaPayment.png";
import mastercard from "../../../assets/mastercardPayment.png";
import americanexpress from "../../../assets/americanExpressPayment.png";
import paypal from "../../../assets/paypalPayment.png";
import gpay from "../../../assets/gPayment.png";
import metamask from "../../../assets/metamaskPayment.png";
import coinbase from "../../../assets/coinbasePayment.png";
import creditCard from "../../../assets/creditCardIcon.png";
const PayMethod = ({userData,setUserData}) => {
    const { t } = useTranslation("accountSetting");

  
    const [editingPayMethod, setEditingPayMethod] = useState(false);
  

  
    const [payMethod, setPaymethod] = useState({});
  
    useEffect(() => {
      setPaymethod(userData.payMethod);
    }, [userData]);
  
  return (
    <label className={styles.payMethodContainer}
    onClick={(e) => {
      if (e.target.tagName !== "INPUT") {
        e.preventDefault(); // Solo cancela si el click NO fue al input
      }
    }}
  >
    <div className={styles.row}>
      <p>{t("payMethods")}</p>
      <div
        className={styles.button}
        type="button"
        onClick={(e) => {
          setEditingPayMethod((prev) => !prev);
          if (editingPayMethod) {
            setUserData((prev) => ({
              ...prev,
              payMethod: { ...payMethod },
            }));
          }
        }}
      >
        {!editingPayMethod ? t("add") : t("save")}
      </div>
    </div>
    <span
      style={{
        color: "#71717a",
        marginTop: "10px",
      }}
    >
      {t("unknown")}
    </span>
    {true && (
      <>
        <div className={styles.payContainer}>
          <div>
            <div className={styles.paymentMethod}>
              <input
                type="radio"
                name="paymentMethod"
                disabled={!editingPayMethod}
                value="creditCard"
                checked={payMethod?.paymentMethod === "creditCard"}
                onChange={() =>
                  setPaymethod((prev) => ({
                    ...prev,
                    paymentMethod: "creditCard",
                  }))
                }
              />
              <div className={styles.paymentContainer}>
                <div className={styles.paymentImage}>
                  <img src={visa} alt="Visa logo" />
                </div>
                <div className={styles.paymentImage}>
                  <img src={mastercard} alt="Mastercard logo" />
                </div>
                <div className={styles.paymentImage}>
                  <img
                    src={americanexpress}
                    alt="American Express logo"
                  />
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className={styles.paymentMethod}>
              <input
                type="radio"
                name="paymentMethod"
                disabled={!editingPayMethod}
                value="paypal"
                checked={payMethod?.paymentMethod === "paypal"}
                onChange={() =>
                  setPaymethod((prev) => ({
                    ...prev,
                    paymentMethod: "paypal",
                  }))
                }
              />
              <div className={styles.paymentImage}>
                <img src={paypal} alt="Paypal logo" />
              </div>
            </div>
          </div>
          <div>
            <div className={styles.paymentMethod}>
              <input
                type="radio"
                name="paymentMethod"
                disabled={!editingPayMethod}
                value="gPay"
                checked={payMethod?.paymentMethod === "gPay"}
                onChange={() =>
                  setPaymethod((prev) => ({
                    ...prev,
                    paymentMethod: "gPay",
                  }))
                }
              />
              <div className={styles.paymentImage}>
                <img src={gpay} alt="Google pay logo" />
              </div>
            </div>
          </div>
          <div>
            <div className={styles.paymentMethod}>
              <input
                type="radio"
                name="paymentMethod"
                disabled={!editingPayMethod}
                value="crypto"
                checked={payMethod?.paymentMethod === "crypto"}
                onChange={() =>
                  setPaymethod((prev) => ({
                    ...prev,
                    paymentMethod: "crypto",
                  }))
                }
              />
              <div className={styles.paymentContainer}>
                <div className={styles.paymentImage}>
                  <img src={metamask} alt="Metamask logo" />
                </div>
                <div className={styles.paymentImage}>
                  <img src={coinbase} alt="CoinBase logo" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: "10px" }}>
          <div className={styles.row}>{t("cardNumber")}</div>
          <div className={styles.inputContainer}>
            <input
              type="text"
              placeholder="1234 1234 1234 1234"
              className={styles.input}
              disabled={!editingPayMethod}
              name="cardNumber"
              value={payMethod?.cardNumber}
              onChange={(e) =>
                setPaymethod((prev) => ({
                  ...prev,
                  cardNumber: e.target.value,
                }))
              }
            />
            <img
              src={creditCard}
              alt="Credit Card Icon"
              className={styles.icon}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <div>
            {t("expirationDate")}
            <div className={styles.phoneInputs}>
              <input
                type="text"
                name="expirationDate"
                value={payMethod?.expirationDate}
                disabled={!editingPayMethod}
                onChange={(e) =>
                  setPaymethod((prev) => ({
                    ...prev,
                    expirationDate: e.target.value,
                  }))
                }
                placeholder="MM/YY"
                className={styles.numberInput}
              />
            </div>
          </div>
          <div>
            {t("securityCode")}
            <div className={styles.phoneInputs}>
              <input
                name="securityCode"
                type="password"
                value={payMethod?.securityCode}
                disabled={!editingPayMethod}
                onChange={(e) =>
                  setPaymethod((prev) => ({
                    ...prev,
                    securityCode: e.target.value,
                  }))
                }
                maxLength={3}
                placeholder="***"
                className={styles.numberInput}
              />
            </div>
          </div>
        </div>
      </>
    )}
  </label>
  )
}

export default PayMethod