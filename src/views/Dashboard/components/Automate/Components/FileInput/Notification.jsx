import React, { useEffect, useState } from "react";

import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";

import styles from "./FileInput.module.css";

import AddEmailsInput from "../AddEmailsInput/AddEmailsInput";
import CheckboxWithText from "../../../CheckboxWithText/CheckboxWithText";
import InputComponent from "../../../InputComponent/InputComponent";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";

import OptionsSwitchComponent from "../../../OptionsSwichComponent/OptionsSwitchComponent";
import {AutomateDataComponent } from "../../utils/automatesJson";

import { ReactComponent as WhiteBolt } from "../../../../assets/whiteBolt.svg";
import { ReactComponent as WhiteBell } from "../../../../assets/whiteBell.svg";
import { ReactComponent as GreenBell } from "../../../../assets/GreenBell.svg";
import { ReactComponent as CampanaBordes } from "../../../../assets/CampanaBordes.svg";

import { ReactComponent as GmailIcon } from "../../../../assets/gmailwithoutbg.svg";
import { ReactComponent as OutlookIcon } from "../../../../assets/outlook.svg";

import { ReactComponent as WhatsAppIcon } from "../../../../assets/whatsappIcon.svg";
import EmailConfiguration from "../TelamatelFormAutomate/EmailConfiguration/EmailConfiguration";

