import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import styles from "./EmailConfiguration.module.css"; 
import { ReactComponent as GmailIcon } from "../../../../../assets/gmailwithoutbg.svg";
import { ReactComponent as OutlookIcon } from "../../../../../assets/outlookCircle.svg";
import { ReactComponent as Search } from "../../../../../assets/searchGray.svg";
import { ReactComponent as Whatsaap } from "../../../../../assets/whatsapp-icon-green.svg";
import CheckboxWithText from "../../../../../components/CheckboxWithText/CheckboxWithText";
import CustomDropdown from "../../../../../components/CustomDropdown/CustomDropdown";
import DeleteButton from "../../../../../components/DeleteButton/DeleteButton";
import InputComponent from "../../../../../components/InputComponent/InputComponent";
import MiniWordDocs from "../MiniWordDocs/MiniWordDocs";
import { getAuth, getUserDevices } from "../../../../../../../actions/automate";

const EmailConfiguration = ({
  showContent,
  handleConfigurationChange,
  data,
  placeholder,
  forToMessage,
  setForToMessage,
  inputFor,
  setInputFor,
  configuration,
  setSubjectUpdated,
  whatsappConfiguration,
  icon,
  cssGmail,
  fromWhatsApp,
  setShowCategory,
  keyWordToSetShowCategory,
  setShowGmailModalAddConnection,
  showAddConnectionPopup,
}) => {
  const [t] = useTranslation("AutomatesComponent");

  const [showMailBox, setShowMailBox] = useState(false);
  const [userDevices, setUserDevices] = useState([]);
  const [authDataLocal, setAuthDataLocal] = useState([]);
  const [authOutlook, setAuthOutlook] = useState([]);
  const [authDrive, setAuthDrive] = useState([]);
  const [authOneDrive, setAuthOneDrive] = useState([]);
  const [selectedEmailConnection, setSelectedEmailConnection] = useState("");
  const [selectedOutlookConnection, setSelectedOutlookConnection] =
    useState("");
  const [selectedNumberConnection, setSelectedNumberConnection] = useState("");

  const { tryConnectionAutomate, userDevices: userDevicesFromStore } = useSelector((state) => state.automate);
  // console.log('userDevicesFromStore', userDevicesFromStore)
  const [authData, setAuthData] = useState([]);
  // console.log("authData", authData);
  const dispatch = useDispatch();

  useEffect( () => {
    const getAuthDataFn = async () => {
      const resp = await  dispatch(getAuth(icon));
      dispatch(getUserDevices());
      console.log('resp', resp)
      setAuthData(resp.payload || []);
    }
    getAuthDataFn();
  }, [icon]);

  
  const automates = useSelector((state) => state.automate);

  const handleDeletePhoneNumber = (index) => {
    setForToMessage((prev) => {
      const pre = prev.filter((_, i) => i !== index);
      handleConfigurationChange("phoneListNotificate", pre);
      return pre;
    });
  };
console.log('icon', icon)
  useEffect(() => {
    if (icon === "Gmail") {
      console.log("las de gmail", authData);
      if (authData) {
        const constructorEqualAuthData = authData?.map(
          (ele) => {
            return {
              selectedWorkspace: ele?.selectedWorkspace,
              userId: ele.userId,
              email: ele.email,
              type: "Gmail",
              id: ele._id,
            };
          }
        );
        setAuthDataLocal(constructorEqualAuthData);
      }
    } else if (icon === "Outlook") {
      if (authData) {
        const constructorEqualAuthData = authData?.map(
          (ele) => {
            console.log("las de outlook", ele);
            return {
              selectedWorkspace: ele?.selectedWorkspace,
              userId: ele.userId,
              email: ele.account?.mail,
              type: "Outlook",
              id: ele._id,
            };
          }
        );
        setAuthOutlook(constructorEqualAuthData);
      }
    } else if (icon === "Google Drive") {
      if (authData) {
        const constructorEqualAuthData = authData?.map(
          (ele) => {
            return {
              selectedWorkspace: ele?.selectedWorkspace,
              userId: ele.userId,
              email: ele.email,
              type: "Google Drive",
              id: ele._id,
            };
          }
        );
        setAuthDrive(constructorEqualAuthData);
      }
    } else if (icon === "WhatsApp") {
      if (userDevicesFromStore?.devices) {
        const devices = userDevicesFromStore?.devices?.map((ele) => {
          return {
            selectedWorkspace: ele?.selectedWorkspace,
            userId: ele.userId,
            type: ele.type,
            email: ele.name,
            id: ele.id,
          };
        });
        setUserDevices(devices);
      }
    } else if (icon === "One Drive") {
      if (authData) {
        const constructorEqualAuthDataOneDrive = authData?.map(
          (ele) => {
            return {
              selectedWorkspace: ele?.selectedWorkspace,
              userId: ele.userId,
              type: "One Drive",
              email: ele.account?.mail,
              id: ele._id,
            };
          }
        );
        setAuthOneDrive(constructorEqualAuthDataOneDrive);
      }
    } else {
      setUserDevices([]);
    }
  }, [authData, userDevicesFromStore, icon]);

  useEffect(() => {
    if (
      configuration?.selectedEmailCustomNotify &&
      JSON.stringify(configuration?.selectedEmailCustomNotify) !==
        JSON.stringify(selectedEmailConnection)
    ) {
      setSelectedEmailConnection(configuration?.selectedEmailCustomNotify);
    }
    if (
      configuration?.selectedNumberCustomNotify &&
      JSON.stringify(configuration?.selectedNumberCustomNotify) !==
        JSON.stringify(selectedNumberConnection)
    ) {
      setSelectedNumberConnection(configuration?.selectedNumberCustomNotify);
    }
    if (
      configuration?.selectedOutlookCustomNotify &&
      JSON.stringify(configuration?.selectedOutlookCustomNotify) !==
        JSON.stringify(selectedOutlookConnection)
    ) {
      setSelectedOutlookConnection(configuration?.selectedOutlookCustomNotify);
    }
  }, [
    configuration?.selectedEmailCustomNotify,
    configuration?.selectedNumberCustomNotify,
    configuration?.selectedOutlookCustomNotify,
  ]);

  useEffect(() => {
    if (whatsappConfiguration) {
      if (
        configuration?.mailBoxWhatsapp &&
        JSON.stringify(configuration?.mailBoxWhatsapp) !==
          JSON.stringify(showMailBox)
      ) {
        setShowMailBox(configuration?.mailBoxWhatsapp);
      }
    } else if (icon === "Outlook") {
      if (
        configuration?.mailBoxOutlook &&
        JSON.stringify(configuration?.mailBoxOutlook) !==
          JSON.stringify(showMailBox)
      ) {
        setShowMailBox(configuration?.mailBoxOutlook);
      }
    } else {
      if (
        configuration?.mailBox &&
        JSON.stringify(configuration?.mailBox) !== JSON.stringify(showMailBox)
      ) {
        setShowMailBox(configuration?.mailBox);
      }
    }
  }, [
    configuration?.mailBox,
    configuration?.mailBoxWhatsapp,
    configuration?.mailBoxOutlook,
  ]);


  return (
    <div
      className={`${cssGmail ? styles.cssGmail : styles.contentContainer} ${showContent ? styles.active : styles.disabled}`}
    >
      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
        <CheckboxWithText
          state={showMailBox}
          setState={(newState) => {
            setShowMailBox((prev) => {
              handleConfigurationChange(
                whatsappConfiguration
                  ? "mailBoxWhatsapp"
                  : icon === "Outlook"
                    ? "mailBoxOutlook"
                    : "mailBox",
                !prev
              );
              return !prev;
            });
          }}
        />

        <div className={styles.iconContainer2}>
          {whatsappConfiguration ? (
            <Whatsaap />
          ) : icon === "Outlook" ? (
            <OutlookIcon style={{ width: "34px", height: "34px" }} />
          ) : (
            <GmailIcon />
          )}
        </div>

        <span
          style={{ color: "#222222", fontSize: "14px", marginLeft: "10px" }}
        >
          {whatsappConfiguration
            ? "Whatsapp"
            : icon === "Outlook"
              ? "Outlook"
              : "Gmail"}
        </span>

        {showMailBox && (
          <div
            style={{ display: "flex", width: "100%", justifyContent: "end" }}
          >
            <button
              className={styles.newConnectionButton}
              onClick={() => {
                showAddConnectionPopup(icon)
                // fromWhatsApp
                //   ? setShowCategory(keyWordToSetShowCategory)
                //   : icon === "Outlook"
                //     ? setShowGmailModalAddConnection("Outlook")
                //     : setShowGmailModalAddConnection("Gmail");
              }}
            >
              {t("newConnection")}
            </button>
          </div>
        )}
      </div>

      {showMailBox && (
        <>
          <div className={styles.headerMail}>
            <div className={styles.iconContainer}>
              <img
                src={data.filter((item) => item.type === icon)[0]?.image}
                alt="gmail"
                style={{ width: "26px" }}
              />
            </div>
            <CustomDropdown
              options={
                fromWhatsApp
                  ? userDevices?.map(device => device.email)
                  : icon === "Outlook"
                    ? authOutlook?.map(auth => auth.email)
                    : icon === "Google Drive"
                      ? authDrive?.map(auth => auth.email)
                      : icon === "One Drive"
                        ? authOneDrive?.map(auth => auth.email)
                        : authDataLocal?.map(auth => auth.email)
              }
              height="27px"
              borderRadius="0px 8px 8px 0px"
              placeholder={
                fromWhatsApp ? "Selecciona un movil" : "Selecciona un correo"
              }
              selectedOption={
                fromWhatsApp
                  ? selectedNumberConnection?.email
                  : icon === "Outlook"
                    ? selectedOutlookConnection?.email
                    : selectedEmailConnection?.email
              }
              setSelectedOption={(value) => {
                // Encontrar el objeto completo correspondiente al email seleccionado
                let selectedObject = null;
                
                if (fromWhatsApp) {
                  selectedObject = userDevices?.find(device => device.email === value);
                  handleConfigurationChange("selectedNumberCustomNotify", selectedObject);
                  setSelectedNumberConnection(selectedObject);
                } else if (icon === "Outlook") {
                  selectedObject = authOutlook?.find(auth => auth.email === value);
                  handleConfigurationChange("selectedOutlookCustomNotify", selectedObject);
                  setSelectedOutlookConnection(selectedObject);
                } else if (icon === "Google Drive") {
                  selectedObject = authDrive?.find(auth => auth.email === value);
                  handleConfigurationChange("selectedEmailCustomNotify", selectedObject);
                  setSelectedEmailConnection(selectedObject);
                } else if (icon === "One Drive") {
                  selectedObject = authOneDrive?.find(auth => auth.email === value);
                  handleConfigurationChange("selectedEmailCustomNotify", selectedObject);
                  setSelectedEmailConnection(selectedObject);
                } else {
                  selectedObject = authDataLocal?.find(auth => auth.email === value);
                  handleConfigurationChange("selectedEmailCustomNotify", selectedObject);
                  setSelectedEmailConnection(selectedObject);
                }
              }}
              emailsDropdown={true}
              fromHeader={true}
              customStylesOptions={{ minWidth: "165px" }}
              handleConfigurationChange={handleConfigurationChange}
              deleteSelectedEmail={
                whatsappConfiguration
                  ? "selectedNumberCustomNotify"
                  : icon === "Outlook"
                    ? "selectedOutlookCustomNotify"
                    : "selectedEmailCustomNotify"
              }
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              margin: "10px 0px",
              gap: "10px",
            }}
          >
            {whatsappConfiguration ? (
              <div>
                <InputComponent
                  icon={<Search />}
                  placeholder={t("phoneNumberOrContactName")}
                  textButton={t("add")}
                  typeInput="text"
                  value={inputFor}
                  setValue={setInputFor}
                  readOnly={false}
                  action={() => {
                    setForToMessage((prev) => {
                      const pre = [...prev];
                      pre.push(inputFor);
                      setInputFor("");
                      handleConfigurationChange("phoneListNotificate", pre);
                      return pre;
                    });
                  }}
                  options={forToMessage?.for}
                  onKeyDown={() => {}}
                  fromImport={false}
                />
                <div className={styles.phoneNumbersList}>
                  {configuration?.phoneListNotificate &&
                    configuration?.phoneListNotificate?.map((number, index) => (
                      <div key={index} className={styles.phoneNumberItem}>
                        <span>{number}</span>
                        <DeleteButton
                          action={() => handleDeletePhoneNumber(index)}
                        >
                          {t("delete")}
                        </DeleteButton>
                      </div>
                    ))}
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "#F4F4F4",
                  display: "flex",
                  alignItems: "center",
                  padding: "0px 16px",
                  flexWrap: "wrap",
                  maxHeight: "90px",
                  borderRadius: "4px",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    widt: "auto",
                    alignItems: "center",
                    margin: "0px",
                  }}
                >
                  {t("for")}:{" "}
                  {forToMessage.for.length
                    ? forToMessage.for.join(", ")
                    : "[email]"}
                  ,
                </label>
                <input
                  type="text"
                  placeholder="..."
                  style={{
                    background: "transparent",
                    border: "0px",
                    padding: "0px 8px",
                    outline: "0px",
                    width: "auto",
                    height: "31px",
                  }}
                  onChange={(e) => setInputFor(e.target.value)}
                  value={inputFor}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                      if (emailRegex.test(inputFor)) {
                        setForToMessage((prev) => {
                          const pre = [...prev.for];
                          pre.push(inputFor);
                          handleConfigurationChange(
                            icon === "Outlook" ? "outlookTo" : "gmailTo",
                            pre
                          );
                          return {
                            ...prev,
                            for: pre,
                          };
                        });
                        setInputFor("");
                      }
                    }
                  }}
                />
              </div>
            )}
            {!whatsappConfiguration && (
              <div
                style={{
                  backgroundColor: "#F4F4F4",
                  display: "flex",
                  height: "31px",
                  alignItems: "center",
                  padding: "0px 16px",
                  borderRadius: "4px",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    widt: "auto",
                    alignItems: "center",
                    margin: "0px",
                  }}
                >
                  {t("subject")}:
                </label>
                <input
                  type="text"
                  placeholder="[document_title]"
                  style={{
                    background: "transparent",
                    border: "0px",
                    padding: "0px 8px",
                    outline: "0px",
                    width: "100%",
                    height: "31px",
                  }}
                  onChange={(e) => {
                    setForToMessage((prev) => ({
                      ...prev,
                      to: e.target.value,
                    }));
                    handleConfigurationChange(
                      icon === "Outlook" ? "outlookSubject" : "gmailSubject",
                      e.target.value
                    );
                  }}
                  value={forToMessage.to}
                  onClick={() => setSubjectUpdated(false)}
                />
              </div>
            )}
          </div>
          <MiniWordDocs
            configuration={configuration}
            handleConfigurationChange={handleConfigurationChange}
            message={forToMessage.message}
            setMessage={setForToMessage}
            setConfiguration={() => {}}
            whatsappConfiguration={whatsappConfiguration}
            icon={icon}
            autoResize={true}
          />
        </>
      )}
    </div>
  );
};

export default EmailConfiguration;
