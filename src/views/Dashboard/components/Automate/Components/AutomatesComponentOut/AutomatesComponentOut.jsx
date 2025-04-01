import React, { useEffect, useRef, useState } from "react";
import styles from "./panelAutomate.module.css";
import { data } from "../utils/automatesJson";
import EsPublicoGestionaFormAutomate from "../Components/EsPublicoGestionaFormAutomate/EsPublicoGestionaFormAutomate";
import GoogleSheetsFormAutomate from "../Components/GoogleSheetsFormAutomate/GoogleSheetsFormAutomate";
import XmlFormAutomate from "../Components/XmlFormAutomate/XmlFormAutomate";
import OdooFormAutomate from "../Components/OdooFormAutomate/OdooFormAutomate";
import WoltersKluwerA3FormAutomate from "../Components/WoltersKluwerA3/WoltersKluwerA3FormAutomate";
import AgencyTributFormAutomate from "../Components/AgencyTributFormAutomate/AgencyTributFormAutomate";
import WhatsAppSendNotificationsFormAutomate from "../Components/WhatsAppSendNotificationsFormAutomate/WhatsAppSendNotificationsFormAutomate";
import { useDispatch, useSelector } from "react-redux";
import {
  createAutomation,
  updateAutomation,
} from "../../../../../actions/automate";
import { useNavigate } from "react-router-dom";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import automation from "../../../assets/automation.svg";
import HoldedFormAutomate from "../Components/HoldedFormAutomate/HoldedFormAutomate";
import FTPFormAutomate from "../Components/FTPFormAutomate/FTPFormAutomate";
import TelematelFormAutomate from "../Components/TelamatelFormAutomate/TelematelFormAutomate";
import SelectCurrencyPopup from "../../SelectCurrencyPopup/SelectCurrencyPopup";
import HeaderCard from "../../HeaderCard/HeaderCard";
import Button from "../../Button/Button";
import { ReactComponent as IconLock } from "../../panelAutomate/assets/icon_lock.svg";
import SelectCategori from "./SelectCategori";

