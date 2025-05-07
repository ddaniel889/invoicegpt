import React, { useEffect, useRef, useState } from "react";
import styles from "./ModalAddConnection.module.css";
import { ReactComponent as GrayIconLock } from "../../../../assets/GrayIconLock.svg";
import { ReactComponent as EyePassword } from "../../../../assets/eyePassword.svg";
import { ReactComponent as EyePasswordSlash } from "../../../../assets/eyePasswordSlash.svg";
import Button from "../../../Button/Button";
import { useDispatch, useSelector } from "react-redux";

import { addAuth } from "@src/actions/automate";
import { setAddConnectionAutomationsByGmail } from "../../../../../../slices/automateSlices";
import HeaderCard from "../../../HeaderCard/HeaderCard";
import WrongAlert from "../WrongAlert/WrongAlert";
import OutlookModalAddConnection from "./OutlookModalAddConnection";
import { useTranslation } from "react-i18next";

const ModalAddConnection = ({
  close,
  IconHeader,
  type,
  IconLogin,
  textLogin,
  IconLogin2,
  TextLogin2,
  customCss,
  addType,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("AutomatesComponent");
  const [email, setEmail] = useState("");
  const [appPassword, setAppPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorPopup, setErrorPopup] = useState(""); // New state for error messages
  const globalState = useSelector((state) => state.automate);
  const [connectionSuccefull, setConnectionSuccefull] = useState(false);
  const [showOutlookModal, setShowOutlookModal] = useState(false);
  const userId = useSelector((state) => state.user.user.id);

  const { authOutlook, authDrive } = globalState;

  useEffect(() => {
    if (globalState.loading) {
      setConnectionSuccefull(true);
    } else if (!globalState.loading && connectionSuccefull) {
      setTimeout(() => {
        if (globalState.addConnectionAutomationsByGmail.email) {
          close();
        }
      }, 1000);
    }

    return () => {
      setErrorPopup("");
    };
  }, [globalState.loading]);

  const handleAddConnection = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const testEmail = (email) => emailRegex.test(email);
    const isEmailValid = testEmail(email);
    const isAppPasswordProvided = appPassword.trim() !== "";
    console.log("type en handleAddConnection 123", type);
    if (type === "Gmail" || type === "Outlook" || type === "Telematel") {
      console.log("entro en if Telematel");
      if (!isEmailValid) {
        setErrorPopup(t("invalidEmailAddress"));
        dispatch(setAddConnectionAutomationsByGmail());
        return;
      }

      if (!isAppPasswordProvided) {
        setErrorPopup(t("appPasswordRequired"));
        dispatch(setAddConnectionAutomationsByGmail());
        return;
      }

      const connection = {
        type: type,
        email,
        appPassword,
      };

      console.log("Adding connection with values:", connection);
      // dispatch(addConnectionAutomationsByGmail(connection));
      dispatch(setAddConnectionAutomationsByGmail(connection));
      const resp = await dispatch(addAuth(connection));
      console.log("resp add connection", resp);
    } else {
      if (!isEmailValid) {
        setErrorPopup(t("invalidEmailAddress"));
        return;
      }

      if (!isAppPasswordProvided) {
        setErrorPopup(t("appPasswordRequired"));
        return;
      }
    }
    // close();
  };

  const handleAuth = async () => {
    console.log("entro en handle auth");
    if (type === "Outlook") {
      console.log("entro en window");
      window.location.href = `http://localhost:3006/api/automate/outlookAuth/${userId}`;
    } else if (type === "Google Drive") {
      window.location.href = `http://localhost:3006/api/automate/driveAuth/${userId}`;
    } else if (type === "One Drive") {
      window.location.href = `http://localhost:3006/api/automate/oneDriveAuth/${userId}`;
    }
  };

  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);

  console.log("type en modal add connection", type);

  return (
    <div
      ref={containerRef}
      className={styles.container}
      onKeyDown={(e) => {
        e.stopPropagation();
        // e.preventDefault();
        if (e.key === "Escape") {
          close(false);
          setErrorPopup("");
        }
      }}
      tabIndex="0"
      onClick={() => {
        setErrorPopup("");
        close(false);
      }}
    >
      {!showOutlookModal && (
        <div className={styles.subContainer}>
          <div onClick={(e) => e.stopPropagation()} className={styles.content}>
            <HeaderCard
              title={
                <>
                  <IconHeader height="34px" width="34px" /> {type}
                </>
              }
              setState={(value) => {
                setErrorPopup("");
                close(value);
              }}
              headerStyle={{ padding: "15px 0px" }}
              buttonHeaderStyle={{ padding: "6px 8px", marginRight: "10px" }}
            >
              <button
                className={styles.cancelButton}
                onClick={() => {
                  setErrorPopup("");
                  close(false);
                }}
              >
                {t("cancel")}
              </button>
            </HeaderCard>
            <div className={styles.children_content}>
              <div className={styles.gridContainer}>
                <div>
                  <label htmlFor="contraseña" className={styles.labelInput}>
                    {t("user")}
                  </label>
                  <div className={styles.inputContainer}>
                    <input
                      type={"email"}
                      value={email}
                      onChange={(e) => {
                        console.log("e.target.value email", e.target.value);
                        setEmail(e.target.value);
                      }}
                      placeholder={t("yourEmailAddress")}
                      className={styles.input}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddConnection();
                        }
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{ position: "relative" }}
                  onClick={() => setErrorPopup("")}
                >
                  <div>
                    <label htmlFor="contraseña" className={styles.labelInput}>
                      {t("password")}
                    </label>
                    <div className={styles.inputContainer}>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={appPassword}
                        onChange={(e) => setAppPassword(e.target.value)}
                        placeholder={t("yourAccountPassword")}
                        className={styles.input}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleAddConnection();
                          }
                        }}
                      />
                      {showPassword ? (
                        <EyePassword
                          className={styles.eye}
                          onClick={() => setShowPassword(!showPassword)}
                        />
                      ) : (
                        <EyePasswordSlash
                          className={styles.eye}
                          onClick={() => setShowPassword(!showPassword)}
                        />
                      )}
                    </div>
                  </div>
                </div>

                {IconLogin && (
                  <button
                    className={styles.signInOption}
                    onClick={() => handleAuth()}
                  >
                    <IconLogin width={22} height={22} />
                    <label className={styles.label}>{textLogin}</label>
                  </button>
                )}

                {IconLogin2 && (
                  <div
                    className={styles.signInOption}
                    onClick={() => {
                      if (addType === "IMAP/SMTP") {
                        setShowOutlookModal(true);
                      }
                    }}
                  >
                    <IconLogin2 width={22} height={22} />
                    <label className={styles.label}>{TextLogin2}</label>
                  </div>
                )}

                {errorPopup && (
                  <WrongAlert
                    message={errorPopup}
                    addConnection="https://myaccount.google.com/apppasswords"
                  />
                )}
                {globalState.addConnectionAutomationsByGmail ===
                "Error on addAuthController" ? (
                  <WrongAlert
                    message={t("incorrectDataCheckPassword")}
                    addConnection="https://myaccount.google.com/apppasswords"
                  />
                ) : globalState.addConnectionAutomationsByGmail ===
                  "Auth with this email already exists" ? (
                  <WrongAlert
                    message={t("alreadyConnectionThisEmail")}
                    // addConnection="https://myaccount.google.com/apppasswords"
                  />
                ) : (
                  ""
                )}

                <Button
                  action={handleAddConnection}
                  headerStyle={{ marginTop: "20px" }}
                >
                  {!globalState.loading &&
                  !globalState.addConnectionAutomationsByGmail?.email ? (
                    <div>{t("connect")}</div>
                  ) : globalState.addConnectionAutomationsByGmail?.email ? (
                    <span className={styles.checkOk}>✓</span>
                  ) : (
                    <span className={styles.loader}></span>
                  )}
                </Button>
              </div>
            </div>
            <div className={styles.footer}>
              <GrayIconLock />
              <span>{t("facturaGptConnectsSecurely")}</span>
            </div>
          </div>
        </div>
      )}
      {showOutlookModal && (
        <OutlookModalAddConnection close={() => setShowOutlookModal(false)} />
      )}
    </div>
  );
};

export default ModalAddConnection;