const FileInputNotification = ({
  handleConfigurationChange,
  configuration,
  emailConnections = [],
  selectedEmailConnection,
  setSelectedEmailConnection,
  placeholder = "Añade una cuenta de correo",
  setShowCategory,
}) => {
  const data =AutomateDataComponent()
  const [inputFor, setInputFor] = useState("");
  const [subjectUpdated, setSubjectUpdated] = useState(true);
  const [forToMessage, setForToMessage] = useState({
    for: [],
    to: "",
    message: "",
  });
  const [mailBox, setMailBox] = useState({
    box1: false,
    box2: false,
  });
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
    info8: false,
    info9: false,
  });
  const [forToMessageWhatsapp, setForToMessageWhatsapp] = useState([]);
  const [inputForWhatsapp, setInputForWhatsapp] = useState("");
  const [subjectUpdatedWhatsapp, setSubjectUpdatedWhatsapp] = useState(true);
  const [mailBoxWhatsapp, setMailBoxWhatsapp] = useState({
    box1: false,
    box2: false,
  });

  const handleSetShowContent = (infoNumber) => {
    setShowContent((prev) => ({ ...prev, [infoNumber]: !prev[infoNumber] }));
    handleConfigurationChange("showContentCustomNotify", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  useEffect(() => {
    if (
      configuration?.showContentCustomNotify &&
      JSON.stringify(configuration?.showContentCustomNotify) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentCustomNotify);
    } else if (
      configuration?.showContentCustomNotify === null ||
      configuration?.showContentCustomNotify === "" ||
      configuration?.showContentCustomNotify === undefined
    ) {
      setShowContent({
        info1: false,
        info2: false,
        info3: false,
        info4: false,
        info5: false,
        info6: false,
        info7: false,
        info8: false,
        info9: false,
      });
    }
  }, [configuration?.showContentCustomNotify]);

  useEffect(() => {
    if (
      configuration?.mailBox &&
      JSON.stringify(configuration?.mailBox) !== JSON.stringify(mailBox)
    ) {
      setMailBox(configuration?.mailBox);
    }
  }, [configuration?.mailBox]);

  useEffect(() => {
    if (
      configuration?.gmailTo &&
      JSON.stringify(configuration?.gmailTo) !==
        JSON.stringify(forToMessage.for)
    ) {
      setForToMessage((prev) => ({ ...prev, for: configuration?.gmailTo }));
    }
  }, [configuration?.gmailTo]);

  useEffect(() => {
    if (
      configuration?.gmailSubject &&
      JSON.stringify(configuration?.gmailSubject) !==
        JSON.stringify(forToMessage.to) &&
      subjectUpdated
    ) {
      setForToMessage((prev) => ({ ...prev, to: configuration?.gmailSubject }));
    }
  }, [configuration?.gmailSubject]);

  useEffect(() => {
    if (
      configuration?.phoneListNotificate &&
      JSON.stringify(configuration?.phoneListNotificate) !==
        JSON.stringify(forToMessageWhatsapp)
    ) {
      setForToMessageWhatsapp(configuration?.phoneListNotificate);
    }
  }, [configuration?.phoneListNotificate]);

  useEffect(() => {
    if (
      configuration?.mailBoxWhatsapp &&
      JSON.stringify(configuration?.mailBoxWhatsapp) !==
        JSON.stringify(mailBoxWhatsapp)
    ) {
      setMailBoxWhatsapp(configuration?.mailBoxWhatsapp);
    }
  }, [configuration?.mailBoxWhatsapp]);

  return (
    <CustomAutomationsWrapper
      Icon={<CampanaBordes />}
      showContent={showContent.info4}
    >
      <div className={styles.infoContainerWrapper}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {showContent.info4 && (
            <GreenBell />
          )}
          <div className={styles.infoContainer}>
            <div>Configura tus notificaciones personalizadas</div>
            <span>
              Recibe alertas en tiempo real para mantenerte informado sobre cada
              proceso.
            </span>
          </div>
        </div>
        <OptionsSwitchComponent
          border={"none"}
          marginLeft={"auto"}
          isChecked={showContent.info4}
          setIsChecked={(value) => {
            console.log("info4444 ==>");
            handleSetShowContent("info4")
          }}
        />
      </div>
      <div
        className={`${styles.contentContainer} ${showContent.info4 ? styles.active : styles.disabled}`}
      >
        <div className={styles.messageConfigurationContainer}>
          <EmailConfiguration
            showContent={showContent.info4}
            mailBox={mailBox}
            setMailBox={setMailBox}
            data={data}
            emailConnections={emailConnections}
            placeholder={placeholder}
            selectedEmailConnection={
              selectedEmailConnection || "ejemplo@email.com"
            }
            setSelectedEmailConnection={setSelectedEmailConnection}
            forToMessage={forToMessage}
            setForToMessage={setForToMessage}
            inputFor={inputFor}
            setInputFor={setInputFor}
            setSubjectUpdated={setSubjectUpdated}
            icon={"Gmail"}
            cssGmail={showContent.info1 ? styles.cssGmail : ""}
            handleConfigurationChange={handleConfigurationChange}
            configuration={configuration}
          />

          {/* Whatsapp Configuration */}
          <EmailConfiguration
            showContent={showContent.info4}
            mailBox={mailBoxWhatsapp}
            setMailBox={setMailBoxWhatsapp}
            handleConfigurationChange={handleConfigurationChange}
            data={data}
            emailConnections={emailConnections}
            placeholder={placeholder}
            selectedEmailConnection={selectedEmailConnection || "+987654321"}
            setSelectedEmailConnection={setSelectedEmailConnection}
            forToMessage={forToMessageWhatsapp}
            setForToMessage={setForToMessageWhatsapp}
            inputFor={inputForWhatsapp}
            setInputFor={setInputForWhatsapp}
            configuration={configuration}
            setSubjectUpdated={setSubjectUpdatedWhatsapp}
            whatsappConfiguration={"whatsapp"}
            icon={"WhatsApp"}
            fromWhatsApp={true}
            setShowCategory={setShowCategory}
            keyWordToSetShowCategory={"qr"}
          />
        </div>
        {showContent.info4 && (
          <div style={{ marginTop: "20px" }}>
            <CustomAutomationsWrapper
              Icon={<CampanaBordes />}
              showContent={configuration.notificateErrors}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {configuration?.notificateErrors && (
                  <GreenBell />
                )}
                <div className={styles.infoContainer}>
                  <div>
                    Activa validaciones avanzadas para notificar posibles
                    errores
                  </div>
                  <span>
                    Asegura la precisión de tus datos con alertas en caso de
                    inconsistencias.
                  </span>
                </div>
                <OptionsSwitchComponent
                  border={"none"}
                  marginLeft={"auto"}
                  isChecked={configuration?.notificateErrors || false}
                  setIsChecked={(value) =>
                    handleConfigurationChange("notificateErrors", value)
                  }
                />
              </div>
            </CustomAutomationsWrapper>
          </div>
        )}
      </div>
    </CustomAutomationsWrapper>
  );
};

export default FileInputNotification;
