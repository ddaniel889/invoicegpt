import React, { useEffect, useState } from "react";
import styles from "./AddAdminModal.module.css";
import { MdClose } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";

import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";

import { 
  updateAccount,
  createAccount 
} from "../../../../actions/user";


const AddAdminModal = ({
  onClose,
  account
  // email,
  // password,
  // pin
}) => {
  // const { email: _email, password: _password, pin: _pin } = account

  const dispatch = useDispatch();
  const { t } = useTranslation("dahsboardLogin");

  const [isNew, setIsNew] = useState(true);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [PIN, setPIN] = useState("");



  useEffect(() => {
    if (account) {
      console.log('rf4f', account)
      setIsNew(false)
      setNombre(account.nombre)
      setEmail(account.email)
      setPassword(account.password)
      setPIN(account.PIN)
    }
  }, [account])


  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
  };

  const handlePINChange = (e) => {
    const newPIN = e.target.value;
    setPIN(newPIN);
  };

  const handleAddAdmin = async () => {
    setIsLoading(true);
    if (email.length === 0 || password.length === 0 || nombre.length === 0) {
      setError("Todos los campos son obligatorios");
      setIsLoading(false);
      return;
    }
    try {

      if(isNew) {
        await dispatch(createAccount({
          nombre,
          email,
          password,
          PIN,
          role: "admin"
        }));
      } else{
        await dispatch(updateAccount({
          nombre,
          email,
          password,
          PIN,
          // role: "admin"
        }));
      }
    } catch (error) {
      console.log("error", error);
    } finally {
      setIsLoading(false);
      handleClose();
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  return (
    <div
      onClick={handleClose}
      className={`${styles.modalContainer} ${isClosing ? styles.fadeOut : ""}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${styles.upgradePlanContainer} ${isClosing ? styles.scaleDown : ""}`}
      >
        <HeaderCard
          title="Administrador"
          setState={handleClose}
        >
          <Button type="white" action={handleClose}>
            Cancelar
          </Button>
        </HeaderCard>
   
        <div className={styles.upgradeContainer}>
          <label className={styles.label}>
            Nombre Completo*
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              type="text"
              placeholder="Name"
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            {t("label1")}
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder={t("placeholder1")}
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            {t("label2")}
            <input
              value={password}
              onChange={handlePasswordChange}
              type="password"
              placeholder={t("placeholder2")}
              className={styles.input}
            />
            <span className={styles.passwordRequirements}>
              {t("conditionPassword")}
            </span>
          </label>
          <label className={styles.label}>
            {"PIN"}
    
            <input
              value={PIN}
              onChange={handlePINChange}
              maxLength={4}
              pattern="[0-9]*"
              inputMode="numeric"
              placeholder="Introducir PIN (4 dígitos)"
              className={`${styles.input} ${PIN?.length === 4 ? styles.valid : ''}`}
              style={{
                borderColor: PIN?.length === 4 ? '#4CAF50' : PIN?.length > 0 ? '#ff9800' : ''
              }}
            />
            <span className={styles.passwordRequirements}>
              {"4 Carácteres"}
            </span>
          </label>
          <div
            onClick={handleAddAdmin}
            className={`${styles.signInButton} ${isLoading ? styles.loading : ""}`}
          >
            {/* {isLoading ? "Creando Admin..." : "Crear Admin"} */}
            {isLoading ? "Guardando..." : isNew ? "Crear Admin" : "Guardar"}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAdminModal;
