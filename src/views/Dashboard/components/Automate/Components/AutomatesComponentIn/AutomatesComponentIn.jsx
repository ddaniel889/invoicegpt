import React, { useEffect, useRef, useState } from "react";
import styles from "./panelAutomate.module.css";
import GmailCreateAutomate from "../Components/GmailFormCreateAutomate/Gmail";
import OutlookCreateAutomate from "../Components/OutlookFormCreateAutomate/Outlook";
import GoogleDriveFormCreateAutomate from "../Components/GoogleDriveFormCreateAutomate/GoogleDriveFormCreateAutomate";
import WhatsAppFormCreateAutomate from "../Components/WhatsAppFormCreateAutomate/WhatsAppFormCreateAutomate";
import { useDispatch, useSelector } from "react-redux";
import {
  createAutomation,
  updateAutomation,
} from "../../../../../actions/automate";
import { useNavigate } from "react-router-dom";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import automation from "../../../assets/automation.svg";
import DropboxFormCreateAutomate from "../Components/DropboxFormCreateAutomate/DropboxFormCreateAutomate";
import SelectCurrencyPopup from "../../SelectCurrencyPopup/SelectCurrencyPopup";
import HeaderCard from "../../HeaderCard/HeaderCard";
import Button from "../../Button/Button";
import { ReactComponent as IconLock } from "../panelAutomate/assets/icon_lock.svg";
import SelectCategori from "./SelectCategori";

