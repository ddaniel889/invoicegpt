import React, { useState } from "react";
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

const Security = () => {
  const { user } = useSelector((state) => state.user);
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [verifiedPassword, setVerifiedPassword] = useState(false);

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
            setError(res.message || "Error al enviar código de recuperación");
          }
        })
        .catch((error) => {
          setError(error.message || "Error al enviar código de recuperación");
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
            setError(res.message || "Error al verificar código");
            return;
          }
          setVerifiedPassword(true);
          setForgotPasswordStep(3);
        })
        .catch((error) => {
          setError(error.message || "Error al verificar código");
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
        alert('HOLA')
        if (newUser.newPassword === newUser.newPasswordRepited) {
          alert('IGUALES')
          const resp = await dispatch(
            updateAccountPassword({
              email: newUser.email,
              newPassword: newUser.newPassword,
            })
          );

          setPasswordChanged(true);
        }else{
          alert('son diferentes')
        }
        setIsLoading(false);
        // dispatch(updateUserPassword({ email, newPassword: password }))
        //   .unwrap()
        //   .then(() => {
        //     navigate("/login");
        //   })
        //   .catch((error) => {
        //     setError(error.message || "Error al actualizar la contraseña");
        //   })
        //   .finally(() => {
        //     clearStates();
        //     setIsLoading(false);
        //   });
      }
    }
  };

  return (
    <div className={styles.SecurityContainer}>
      {passwordChanged && (
        <Advertency text={"Has cambiado tu contraseña con éxito"} />
      )}
      {codeSent && (
        <Advertency
          text={"Se ha enviado un email con el código de verificación"}
        />
      )}

      <div className={styles.securityLabel}>
        <p>Email</p>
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
              Cambiar
            </Button>
          </div>
          {/* <div className={`${styles.inputWrapper} ${!enabledInputs.code ? styles.disabled : ""}`}>
            <input type="text" name="code" placeholder="Código" onChange={handleChange} disabled={!enabledInputs.code} />
            <Button headerStyle={{ background: "#4F5660", fontSize: "10px" }} action={() => toggleInput("code")}>
              Cambiar
            </Button>
          </div> */}
        </div>
      </div>

      <div className={styles.securityLabel}>
        <p>Contraseña</p>
        <div className={styles.rightSide}>
          <div
            className={`${styles.inputWrapper} ${forgotPasswordStep !== 3 ? styles.disabled : ""}`}
          >
            <input
              type="text"
              name="password"
              placeholder="Contraseña"
              value={newUser.password}
              onChange={handleChange}
              disabled={forgotPasswordStep !== 3}
            />
            <Button
              headerStyle={{ background: "#4F5660", fontSize: "10px" }}
              action={() => {
                console.log("chao");
                forgotPasswordStep == 3
                  ? !isLoading && handleResetPassword()
                  : !isLoading && handleForgotPassword();
                setCodeSent(true);
                // toggleInput("password")
              }}
            >
                {forgotPasswordStep == 3
                    ? "Guardar Nueva Contraseña"
                    : "Cambiar"}
            </Button>
          </div>
          {codeSent && !verifiedPassword&& (
            <div
              className={`${styles.inputWrapper} ${!enabledInputs.passwordCode ? styles.disabled : ""}`}
            >
              <input
                type="text"
                name="passwordCode"
                placeholder="Código"
                onChange={handleChange}
              />
              <Button
                headerStyle={{ background: "#4F5660", fontSize: "10px" }}
                action={() => {
                  toggleInput("passwordCode");
                  !isLoading && handleVerifyRecoveryCode(newUser.passwordCode);
                }}
              >
                Verificar
              </Button>
            </div>
          )}
        </div>
      </div>

      {verifiedPassword && (
        <>
          <div className={styles.securityLabel}>
            <p>Repetir Nueva contraseña</p>
            <div className={styles.rightSide}>
              <div
                className={`${styles.inputWrapper} ${forgotPasswordStep !== 3 ? styles.disabled : ""}`}
              >
                <input
                  type="text"
                  name="newPassword"
                  placeholder="Contraseña"
                  value={newUser.newPassword}
                  onChange={handleChange}
                  disabled={forgotPasswordStep !== 3}
                />
                {/* <Button
                  headerStyle={{ background: "#4F5660", fontSize: "10px" }}
                  action={() => {
                    console.log("chao");
                    forgotPasswordStep == 3
                      ? !isLoading && handleResetPassword()
                      : !isLoading && handleForgotPassword();
                    setCodeSent(true);
                  }}
                >
                  {forgotPasswordStep == 3
                    ? "Guardar Nueva Contraseña"
                    : "Cambiar"}
                </Button> */}
              </div>
              {/* {codeSent && (
                <div
                  className={`${styles.inputWrapper} ${!enabledInputs.passwordCode ? styles.disabled : ""}`}
                >
                  <input
                    type="text"
                    name="passwordCode"
                    placeholder="Código"
                    onChange={handleChange}
                  />
                  <Button
                    headerStyle={{ background: "#4F5660", fontSize: "10px" }}
                    action={() => {
                      toggleInput("passwordCode");
                      !isLoading &&
                        handleVerifyRecoveryCode(newUser.passwordCode);
                    }}
                  >
                    Verificar
                  </Button>
                </div>
              )} */}
            </div>
          </div>
          <div className={styles.securityLabel}>
            <p>Nueva contraseña</p>
            <div className={styles.rightSide}>
              <div
                className={`${styles.inputWrapper} ${forgotPasswordStep !== 3 ? styles.disabled : ""}`}
              >
                <input
                  type="text"
                  name="newPasswordRepited"
                  placeholder="Contraseña"
                  value={newUser.newPasswordRepited}
                  onChange={handleChange}
                  disabled={forgotPasswordStep !== 3}
                />
                {/* <Button
                  headerStyle={{ background: "#4F5660", fontSize: "10px" }}
                  action={() => {
                    console.log("chao");
                    forgotPasswordStep == 3
                      ? !isLoading && handleResetPassword()
                      : !isLoading && handleForgotPassword();
                    setCodeSent(true);
                  }}
                >
                  Cambiar
                </Button> */}
              </div>
              {/* {codeSent && (
                <div
                  className={`${styles.inputWrapper} ${!enabledInputs.passwordCode ? styles.disabled : ""}`}
                >
                  <input
                    type="text"
                    name="passwordCode"
                    placeholder="Código"
                    onChange={handleChange}
                  />
                  <Button
                    headerStyle={{ background: "#4F5660", fontSize: "10px" }}
                    action={() => {
                      toggleInput("passwordCode");
                      !isLoading &&
                        handleVerifyRecoveryCode(newUser.passwordCode);
                    }}
                  >
                    Verificar
                  </Button>
                </div>
              )} */}
            </div>
          </div>
        </>
      )}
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
