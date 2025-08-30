import React, { useEffect, useState } from "react";
import styles from "./AddAdminModal.module.css";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";

import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";

import { 
  updateAccount,
  createAccount,
  checkPinExists
} from "../../../../actions/user";

import CustomDropdown from "../CustomDropdown/CustomDropdown";


const AddAdminModal = ({
  onClose,
  account,
  getAccounts
}) => {

  const dispatch = useDispatch();
  const { t } = useTranslation("dahsboardLogin");

  const [isNew, setIsNew] = useState(true);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [PIN, setPIN] = useState("");
  const [discount, setDiscount] = useState("");
  const [role, setRole] = useState("admin");

  // Estado para manejar errores
  const [pinError, setPinError] = useState("");

  useEffect(() => {
    if (account) {
      setIsNew(false)
      setNombre(account.nombre)
      setEmail(account.email)
      setPassword(account.password)
      setPIN(account.PIN)
      setDiscount(account.discount)
      setRole(account.role)
    }
  }, [account])


  const [isLoading, setIsLoading] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
  };

  const handlePINChange = (e) => {
    const newPIN = e.target.value;
    setPIN(newPIN);
    // Limpiar error cuando el usuario cambie el PIN
    if (pinError) {
      setPinError("");
    }
  };

  const handleAddAdmin = async () => {
    setIsLoading(true);
    setPinError(""); // Limpiar errores previos
    
    // Variable local para rastrear si hubo un error
    let hasError = false;
    
    if (email.length === 0 || password.length === 0 || nombre.length === 0) {
      setIsLoading(false);
      return;
    }

    // Validar que el PIN tenga 4 dígitos
    if (PIN.length !== 4) {
      setPinError(t('pinMustBe4Digits') || "El PIN debe tener 4 dígitos");
      hasError = true;
      setIsLoading(false);
      return;
    }

    try {
      // Verificar si el PIN ya existe en otra cuenta
      const pinCheckResult = await dispatch(checkPinExists({
        pin: PIN,
        excludeAccountId: isNew ? null : account.id
      }));

      if (pinCheckResult.payload && pinCheckResult.payload.exists) {
        setPinError(t('pinAlreadyExists') || "Este PIN ya está en uso por otra cuenta");
        hasError = true;
        setIsLoading(false);
        return;
      }

      // Si no hay PIN duplicado, proceder con la creación/actualización
      if(isNew) {
        await dispatch(createAccount({
          nombre,
          email,
          password,
          PIN,
          discount,
          role: "admin"
        }));
      } else{
        await dispatch(updateAccount({
          data:{
            nombre,
            email,
            password,
            PIN,
            discount,
            role: role
          }
        }));
      }
    } catch (error) {
      console.error("error", error);
      setPinError(t('errorOccurred') || "Ocurrió un error");
      hasError = true;
    } finally {
      setIsLoading(false);
      // Solo cerrar si no hubo errores
      if (!hasError) {
        getAccounts();
        handleClose();
      }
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
          title={t('admin')}
          setState={handleClose}
        >
          <Button type="white" action={handleClose}>
            {t('cancel')}
          </Button>
        </HeaderCard>
   
        <div className={styles.upgradeContainer}>
          <label className={styles.label}>
            {t('fullName')}
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              type="text"
              placeholder={t('placeholder3')}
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
            {t('role')}
          <CustomDropdown
              options={['user','admin','superadmin','developer']}
              selectedOption={role}
              height="31px"
              textStyles={{
                display: "flex",

                gap: "5px",
                fontWeight: 500,
                color: "#3d3c42",
                marginLeft: "6px",
                userSelect: "none",
              }}
              setSelectedOption={(selected) =>
                setRole(selected)
              }
            />
          </label>
          <label className={styles.label}>
            {t('pin')}
    
            <input
              value={PIN}
              onChange={handlePINChange}
              maxLength={4}
              pattern="[0-9]*"
              inputMode="numeric"
              placeholder={t('enterPin')}
              className={`${styles.input} ${PIN?.length === 4 ? styles.valid : ''}`}
              style={{
                borderColor: PIN?.length === 4 ? '#4CAF50' : PIN?.length > 0 ? '#ff9800' : ''
              }}
            />
            <span className={styles.passwordRequirements}>
              {t('4Characters')}
            </span>
            {pinError && (
              <span className={styles.errorMessage}>
                {pinError}
              </span>
            )}
          </label>
          <label className={styles.label}>
            {t('discount')}
    
            <input
              value={discount}
              type="number"
              onChange={(e) => {
                setDiscount(e.target.value)
              }}
              placeholder={t('enterDiscount')}
              className={`${styles.input} `}
            />
         
          </label>
     
          <div
            onClick={handleAddAdmin}
            className={`${styles.signInButton} ${isLoading ? styles.loading : ""}`}
          >
            {isLoading ? t("saving") : isNew ? t('createAdmin') : t('save')}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAdminModal;