const PanelAutomate = ({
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
  console.log("automateSelected 999==>", automateSelected)
  const gloabalstate = useSelector(state => state.automate)
  console.log("gloabalstate en PanelAutomate 52",gloabalstate)
  const dispatch = useDispatch();
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [showCategory, setShowCategory] = useState(false);
  const formAutomateContainerRef = useRef(null);

  //   ================================ INPUT CONFIGS =====================================

  const [gmailConfiguration, setGmailConfiguration] = useState({
    folderLocation: "/Inicio/",
    includeAllRemitents: true,
    subjectExactMatch: true,
    bodyExactMatch: true,
    attachmentExactMatch: true,
    selectedTypes: [],
    addedRemitents: [],
    subjectKeyWords: [],
    bodyKeyWords: [],
    emailConnectionData: [],
    selectedEmailConnection: "",
    fileName: "",
    tags: "",
    notificateAfterExport: false,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    totalAmount: {
      currency: "USD",
      min: 0,
      max: 0,
    },

    inputType: true,

    labels: null,
    filesExactMatch: false,
    phoneListNotificate: [],
    showContentSelectInfoToProcess: null,
    showContentImport: null,
    showContentExport: null,
    shotContentNotification: null,
    emailListColab: [],
  });

  const [outlookConfiguration, setOutlookConfiguration] = useState({
    folderLocation: "/Inicio/",
    includeAllRemitents: true,
    subjectExactMatch: true,
    bodyExactMatch: true,
    attachmentExactMatch: true,
    selectedTypes: [],
    addedRemitents: [],
    subjectKeyWords: [],
    bodyKeyWords: [],
    emailConnectionData: [],
    selectedEmailConnection: "",
    fileName: "",
    tags: "",
    notificateAfterExport: false,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",

    inputType: true,

    totalAmount: {
      currency: "USD",
      min: 0,
      max: 0,
    },
    labels: null,
    filesExactMatch: false,
    phoneListNotificate: [],
    showContentSelectInfoToProcess: null,
    showContentImport: null,
    showContentExport: null,
    shotContentNotification: null,
    emailListColab: [],
  });

  const [whatsAppConfiguration, setWhatsAppConfiguration] = useState({
    type: "WhatsApp",
    phoneNumber: "",
    folderLocation: "/Inicio/",
    selectedWhatsAppConnection: "",
    whatsAppConnectionData: [],
    phoneNumbers: [],
    notificateAfterExport: false,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppMessage: "",
    inputType: true,
  });

  const [googleDriveConfiguration, setGoogleDriveConfiguration] = useState({
    type: "Google Drive",
    folderLocation: "/Inicio/",
    selectedGoogleDriveConnection: "",
    googleDriveConnectionData: [],
    filesKeyWords: [],
    filesKeyWordsExactMatch: true,
    selectedFileTypes: [],
    allowAllFileTypes: true,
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
    inputType: true,
  });

  const [dropBoxConfiguration, setDropBoxConfiguration] = useState({
    type: "Dropbox",
    folderLocation: "/Inicio/",
    selectedDropboxConnection: "",
    dropboxConnectionData: [],
    filesKeyWords: [],
    filesKeyWordsExactMatch: true,
    selectedFileTypes: [],
    allowAllFileTypes: true,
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
    inputType: true,
  });

  //   =====================================================================================
  console.log("automationData ==>", automationData);

  useEffect(() => {
    if (automationData) {
      console.log("AUTOMATIONDATA LOADED", automationData);
      if (automationData.type === "WhatsApp") {
        console.log("Setting whatsAppConfiguration", automationData);
        setWhatsAppConfiguration(automationData);
      } else if (automationData.type === "Gmail") {
        console.log("Setting gmailAndOutlookConfiguration", automationData);
        // setGmailConfiguration(automationData.automationData);
        setGmailConfiguration(automationData);
      } else if (automationData.type === "Outlook") {
        console.log("Setting OutlookConfiguration", automationData);
        setOutlookConfiguration(automationData);
      } else if (automationData.type === "Google Drive") {
        console.log("Setting googleDriveConfiguration", automationData);
        setGoogleDriveConfiguration(automationData);
      } else if (automationData.type === "Dropbox") {
        console.log("Setting dropBoxConfiguration", automationData);
        setDropBoxConfiguration(automationData);
      }
    }
  }, [automationData]);

//   useEffect(() => {
//     if (searchTerm === "") {
//       setDataFilter(data || newData);
//     } else {
//       handleDataFilter(searchTerm);
//     }
//   }, [searchTerm]);

  const handleAddAutomation = async () => {
    console.log("Adding automation...", type);

    let selectedAutomationData;

    if (type === "Gmail") {
      selectedAutomationData = {
        ...gmailConfiguration,
        type: type,
      };
    } else if (type === "Outlook") {
      selectedAutomationData = {
        ...outlookConfiguration,
        type: type,
      };
    } else if (type === "WhatsApp") {
      selectedAutomationData = {
        ...whatsAppConfiguration,
        type: type,
      };
    } else if (type === "Telematel") {
      selectedAutomationData = {
        ...telematelConfiguration,
        type: type,
      };
    } else if (type === "Google Drive") {
      selectedAutomationData = {
        ...googleDriveConfiguration,
        type: type,
      };
    } else if (type === "Dropbox") {
      selectedAutomationData = {
        ...dropBoxConfiguration,
        type: type,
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
                  case "Gmail":
                    return (
                      <GmailCreateAutomate
                        configuration={gmailConfiguration}
                        setConfiguration={setGmailConfiguration}
                        type={type}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "Outlook":
                    return (
                      <OutlookCreateAutomate
                        configuration={outlookConfiguration}
                        setConfiguration={setOutlookConfiguration}
                        type={type}
                        setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                        setSelectedCurrency={setSelectedCurrency}
                        selectedCurrency={selectedCurrency}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "Google Drive":
                    return (
                      <GoogleDriveFormCreateAutomate
                        configuration={googleDriveConfiguration}
                        setConfiguration={setGoogleDriveConfiguration}
                        type={type}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "Dropbox":
                    return (
                      <DropboxFormCreateAutomate
                        configuration={dropBoxConfiguration}
                        setConfiguration={setDropBoxConfiguration}
                        type={type}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    );
                  case "WhatsApp":
                    return (
                      <WhatsAppFormCreateAutomate
                        type={type}
                        configuration={whatsAppConfiguration}
                        setConfiguration={setWhatsAppConfiguration}
                        setShowCategory={setShowCategory}
                        formAutomateContainerRef={formAutomateContainerRef}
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
                case "Gmail":
                  return (
                    <SelectCategori
                      configuration={gmailConfiguration}
                      setConfiguration={setGmailConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Outlook":
                  return (
                    <SelectCategori
                      configuration={outlookConfiguration}
                      setConfiguration={setOutlookConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Google Drive":
                  return (
                    <SelectCategori
                      configuration={googleDriveConfiguration}
                      setConfiguration={setGoogleDriveConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "Dropbox":
                  return (
                    <SelectCategori
                      configuration={dropBoxConfiguration}
                      setConfiguration={setDropBoxConfiguration}
                      showCategory={showCategory}
                      setShowCategory={setShowCategory}
                    />
                  );
                case "WhatsApp":
                  return (
                    <SelectCategori
                      configuration={whatsAppConfiguration}
                      setConfiguration={setWhatsAppConfiguration}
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

export default PanelAutomate;
