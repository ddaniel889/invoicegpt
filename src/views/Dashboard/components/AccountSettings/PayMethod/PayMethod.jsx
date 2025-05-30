import React, { useEffect, useState } from "react";
import styles from "./PayMethod.module.css";
import { useTranslation } from "react-i18next";
import visa from "../../../assets/visaPayment.png";
import mastercard from "../../../assets/mastercardPayment.png";
import americanexpress from "../../../assets/americanExpressPayment.png";
import paypal from "../../../assets/paypalPayment.png";
import gpay from "../../../assets/gPayment.png";
import metamask from "../../../assets/metamaskPayment.png";
import coinbase from "../../../assets/coinbasePayment.png";
import creditCard from "../../../assets/creditCardIcon.png";
import Button from "../../Button/Button";

const defaultPaymentMethods = [
  {
    value: "creditCard",
    label: "Credit Card",
    images: [visa, mastercard, americanexpress],
  },
  {
    value: "paypal",
    label: "Paypal",
    images: [paypal],
  },
  {
    value: "gPay",
    label: "Google Pay",
    images: [gpay],
  },
  {
    value: "crypto",
    label: "Crypto",
    images: [metamask, coinbase],
  },
];

const PayMethod = ({ userData, setUserData }) => {
  const { t } = useTranslation("accountSetting");


  // Función para sincronizar el estado local con userData
  const updateUserDataPayMethods = (newPayMethods) => {
    setPayMethods(newPayMethods);
    setUserData((prev) => ({
      ...prev,
      payMethod: newPayMethods,
    }));
  };



  // Función para actualizar un método de pago en específico por índice

  const [editingPayMethod, setEditingPayMethod] = useState(true);
  const [payMethods, setPayMethods] = useState([]);

  // useEffect(() => {
  //   setPayMethods(Array.isArray(userData.payMethod) ? userData.payMethod : []);
  // }, [userData]);

  // Ahora es un arreglo de métodos de pago
  useEffect(() => {
    if (userData?.payMethod) {
      // console.log("userData.payMethod", userData.payMethod);
      // setPayMethods([...userData.payMethod]);
      setPayMethods(Array.isArray(userData.payMethod) ? userData.payMethod : []);
    }
  }, [userData]);
  // Solo actualiza el estado local payMethods
  const handleAddPayMethod = () => {
    setPayMethods((prev) => [
      ...prev,
      {
        paymentMethod: "creditCard",
        cardNumber: "",
        expirationDate: "",
        securityCode: "",
      },
    ]);
  };

  // Actualiza el método de pago localmente
  const updatePayMethodAtIndex = (index, updatedData) => {
    setPayMethods((prev) => {
      const newMethods = [...prev];
      newMethods[index] = {
        ...newMethods[index],
        ...updatedData,
      };
      return newMethods;
    });
  };

  // Función que guarda el estado local en userData
  const handleSavePayMethods = () => {
    setUserData((prev) => ({
      ...prev,
      payMethod: payMethods,
    }));
  };
  return (
    <label
      className={styles.payMethodContainer}
      onClick={(e) => {
        if (e.target.tagName !== "INPUT") {
          e.preventDefault();
        }
      }}
    >
      <div className={styles.row}>
        <p>{t("payMethods")}</p>
       <div className={styles.btnContainerPayMethod}>
       <Button type="white" headerStyle={{ borderRadius: "999px" }} action={handleAddPayMethod}>
            {t("add")}
          </Button>
          <Button action={handleSavePayMethods}>{t("save")}</Button>
       </div>
      </div>
      {/* <span style={{ color: "#71717a", marginTop: "10px" }}>{t("unknown")}</span> */}

      {payMethods.length === 0 && (
       <span style={{ color: "#71717a", marginTop: "10px" }}>{t("unknown")}</span>
      )}

      {payMethods.map((payMethod, index) => (
        <div key={index} className={styles.payContainer} style={{ marginBottom: "20px" }}>
          <div>
            <div className={styles.paymentMethod}>
              {defaultPaymentMethods.map((method) => (
                <div key={method.value} className={styles.paymentContainer}>
                  <input
                    type="radio"
                    name={`paymentMethod-${index}`}
                    disabled={method.value !== "creditCard"}
                    value={method.value}
                    checked={payMethod.paymentMethod === method.value}
                    onChange={() =>
                      updatePayMethodAtIndex(index, { paymentMethod: method.value })
                    }
                  />
                  <div className={styles.paymentContainer}>
                    {method.images.map((imgSrc, i) => (
                      <div key={i} className={styles.paymentImage}>
                        <img src={imgSrc} alt={`${method.label} logo`} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {(payMethod.paymentMethod === "creditCard" || payMethod.paymentMethod === "paypal") && (
            <>
              <div style={{ marginTop: "10px" }}>
                <div className={styles.row}>{t("cardNumber")}</div>
                <div className={styles.inputContainer}>
                  <input
                    type="text"
                    placeholder="1234 1234 1234 1234"
                    className={styles.input}
                    disabled={!editingPayMethod}
                    name="cardNumber"
                    value={payMethod.cardNumber || ""}
                    onChange={(e) =>
                      updatePayMethodAtIndex(index, { cardNumber: e.target.value })
                    }
                  />
                  <img src={creditCard} alt="Credit Card Icon" className={styles.icon} />
                </div>
              </div>
              <div
               className={styles.expirationDateSecurityCodeContainer}
              >
                <div>
                  {t("expirationDate")}
                    <input
                      type="text"
                      name="expirationDate"
                      value={payMethod.expirationDate || ""}
                      disabled={!editingPayMethod}
                      onChange={(e) =>
                        updatePayMethodAtIndex(index, { expirationDate: e.target.value })
                      }
                      placeholder="MM/YY"
                      className={styles.numberInput}
                    />
                </div>
                <div>
                  {t("securityCode")}
                    <input
                      name="securityCode"
                      type="password"
                      value={payMethod.securityCode || ""}
                      disabled={!editingPayMethod}
                      onChange={(e) =>
                        updatePayMethodAtIndex(index, { securityCode: e.target.value })
                      }
                      maxLength={3}
                      placeholder="***"
                      className={styles.numberInput}
                    />
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </label>
  );
};

export default PayMethod;
