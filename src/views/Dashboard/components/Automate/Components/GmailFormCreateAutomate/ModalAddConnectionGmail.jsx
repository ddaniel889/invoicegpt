import React, { useEffect, useState } from "react";
import LabelInputComponent from "../../../LabelInputComponent/LabelInputComponent";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import { ReactComponent as GmailIcon } from "../../../../assets/gmail.svg";
import { ReactComponent as OutlookIcon } from "../../../../assets/outlook.svg";
import { ReactComponent as EmailIcon } from "../../../../assets/email-icon-connection.svg";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import styles from "./ModalAddConnectionGmail.module.css";
import { ReactComponent as Gmail } from "../../../../assets/gmail-icon.svg";
import Button from "../../../Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { ReactComponent as EyePassword } from "../../../../assets/eyePassword.svg";
import { ReactComponent as EyePasswordSlash } from "../../../../assets/eyePasswordSlash.svg";

import { addAuth } from "@src/actions/automate";
import { addConnectionAutomationsByGmail } from "../../../../../../actions/automate";
import Advertency from "../Advertency/Advertency";
import { div } from "@tensorflow/tfjs";
import { setAddConnectionAutomationsByGmail } from "../../../../../../slices/automateSlices";

const ModalAddConnectionGmail = ({ close }) => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [appPassword, setAppPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorPopup, setErrorPopup] = useState(""); // New state for error messages
  const globalState = useSelector((state) => state.automate);
  const [connectionSuccefull, setConnectionSuccefull] = useState(false);

  console.log("globalState ==>", globalState);

  useEffect(() => {
    if (globalState.loading) {
      setConnectionSuccefull(true);
    } else if (!globalState.loading && connectionSuccefull) {
      setTimeout(() => {
        if (
          globalState.addConnectionAutomationsByGmail ===
          "Conexión a Gmail establecida con éxito"
        ) {
          close();
        }
      }, 1000);
    }
    
  }, [globalState.loading]);

  useEffect(() => {
    return () => {
      dispatch(setAddConnectionAutomationsByGmail())
    }
  }, [])
  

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
      password: appPassword,
    };

    console.log("Adding connection with values:", connection);
    dispatch(addConnectionAutomationsByGmail(connection));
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

        {/* <a
          href="https://myaccount.google.com/apppasswords"
          target="_blank"
          rel="noopener noreferrer"
        >
          Link
        </a> */}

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
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />
          {globalState.addConnectionAutomationsByGmail ===
            "Error al establecer conexión con Gmail" && (
              <Advertency
                text={"Datos incorrectes, verifica tu contraseña"}
                addConnection="https://myaccount.google.com/apppasswords"
              />
            )}
        </div>

        <Button action={handleAddConnection}>
          {/*   <div>Add Connection</div>
          {connectionSuccefull && (
            <div className={styles.scaleInCenter}>
              {globalState.addConnectionAutomationsByGmail ===
                "Conexión a Gmail establecida con éxito" &&
              !globalState.loading ? (
                <span className={styles.checkOk}>✓</span>
              ) : globalState.addConnectionAutomationsByGmail ===
                  "Error al establecer conexión con Gmail" &&
                !globalState.loading ? (
                <span>❌</span>
              ) : (
                <span className={styles.loader}></span>
              )}
            </div>
          )} */}
          {!globalState.loading && globalState.addConnectionAutomationsByGmail !==
          "Conexión a Gmail establecida con éxito" ? (
            <div>Add Connection</div>
          ) : globalState.addConnectionAutomationsByGmail ===
          "Conexión a Gmail establecida con éxito" ? <span className={styles.checkOk}>✓</span> : (
            <span className={styles.loader}></span>
          )}
        </Button>

        {/* {errorPopup && (
          <div className={styles.errorPopup}>
            <p>{errorPopup}</p>
          </div>
        )} */}
      </div>
    </AddConnectionModal>
  );
};

export default ModalAddConnectionGmail;
