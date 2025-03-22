import React, { useState } from "react";
import Advertency from "../../../Automate/Components/Advertency/Advertency";
import Button from "../../../Button/Button";
import styles from "./Security.module.css";
import { useSelector } from "react-redux";

const Security = () => {
  const { user } = useSelector((state) => state.user);

  // Estado local para manejar los datos editables del usuario
  const [newUser, setNewUser] = useState({ ...user });

  // Estado para controlar qué inputs están habilitados
  const [enabledInputs, setEnabledInputs] = useState({});

  // Función para alternar la habilitación de los inputs
  const toggleInput = (key) => {
    setEnabledInputs((prev) => ({
      ...prev,
      [key]: !prev[key], // Cambia el estado de habilitado/deshabilitado
    }));
  };

  // Función para manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className={styles.SecurityContainer}>
      <Advertency text={"Se ha enviado un email con el código de verificación"} />
      <Advertency text={"Has cambiado tu contraseña con éxito"} />

      <div className={styles.securityLabel}>
        <p>Email</p>
        <div className={styles.rightSide}>
          <div className={`${styles.inputWrapper} ${!enabledInputs.email ? styles.disabled : ""}`}>
            <input
              type="email"
              name="email"
              placeholder="john.doe@gmail.com"
              value={newUser.email}
              onChange={handleChange}
              disabled={!enabledInputs.email}
            />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }} action={() => toggleInput("email")}>
              Cambiar
            </Button>
          </div>
          <div className={`${styles.inputWrapper} ${!enabledInputs.code ? styles.disabled : ""}`}>
            <input type="text" name="code" placeholder="Código" onChange={handleChange} disabled={!enabledInputs.code} />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }} action={() => toggleInput("code")}>
              Cambiar
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.securityLabel}>
        <p>Contraseña</p>
        <div className={styles.rightSide}>
          <div className={`${styles.inputWrapper} ${!enabledInputs.password ? styles.disabled : ""}`}>
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={newUser.password}
              onChange={handleChange}
              disabled={!enabledInputs.password}
            />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }} action={() => toggleInput("password")}>
              Cambiar
            </Button>
          </div>
          <div className={`${styles.inputWrapper} ${!enabledInputs.passwordCode ? styles.disabled : ""}`}>
            <input type="text" name="passwordCode" placeholder="Código" onChange={handleChange} disabled={!enabledInputs.passwordCode} />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }} action={() => toggleInput("passwordCode")}>
              Cambiar
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.securityLabel}>
        <div className={styles.info}>
          <p>Multi-factor authentication</p>
          <span>
            Require an extra security challenge when logging in. If you are unable to pass this challenge, 
            you will have the option to recover your account via email.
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
            Log out of all active sessions across all devices, including your current session. It may take up to 30 minutes for other devices to be logged out.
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