const AutomatesComponentOut = ({
  type,
  close,
  typeContent,
  isAnimating,
  automationData,
  setIsModalAutomate,
}) => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { selectedEmailConnection, automateSelected } = useSelector(
    (state) => state.automate
  ); // Aca tenemos el array de automates del user (con toda la info dentro, no solo ids)
  console.log("automateSelected 999==>", automateSelected);
  const gloabalstate = useSelector((state) => state.automate);
  console.log("gloabalstate en PanelAutomate 52", gloabalstate);
  const dispatch = useDispatch();
  const [dataFilter, setDataFilter] = useState(data || newData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [showCategory, setShowCategory] = useState(false);
  const formAutomateContainerRef = useRef(null);
  const handleDataFilter = (searchTerm) => {
    const filteredData = data.filter((card) =>
      card.automateName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDataFilter(filteredData);
  };

  const [esPublicoGestionaConfiguration, setEsPublicoGestionaConfiguration] =
    useState({
      type: "esPúblico Gestiona",
      folderLocation: "/Inicio/",
      selectedPublicoGestionaConnection: "",
      publicoGestionaConnectionData: [],
      notificateAfterExport: false,
      notificateGmail: false,
      notificateWhatsApp: false,
      gmailTo: "",
      gmailSubject: "",
      gmailBody: "",
      whatsAppToNotificate: "",
      whatsAppMessage: "",
      notificateAfterError: false,
      notificateErrorGmail: false,
      notificateErrorWhatsApp: false,
      errorGmailTo: "",
      errorGmailSubject: "",
      errorGmailBody: "",
      errorWhatsAppToNotificate: "",
      errorWhatsAppMessage: "",
      inputType: true,
    });


  const [googleSheetsConfiguration, setGoogleSheetsConfiguration] = useState({
    type: "Google Sheets",
    selectedGoogleSheetsConnection: "",
    googleSheetsConnectionData: [],
    sheetId: "",
    sheetTitle: "",
    generalConfiguration: {},
    notificateAfterCreatingRow: true,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    inputType: false,
  });

  const [XMLConfiguration, setXMLConfiguration] = useState({
    type: "XML",
    fileName: "",
    filesSource: "/Inicio/",
    folderLocation: "/Inicio/",
    formatType: "",
    notificateAfterExport: true,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    notificateAfterError: false,
    notificateErrorGmail: false,
    notificateErrorWhatsApp: false,
    errorGmailTo: "",
    errorGmailSubject: "",
    errorGmailBody: "",
    errorWhatsAppToNotificate: "",
    errorWhatsAppMessage: "",
    inputType: false,
  });

  const [odooConfiguration, setOdooConfiguration] = useState({
    type: "Odoo",
    selectedOdooConnection: "",
    odooConnectionData: [],
    filesSource: "/Inicio/",
    folderLocation: "/Inicio/",
    formatType: "",
    changeFileName: false,
    fileName: "",
    addTag: false,
    tags: [],
    notificateAfterExport: true,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    notificateAfterError: false,
    notificateErrorGmail: false,
    notificateErrorWhatsApp: false,
    errorGmailTo: "",
    errorGmailSubject: "",
    errorGmailBody: "",
    errorWhatsAppToNotificate: "",
    errorWhatsAppMessage: "",
    inputType: false,
  });

  const [woltersConfiguration, setWoltersConfiguration] = useState({
    type: "Wolters",
    selectedWoltersConnection: "",
    woltersConnectionData: [],
    filesSource: "",
    folderLocation: "/Inicio/",
    formatType: "",
    changeFileName: false,
    fileName: "",
    notificateAfterExport: true,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    notificateAfterError: false,
    notificateErrorGmail: false,
    notificateErrorWhatsApp: false,
    errorGmailTo: "",
    errorGmailSubject: "",
    errorGmailBody: "",
    errorWhatsAppToNotificate: "",
    errorWhatsAppMessage: "",
    inputType: false,
  });

  const [agenciaConfiguration, setAgenciaConfiguration] = useState({
    type: "Agencia",
    selectedAgenciaConnection: "",
    agenciaConnectionData: [],
    notificateAfterExport: true,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    notificateAfterError: false,
    notificateErrorGmail: false,
    notificateErrorWhatsApp: false,
    errorGmailTo: "",
    errorGmailSubject: "",
    errorGmailBody: "",
    errorWhatsAppToNotificate: "",
    errorWhatsAppMessage: "",
    inputType: false,
  });

  const [
    whatsAppNotificationsConfiguration,
    setWhatsAppNotificationsConfiguration,
  ] = useState({
    type: "whatsApp notifications",
    selectedWhatsAppConnection: "",
    whatsAppConnectionData: [],
    phoneNumbers: [],
    notificationsFromFolder: "/Inicio/",
    newFileNotification: true,
    tagUpdateNotification: true,
    notificateDaysBeforeDueDate: true,
    inputType: false,
  });

  const [holdedConfiguration, setHoldedConfiguration] = useState({
    type: "Holded",
    selectedHoldedConnection: "",
    holdedConnectionData: [],
    filesSource: "",
    folderLocation: "/Inicio/",
    formatType: "",
    changeFileName: false,
    fileName: "",
    notificateAfterExport: true,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    notificateAfterError: false,
    notificateErrorGmail: false,
    notificateErrorWhatsApp: false,
    errorGmailTo: "",
    errorGmailSubject: "",
    errorGmailBody: "",
    errorWhatsAppToNotificate: "",
    errorWhatsAppMessage: "",
    inputType: false,
  });

  const [ftpConfiguration, setFtpConfiguration] = useState({
    type: "FTP",
    filesSource: "/FTP",
    selectedFTPConnection: "",
    ftpConnectionData: [],
    filesKeyWords: [],
    filesKeyWordsExactMatch: true,
    selectedFileTypes: [],
    allowAllFileTypes: true,
    changeFileName: false,
    fileName: "",
    inputType: false,
  });

  const [telematelConfiguration, setTelematelConfiguration] = useState({
    type: "Telematel",
    filesSource: "/Telematel",
    selectedTelematelConnection: "",
    telematelConnectionData: [],
    filesKeyWords: [],
    filesKeyWordsExactMatch: true,
    selectedFileTypes: [],
    allowAllFileTypes: true,
    changeFileName: false,
    fileName: "",
    inputType: false,
  });

  //   =====================================================================================
  console.log("automationData ==>", automationData);

  useEffect(() => {
    if (automationData) {
      console.log("AUTOMATIONDATA LOADED", automationData);
      if (automationData.type === "esPúblico Gestiona") {
        console.log("Setting esPublicoGestionaConfiguration", automationData);
        setEsPublicoGestionaConfiguration(automationData);
      } else if (automationData.type === "Google Sheets") {
        console.log("Setting googleSheetsConfiguration", automationData);
        setGoogleSheetsConfiguration(automationData);
      } else if (automationData.type === "XML") {
        console.log("Setting XML configuration", automationData);
        setXMLConfiguration(automationData);
      } else if (automationData.type === "Odoo") {
        console.log("Setting Odoo configuration", automationData);
        setOdooConfiguration(automationData);
      } else if (automationData.type === "Wolters") {
        console.log("Setting Wolters configuration", automationData);
        setWoltersConfiguration(automationData);
      } else if (
        automationData.automationData?.type === "whatsApp notifications"
      ) {
        console.log(
          "Setting whatsApp notifications configuration",
          automationData
        );
        setWhatsAppNotificationsConfiguration(automationData);
      } else if (automationData.type === "Agencia Tributaria") {
        console.log("Setting Agencia Tributaria configuration", automationData);
        setAgenciaConfiguration(automationData);
      } else if (automationData.type === "FTP") {
        console.log("FTP configuration", automationData);
        setFtpConfiguration(automationData);
      } else if (automationData.type === "Telematel") {
        console.log("Telematel configuration", automationData);
        setTelematelConfiguration(automationData);
      }
    }
  }, [automationData]);

  useEffect(() => {
    if (searchTerm === "") {
      setDataFilter(data || newData);
    } else {
      handleDataFilter(searchTerm);
    }
  }, [searchTerm]);

  const handleAddAutomation = async () => {
    console.log("Adding automation...", type);

    let selectedAutomationData;

    if (type === "Telematel") {
      selectedAutomationData = {
        ...telematelConfiguration,
        type: type,
      };
    } else if (type === "esPúblico Gestiona") {
      selectedAutomationData = {
        ...esPublicoGestionaConfiguration,
        type: type,
      };
    } else if (type === "Google Sheets") {
      selectedAutomationData = {
        ...googleSheetsConfiguration,
        type: type,
      };
    } else if (type === "XML") {
      selectedAutomationData = {
        ...XMLConfiguration,
        type: "XML",
      };
    } else if (type === "Odoo") {
      selectedAutomationData = {
        ...odooConfiguration,
        type: "Odoo",
      };
    } else if (type === "Wolters") {
      selectedAutomationData = {
        ...woltersConfiguration,
        type: "Wolters",
      };
    } else if (type === "Agencia Tributaria") {
      selectedAutomationData = {
        ...agenciaConfiguration,
        type: "Agencia Tributaria",
      };
    } else if (type === "whatsApp notifications") {
      selectedAutomationData = {
        ...whatsAppNotificationsConfiguration,
        type: "whatsApp notifications",
      };
    } else if (type === "Holded") {
      selectedAutomationData = {
        ...holdedConfiguration,
        type: "Holded",
      };
    } else if (type === "FTP") {
      selectedAutomationData = {
        ...ftpConfiguration,
        type: "FTP",
      };
    } else if (type === "Acrobat") {
      selectedAutomationData = {
        ...acrobatConfiguration,
        type: "Acrobat",
      };
    }
    // Por el momento testeamos con gmail y outlook

    console.log("CREATIING AUTOMATION", selectedAutomationData);
    if (user && selectedAutomationData?.id) {
      console.log("UPDATING AUTOMATION", selectedAutomationData?.id);
      dispatch(
        updateAutomation({
          automationId: selectedAutomationData?.id,
          // toUpdate: { automationData: selectedAutomationData },
          toUpdate: selectedAutomationData,
          userId: user?.id,
        })
      );
    } else if (user) {
      console.log("CREATING AUTOMATION");
      dispatch(
        createAutomation({
          userId: user?.id,
          email: user?.email,
          automationData: selectedAutomationData,
        })
      );
    }
  };

  return (
    <ModalBlackBgTemplate
      close={close}
      isAnimating={isAnimating}
      cssToPanelAutomate="cssToPanelAutomate"
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <HeaderCard title={"Añadir Automatización"} setState={close}>
            {/* <Button type="white">Atrás</Button> */}
            {selectedEmailConnection && (
              <Button
                action={async () => {
                  // await handleAddAutomation();
                  // close();
                  // setTimeout(() => {
                  //   setIsModalAutomate(true);
                  // }, 300);
                }}
              >
                Probar Conexion
              </Button>
            )}
            <Button
              action={async () => {
                await handleAddAutomation();
                close();
                setTimeout(() => {
                  setIsModalAutomate(true);
                }, 300);
              }}
            >
              {" "}
              <img src={automation} alt="automation" />
              Guardar
            </Button>
          </HeaderCard>
          <div className={styles.body}>
            <div
              className={styles.formAutomateContainer}
              ref={formAutomateContainerRef}
            >
              {(() => {
                switch (type) {
                  case "esPúblico Gestiona":
                    return (
                      <EsPublicoGestionaFormAutomate
                        configuration={esPublicoGestionaConfiguration}
                        setConfiguration={setEsPublicoGestionaConfiguration}
                        type={type}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "Google Sheets":
                    return (
                      <GoogleSheetsFormAutomate
                        configuration={googleSheetsConfiguration}
                        setConfiguration={setGoogleSheetsConfiguration}
                        type={type}
                        typeContent={typeContent}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                      />
                    );
                  case "XML":
                    return (
                      <XmlFormAutomate
                        configuration={XMLConfiguration}
                        setConfiguration={setXMLConfiguration}
                        type={type}
                        typeContent={typeContent}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                      />
                    );
                  case "Odoo":
                    return (
                      <OdooFormAutomate
                        configuration={odooConfiguration}
                        setConfiguration={setOdooConfiguration}
                        type={type}
                        typeContent={typeContent}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                      />
                    );
                  case "Wolters":
                    return (
                      <WoltersKluwerA3FormAutomate
                        type={type}
                        configuration={woltersConfiguration}
                        setConfiguration={setWoltersConfiguration}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "Agencia Tributaria":
                    return (
                      <AgencyTributFormAutomate
                        type={type}
                        configuration={agenciaConfiguration}
                        setConfiguration={setAgenciaConfiguration}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "whatsApp notifications":
                    return (
                      <WhatsAppSendNotificationsFormAutomate
                        type={type}
                        configuration={whatsAppNotificationsConfiguration}
                        setConfiguration={setWhatsAppNotificationsConfiguration}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "Holded":
                    return (
                      <HoldedFormAutomate
                        type={type}
                        configuration={holdedConfiguration}
                        setConfiguration={setHoldedConfiguration}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "FTP":
                    return (
                      <FTPFormAutomate
                        configuration={ftpConfiguration}
                        setConfiguration={setFtpConfiguration}
                        type={type}
                        typeContent={typeContent}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                      />
                    );
                  case "Telematel":
                    return (
                      <TelematelFormAutomate
                        configuration={telematelConfiguration}
                        setConfiguration={setTelematelConfiguration}
                        type={type}
                        typeContent={typeContent}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                      />
                    );
                  default:
                    return <div>Falta figma</div>;
                }
              })()}
              <div className={styles.footer}>
                <IconLock />
                <span>
                  Automaticamente FacturaGPT analizará los datos de forma segura
                </span>
              </div>
            </div>
            {(() => {
              switch (type) {
                case "esPúblico Gestiona":
                  return (
                    <SelectCategori
                      configuration={esPublicoGestionaConfiguration}
                      setConfiguration={setEsPublicoGestionaConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Google Sheets":
                  return (
                    <SelectCategori
                      configuration={googleSheetsConfiguration}
                      setConfiguration={setGoogleSheetsConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "XML":
                  return (
                    <SelectCategori
                      configuration={XMLConfiguration}
                      setConfiguration={setXMLConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Odoo":
                  return (
                    <SelectCategori
                      configuration={odooConfiguration}
                      setConfiguration={setOdooConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Wolters":
                  return (
                    <SelectCategori
                      configuration={woltersConfiguration}
                      setConfiguration={setWoltersConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Agencia Tributaria":
                  return (
                    <SelectCategori
                      configuration={agenciaConfiguration}
                      setConfiguration={setAgenciaConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "whatsApp notifications":
                  return (
                    <SelectCategori
                      configuration={whatsAppNotificationsConfiguration}
                      setConfiguration={setWhatsAppNotificationsConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Holded":
                  return (
                    <SelectCategori
                      configuration={holdedConfiguration}
                      setConfiguration={setHoldedConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "FTP":
                  return (
                    <SelectCategori
                      configuration={ftpConfiguration}
                      setConfiguration={setFtpConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Telematel":
                  return (
                    <SelectCategori
                      configuration={telematelConfiguration}
                      setConfiguration={setTelematelConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                default:
                  return null;
              }
            })()}
          </div>
          {showSelectCurrencyPopup && (
            <SelectCurrencyPopup
              setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
              setSelectedCurrency={setSelectedCurrency}
              selectedCurrency={selectedCurrency}
            />
          )}
        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default AutomatesComponentOut;
