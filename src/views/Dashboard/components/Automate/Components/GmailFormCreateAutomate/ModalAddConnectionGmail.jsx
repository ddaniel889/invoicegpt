import React, { useState } from "react";
import LabelInputComponent from "../../../LabelInputComponent/LabelInputComponent";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import { ReactComponent as GmailIcon } from "../../../../assets/gmail.svg";
import { ReactComponent as OutlookIcon } from "../../../../assets/outlook.svg";
import { ReactComponent as EmailIcon } from "../../../../assets/email-icon-connection.svg";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import styles from "./ModalAddConnectionGmail.module.css";
import { ReactComponent as Gmail } from "../../../../assets/gmail-icon.svg";
import Button from "../../../Button/Button";
import { useDispatch } from "react-redux";
import { ReactComponent as EyePassword } from "../../../../assets/eyePassword.svg";
import { ReactComponent as EyePasswordSlash } from "../../../../assets/eyePasswordSlash.svg";

import { addAuth } from "@src/actions/automate";

const ModalAddConnectionGmail = ({ close }) => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [appPassword, setAppPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorPopup, setErrorPopup] = useState(""); // New state for error messages

  const handleAddConnection = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const testEmail = (email) => emailRegex.test(email);

    const isEmailValid = testEmail(email);
    const isAppPasswordProvided = appPassword.trim() !== "";

    if (!isEmailValid) {
      setErrorPopup("Direccion de correo electrónico no válida.");
      return;
    }

    if (!isAppPasswordProvided) {
      setErrorPopup("Contraseña de aplicación es requerida.");
      return;
    }

    const connection = {
      type: "gmail",
      email,
      appPassword,
    };

    console.log("Adding connection with values:", connection);
    const resp = await dispatch(addAuth(connection));
    console.log("resp add connection", resp);
    close();
  };

  return (
    <AddConnectionModal
      close={close}
      type="Gmail"
      icon={<EmailIcon />}
      iconHeader={Gmail}
    >
      <div className={styles.gridContainer}>
        <div className={styles.signInOption}>
          <Gmail width={28} height={28} />
          <p>Sign in with Gmail</p>
        </div>
        <div style={{ position: "relative" }} onClick={() => setErrorPopup("")}>
          <LabelInputComponent
            value={email}
            setValue={setEmail}
            label="Usuario"
            placeholder="Tu dirección de email"
            inputType="email"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddConnection();
              }
            }}
          />
        </div>

        <a
          href="https://myaccount.google.com/apppasswords"
          target="_blank"
          rel="noopener noreferrer"
        >
          Link
        </a>

        <div style={{ position: "relative" }} onClick={() => setErrorPopup("")}>
          <LabelInputComponent
            value={appPassword}
            setValue={setAppPassword}
            label="Contraseña"
            placeholder="Contraseña de tu cuenta"
            inputType={showPassword ? "text" : "password"}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddConnection();
              }
            }}
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: "5px",
              position: "absolute",
              right: "0px", // Adjust as needed
              top: "50%", // Adjust as needed
            }}
          >
            {showPassword ? (
              <EyePassword className={styles.eye} />
            ) : (
              <EyePasswordSlash className={styles.eye} />
            )}
          </button>
        </div>

        <Button action={handleAddConnection}>
          <span>Add Connection</span>
        </Button>

        {errorPopup && (
          <div className={styles.errorPopup}>
            <p>{errorPopup}</p>
          </div>
        )}
      </div>
    </AddConnectionModal>
  );
};

export default ModalAddConnectionGmail;
