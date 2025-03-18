import React from "react";
import Advertency from "../../../Automate/Components/Advertency/Advertency";
import Button from "../../../Button/Button";
import styles from "./Security.module.css";
const Security = () => {
  return (
    <div className={styles.SecurityContainer}>
      <Advertency
        text={"Se ha enviado un email con el código de verificación"}
      />
      <Advertency text={"Has cambiado tu contraseña con éxito"} />

      <div className={styles.securityLabel}>
        <p>Email</p>
        <div className={styles.rightSide}>
          <div className={styles.inputWrapper}>
            <input type="text" placeholder="john.doe@gmail.com" />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }}>
              Cambiar
            </Button>
          </div>
          <div className={styles.inputWrapper}>
            <input type="text" placeholder="Código" />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }}>
              Cambiar
            </Button>
          </div>
        </div>
      </div>
      <div className={styles.securityLabel}>
        <p>Contraseña</p>
        <div className={styles.rightSide}>
          <div className={styles.inputWrapper}>
            <input type="text" placeholder="john.doe@gmail.com" />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }}>
              Cambiar
            </Button>
          </div>
          <div className={styles.inputWrapper}>
            <input type="text" placeholder="Código" />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }}>
              Cambiar
            </Button>
          </div>
        </div>
      </div>
      <div className={styles.securityLabel}>
        <div className={styles.info}>
          <p>Multi-factor authentication</p>
          <span>
            Require an extra security challenge when logging in. If you are
            unable to pass this challenge, you will have the option to recover
            your account via email.
          </span>
        </div>
        <Button headerStyle={{ borderRadius: "999px" }} type="white">
          Enable
        </Button>
      </div>
      <div className={styles.securityLabel}>
        <div className={styles.info}>
          <p>Log out of all devices</p>
          <span>
            Log out of all active sessions across all devices, including your
            current session. It may take up to 30 minutes for other devices to
            be logged out.
          </span>
        </div>
        <Button headerStyle={{ borderRadius: "999px" }} type="white">
          Log out all
        </Button>
      </div>
    </div>
  );
};

export default Security;
