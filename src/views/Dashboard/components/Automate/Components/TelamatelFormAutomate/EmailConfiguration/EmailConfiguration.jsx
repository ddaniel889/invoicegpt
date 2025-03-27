// src/views/Dashboard/components/Automate/Components/TelamatelFormAutomate/EmailConfiguration/EmailConfiguration.jsx

import React, { useEffect, useState } from "react";
import styles from "./EmailConfiguration.module.css"; // Asegúrate de crear un archivo CSS para los estilos
import CheckboxWithText from "../../../../CheckboxWithText/CheckboxWithText";
import { ReactComponent as Search } from "../../../../../assets/searchGray.svg";
import { ReactComponent as Whatsaap } from "../../../../../assets/whatsapp-icon-green.svg";
import { ReactComponent as GmailIcon } from "../../../../../assets/gmailwithoutbg.svg";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import MiniWordDocs from "../MiniWordDocs/MiniWordDocs";
import InputComponent from "../../../../InputComponent/InputComponent";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import { useDispatch, useSelector } from "react-redux";
import { getWhatssapQr } from "../../../../../../../actions/automate";
import AddConnectionModal from "../../AddConenctionModal/AddConnectionModal";

const EmailConfiguration = ({
  showContent,
  mailBox,
  setMailBox,
  handleConfigurationChange,
  data,
  emailConnections,
  placeholder,
  selectedEmailConnection,
  setSelectedEmailConnection,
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
}) => {
  const [showAddConnectionWhatsapp, setShowAddConnectionWhatsapp] =
    useState(false);
  const [qr, setQr] = useState("");
  const [showMailBox, setShowMailBox] = useState(false);

  const dispatch = useDispatch();

  // ontener el userId
  const userId = useSelector((state) => state.user.user.id);
  const whatsappQr = useSelector((state) => state.automate.whatsappQr);
  console.log("whatsappQr ==>", whatsappQr);

  useEffect(() => {
    if (whatsappQr) {
      setQr(whatsappQr);
    }
  }, [whatsappQr]);
  const handleDeletePhoneNumber = (index) => {
    setForToMessage((prev) => {
      const pre = prev.filter((_, i) => i !== index);
      handleConfigurationChange("phoneListNotificate", pre);
      return pre;
    });
  };

  useEffect(() => {
    if (whatsappConfiguration) {
      if (
        configuration?.mailBoxWhatsapp &&
        JSON.stringify(configuration?.mailBoxWhatsapp) !==
          JSON.stringify(showMailBox)
      ) {
        setShowMailBox(configuration?.mailBoxWhatsapp);
      }
    } else {
      if (
        configuration?.mailBox &&
        JSON.stringify(configuration?.mailBox) !==
          JSON.stringify(showMailBox)
      ) {
        setShowMailBox(configuration?.mailBox);
      }
    }
  }, [configuration?.mailBox, configuration?.mailBoxWhatsapp]);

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
                whatsappConfiguration ? "mailBoxWhatsapp" : "mailBox",
                !prev
              );
              return !prev;
            });
          }}
        />

        {/* qr whatsapp */}
        {showAddConnectionWhatsapp && (
          <AddConnectionModal
            close={() => setShowAddConnectionWhatsapp(false)}
            type="WhatsApp"
            icon={<Whatsaap />}
            iconHeader={Whatsaap}
            custonHeight="auto"
            customCss={"customCss"}
          >
            {qr ? (
              <div className={styles.qrContainer}>
                <img src={qr} alt="whatsapp" />
              </div>
            ) : (
              <div className={styles.qrContainer}>
                <span className={styles.loader}></span>
              </div>
            )}
          </AddConnectionModal>
        )}

        <div
          style={{
            border: "1px solid #F4F4F4",
            height: "45px",
            minWidth: "45px",
            borderRadius: "50px",
            justifyContent: "center",
            display: "flex",
            alignItems: "center",
          }}
        >
          {whatsappConfiguration ? <Whatsaap /> : <GmailIcon />}
        </div>

        <span
          style={{ color: "#222222", fontSize: "14px", marginLeft: "10px" }}
        >
          {whatsappConfiguration ? "Whatsapp" : "Email"}
        </span>

        {showMailBox && (
          <div
            style={{ display: "flex", width: "100%", justifyContent: "end" }}
          >
            <button
              style={{
                borderRadius: "999px",
                height: "45px",
                border: "1px solid #00000026",
                backgroundColor: "transparent",
                padding: "0px 14px",
                font: "Inter",
                fontWeight: "400px",
              }}
              onClick={() => {
                if (fromWhatsApp) {
                  if (userId) {
                    console.log("userId 000", userId);
                    dispatch(getWhatssapQr(userId));
                  }
                  setShowAddConnectionWhatsapp(true);
                }
              }}
            >
              Nueva Conexión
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
              options={emailConnections}
              isEmail={true}
              height="27px"
              borderRadius="0px 8px 8px 0px"
              placeholder={placeholder}
              selectedOption={selectedEmailConnection}
              setSelectedOption={setSelectedEmailConnection}
              emailsDropdown={true}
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
                  placeholder="Número de telefóno o nombre del contacto"
                  textButton="Añadir"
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
                  color="#71717A"
                />
                <div className={styles.phoneNumbersList}>
                  {configuration?.phoneListNotificate?.map((number, index) => (
                    <div key={index} className={styles.phoneNumberItem}>
                      <span>{number}</span>
                      <DeleteButton
                        action={() => handleDeletePhoneNumber(index)}
                      >
                        Delete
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
                  Para:{" "}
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
                          handleConfigurationChange("gmailTo", pre);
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
                  Asunto:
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
                    handleConfigurationChange("gmailSubject", e.target.value);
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
            whatsappConfiguration={whatsappConfiguration}
          />
        </>
      )}
    </div>
  );
};

export default EmailConfiguration;
