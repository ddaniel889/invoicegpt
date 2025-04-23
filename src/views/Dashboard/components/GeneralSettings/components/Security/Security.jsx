import React, { useEffect, useState } from "react";
import Advertency from "../../../Automate/Components/Advertency/Advertency";
import Button from "../../../Button/Button";
import styles from "./Security.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  sendRecoveryCode,
  updateAccountPassword,
  verifyRecoveryCode,
} from "../../../../../../actions/user";
import i18n from "../../../../../../i18";
import { useTranslation } from "react-i18next";
import CorporativeModalText from "../../../CorporativeModalText/CorporativeModalText";
import { useNavigate } from "react-router-dom";

const Security = () => {
  const { t } = useTranslation("accountSetting");
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.user);
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [verifiedPassword, setVerifiedPassword] = useState(false);
  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const [logout, setLogout] = useState(false);

  const [error, setError] = useState("");
  const dispatch = useDispatch();
  // Estado local para manejar los datos editables del usuario
  const [newUser, setNewUser] = useState({ ...user });
  const [codeSent, setCodeSent] = useState(false);
  const [passwordChanged, setPasswordChanged] = useState(false);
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
  console.log(newUser);
  const handleForgotPassword = () => {
    console.log("Olvide contraseña");
    if (newUser.email.length > 1) {
      setIsLoading(true);
      dispatch(
        sendRecoveryCode({
          email: newUser.email,
          language: i18n.language,
          name,
        })
      )
        .unwrap()
        .then((res) => {
          if (res.success) {
            console.log("Ssetting step to 2");
            setForgotPasswordStep(2);
          } else {
            setError(res.message || t('errorSendingRecoveryCode'));
          }
        })
        .catch((error) => {
          setError(error.message || t('errorSendingRecoveryCode'));
        })
        .finally(() => {
          setError("");
          setIsLoading(false);
        });
    }
  };

  const handleVerifyRecoveryCode = (receivedCode) => {
    console.log("Verificando codigo");
    if (receivedCode?.length === 6) {
      setIsLoading(true);
      console.log("verifying code", {
        email: newUser.email,
        recoveryCode: receivedCode,
      });
      dispatch(
        verifyRecoveryCode({ email: newUser.email, recoveryCode: receivedCode })
      )
        .unwrap()
        .then((res) => {
          if (!res.success) {
            setError(res.message || t('errorVerifyingCode'));
            return;
          }
          setVerifiedPassword(true);
          setForgotPasswordStep(3);
        })
        .catch((error) => {
          setError(error.message || t('errorVerifyingCode'));
        })
        .finally(() => {
          setTimeout(() => {
            setIsLoading(false);
          }, 1000);
        });
    }
  };

  const handleResetPassword = async () => {
    console.log("Creando nueva contraseña");
    setIsLoading(true);
    if (newUser.email.length > 1) {
      if (newUser.password.length > 1) {
        console.log("hola");
        console.log("Email:", newUser.email);
        console.log("Password:", newUser.password);
        if (newUser.newPassword === newUser.newPasswordRepited) {
          const resp = await dispatch(
            updateAccountPassword({
              email: newUser.email,
              newPassword: newUser.newPassword,
            })
          );

          setPasswordChanged(true);
        } else {
          alert("son diferentes las contraseñas");
        }
        setIsLoading(false);
      }
    }
  };


  
  useEffect(() => {
    if (logout) {
      localStorage.clear();
      navigate("/login");
    }
  }, [logout]);

  const handleLogOut = () => {
    // const isConfirm = confirm(t("confirmLogout"));
    setShowCorporativeModal(true);
    setCorporativeTitle(t('logout'));
    setCorporativeMessage(t('areYouSureLogout'));
  };

  return (
    <div className={styles.SecurityContainer}>
      {passwordChanged && (
        <Advertency text={t('passwordChangedSuccessfully')} />
      )}
      {codeSent && (
        <Advertency
          text={t('emailWithCodeBeenSent')}
        />
      )}

      <div className={styles.securityLabel}>
        <p>{t("email")}</p>
        <div className={styles.rightSide}>
          <div
            className={`${styles.inputWrapper} ${!enabledInputs.email ? styles.disabled : ""}`}
          >
            <input
              type="email"
              name="email"
              placeholder="john.doe@gmail.com"
              value={newUser.email}
              onChange={handleChange}
              disabled={!enabledInputs.email}
            />
            <Button
              headerStyle={{ background: "#4F5660", fontSize: "10px" }}
              action={() => toggleInput("email")}
            >
              {t('change')}
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.securityLabel}>
        <p>{t('password')}</p>
        <div className={styles.rightSide}>
          <div
            className={`${styles.inputWrapper} ${forgotPasswordStep !== 3 ? styles.disabled : ""}`}
          >
            <input
              type="text"
              name="password"
              placeholder={t('password')}
              value={newUser.password}
              onChange={handleChange}
              disabled={forgotPasswordStep !== 3}
            />
            <Button
              headerStyle={{ background: "#4F5660", fontSize: "10px" }}
              action={() => {
                forgotPasswordStep == 3
                  ? !isLoading && handleResetPassword()
                  : !isLoading && handleForgotPassword();
                setCodeSent(true);
              }}
            >
              {forgotPasswordStep == 3 ? t('saveNewPassword') : t('change')}
            </Button>
          </div>
          {codeSent && !verifiedPassword && (
            <div
              className={`${styles.inputWrapper} ${!enabledInputs.passwordCode ? styles.disabled : ""}`}
            >
              <input
                type="text"
                name="passwordCode"
                placeholder={t('code')}
                onChange={handleChange}
              />
              <Button
                headerStyle={{ background: "#4F5660", fontSize: "10px" }}
                action={() => {
                  toggleInput("passwordCode");
                  !isLoading && handleVerifyRecoveryCode(newUser.passwordCode);
                }}
              >
                {t('verify')}
              </Button>
            </div>
          )}
        </div>
      </div>

      {verifiedPassword && (
        <>
          <div className={styles.securityLabel}>
            <p>{t('repeatNewPassword')}</p>
            <div className={styles.rightSide}>
              <div
                className={`${styles.inputWrapper} ${forgotPasswordStep !== 3 ? styles.disabled : ""}`}
              >
                <input
                  type="text"
                  name="newPassword"
                  placeholder={t('code')}
                  value={newUser.newPassword}
                  onChange={handleChange}
                  disabled={forgotPasswordStep !== 3}
                />
              </div>
            </div>
          </div>
          <div className={styles.securityLabel}>
            <p>{t('newPassword')}</p>
            <div className={styles.rightSide}>
              <div
                className={`${styles.inputWrapper} ${forgotPasswordStep !== 3 ? styles.disabled : ""}`}
              >
                <input
                  type="text"
                  name="newPasswordRepited"
                  placeholder={t('code')}
                  value={newUser.newPasswordRepited}
                  onChange={handleChange}
                  disabled={forgotPasswordStep !== 3}
                />
              </div>
            </div>
          </div>
        </>
      )}
      <div className={`${styles.securityLabel} ${styles.infolabel}`}>
          <div className={styles.title}>
            <p>{t('multiFactorAuthentication')}</p>
            <span className={styles.soon}>{t('comingSoon')}</span>
          </div>
        <div className={styles.info}>
          <span>
           {t('additionalSecurity')}
          </span>
        <Button headerStyle={{ borderRadius: "999px" }} type="white">
          {t('active')}
        </Button>
        </div>
      </div>

      <div className={`${styles.securityLabel} ${styles.infolabel}`}>
          <div className={styles.title}>
            <p>{t('logoutAllDevices')}</p>
          </div>
        <div className={styles.info}>
          <span>
           {t('logoutMayTake30Minutes')}
          </span>
        <Button
          headerStyle={{ borderRadius: "999px" }}
          type="white"
          action={handleLogOut}
        >
          {t('logout')}
        </Button>
        </div>
      </div>

      {showCorporativeModal && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={setShowCorporativeModal}
          action={true}
          setAction={setLogout}
        />
      )}
    </div>
  );
};

export default Security;
