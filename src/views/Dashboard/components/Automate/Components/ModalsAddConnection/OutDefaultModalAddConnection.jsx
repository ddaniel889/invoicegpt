import React, { useState } from "react";
import LabelInputComponent from "../../../LabelInputComponent/LabelInputComponent";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import styles from "./TelematelModalAddConnection.module.css";

const OutDefaultModalAddConnection = ({ close, addConnection, type, iconType }) => {
  const [host, setHost] = useState("");
  const [port, setPort] = useState("");
  const [clientId, setClientId] = useState("");
  const [secretKey, setSecretKey] = useState("");

  return (
    <AddConnectionModal
      headerColor={["#208DE6", "#135a94"]}
      close={close}
      type={type}
      icon={iconType}
      IconHeader={iconType}
    >
      <div className={styles.formContainer}>
        <LabelInputComponent
          label="Port"
          placeholder="Port"
          inputType="text"
          value={port}
          setValue={setPort}
        />

        <LabelInputComponent
          label="Host"
          placeholder="Host"
          inputType="text"
          value={host}
          setValue={setHost}
        />

        <LabelInputComponent
          label="Client ID"
          placeholder="Client ID"
          inputType="text"
          value={clientId}
          setValue={setClientId}
        />

        <LabelInputComponent
          label="Secret Key"
          placeholder="Secret Key"
          inputType="text"
          value={secretKey}
          setValue={setSecretKey}
        />

        <button
          onClick={() => {
            if (!host || !port || !clientId || !secretKey) {
              alert("Porfavor completa los campos");
              return;
            }
            addConnection({ host, port, clientId, secretKey });
            setHost("");
            setPort("");
            setClientId("");
            setSecretKey("");
            close();
          }}
          className={styles.addButton}
        >
          {iconType}
          <span className={styles.buttonText}>Add Connection</span>
        </button>
      </div>
    </AddConnectionModal>
  );
};

export default OutDefaultModalAddConnection;
