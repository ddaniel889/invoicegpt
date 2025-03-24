import React, { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import styles from "./StripeModal.module.css"; // Create and adjust this CSS file as needed
import { FaTimes } from "react-icons/fa";

const StripeModal = ({ onClose, onPaymentSuccess, clientSecret }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    const cardElement = elements.getElement(CardElement);

    const { setupIntent, error } = await stripe.confirmCardSetup(clientSecret, {
      payment_method: {
        card: cardElement,
      },
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    // If successful:
    onPaymentSuccess(setupIntent);
    onClose();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>
          <FaTimes />
        </button>
        <h2>Método de pago</h2>
        <p>
          Introduce los datos de la tarjeta para configurar el método de pago.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Card</label>
          <div className={styles.cardElementWrapper}>
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#32325d",
                    fontFamily: "Arial, sans-serif",
                    "::placeholder": { color: "#aab7c4" },
                  },
                  invalid: { color: "#fa755a" },
                },
              }}
            />
          </div>


          {errorMsg && <div className={styles.error}>{errorMsg}</div>}

          <button
            className={styles.submitButton}
            type="submit"
            disabled={!stripe || loading}
          >
            {loading ? "Procesando..." : "Configurar método de pago"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default StripeModal;
