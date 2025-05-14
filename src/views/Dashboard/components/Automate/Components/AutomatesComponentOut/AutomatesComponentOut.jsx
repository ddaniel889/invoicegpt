import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  createAutomation,
  getWhatssapQr,
  updateAutomation,
} from "../../../../../../actions/automate";
import SelectCategori from "../../panelAutomate/SelectCategori";
import AutomateCreateOut from "../AutomateCreateOut/AutomateCreateOut";

import { ReactComponent as TelematelIcon } from "../../../../assets/telematel.svg";
import { ReactComponent as GoogleSheetsIcon } from "../../../../assets/excelCircle.svg";
// import { ReactComponent as XMLIcon } from "../../../../assets/XmlsCircle.svg";
import { ReactComponent as XMLIcon } from "../../../../assets/XMLBig.svg";

import { ReactComponent as OdooIcon } from "../../../../assets/OdooCircleNew.svg";
import { ReactComponent as WoltersIcon } from "../../../../assets/wolters-icon.svg";
import { ReactComponent as AgencyIcon } from "../../../../assets/agenciaTributariaCircle.svg";
// import { ReactComponent as WhatsAppIcon } from "../../../../assets/whatsappCircle.svg";
import { ReactComponent as WhatsAppIcon } from "../../../../assets/whatsappIcon.svg";
// import { ReactComponent as FTPIcon } from "../../../../assets/ftp.svg";
import { ReactComponent as FTPIcon } from "../../../../assets/WhiteFTPCircle.svg";
// import { ReactComponent as HoldedIcon } from "../../../../assets/holded-icon.svg";
import { ReactComponent as HoldedIcon } from "../../../../assets/WhiteHoldedCircle.svg";
import { ReactComponent as EsPublico } from "../../../../assets/gestionaEsPubliconNewLogoCircle.svg";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import styles from "./AutomatesComponentOut.module.css";
import { useTranslation } from "react-i18next";
import VariableModal from "../../../VariableModal/VariableModal";

const AutomatesComponentOut = ({
  type,
  typeContent,
  automationData,
  formAutomateContainerRef,
  saveConfiguration,
  close,
  setIsModalAutomate,
  typeVariableModal, setTypeVariableModal,
  showVariableListModal, setShowVariableListModal,
  showVariableModal, setShowVariableModal
}) => {
  const [t] = useTranslation("AutomatesComponent");
  const { user } = useSelector((state) => state.user);
  const gloabalstate = useSelector((state) => state.automate);
  const [showCategory, setShowCategory] = useState(false);
  const dispatch = useDispatch();

  /* Aqui obtenemos el qr de whatsapp */
  const [showFormtoGetQr, setShowFormtoGetQr] = useState(true);
  const [deviceName, setDeviceName] = useState("");
  const [showQrWhatsApp, setShowQrWhatsApp] = useState(false);
  const [qr, setQr] = useState("");
  const whatsappQr = useSelector((state) => state.automate.whatsappQr);
  useEffect(() => {
    console.log("whatsappQr", whatsappQr);
    setQr(whatsappQr);
    return () => {
      setQr("");
    };
  }, [whatsappQr]);
  /* Fin obtenemos el qr de whatsapp */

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

  console.log("automationData ==>", automationData);

  useEffect(() => {
    function clearObject(obj) {
      // Si el valor es un objeto, lo procesamos recursivamente
      if (obj && typeof obj === "object" && !Array.isArray(obj)) {
        return Object.fromEntries(
          Object.entries(obj).map(([key, value]) => [key, clearObject(value)])
        );
      }
      // Si el valor no es un objeto, lo convertimos en string vacío
      return "";
    }

    // if (!automationData) {
    setAgenciaConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setEsPublicoGestionaConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setFtpConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setGoogleSheetsConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setHoldedConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setOdooConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setTelematelConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setWhatsAppNotificationsConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setWoltersConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    setXMLConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });
    // }
  }, [type]);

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
    if (saveConfiguration) {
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

        if (
          type === "Telematel" ||
          type === "esPúblico Gestiona" ||
          type === "Google Sheets" ||
          type === "XML" ||
          type === "Odoo" ||
          type === "Wolters" ||
          type === "Agencia Tributaria" ||
          type === "whatsApp notifications" ||
          type === "Holded" ||
          type === "FTP" ||
          type === "Acrobat"
        ) {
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
        }
      };
      handleAddAutomation();
    }
  }, [saveConfiguration]);

  const generateQR = async (e) => {
    e.preventDefault();
    dispatch(getWhatssapQr({ userId: user.id, deviceName }));
    setDeviceName("");
    setShowFormtoGetQr(false);
  };

  const handlePopUps = (fromWhat) => {
    console.log("fromWhat OutSide ==>", fromWhat);
    if (fromWhat === "qr") {
      setShowQrWhatsApp((prev) => !prev);
    } else {
      // esto mostrara "Nueva Categoria"
      setShowCategory((prev) => !prev);
    }
  };

  console.log("showQrWhatsApp ==S", showQrWhatsApp);
  console.log("type out ==S 9911", type);

  return (
    <>
      {(() => {
        switch (type) {
          case "esPúblico Gestiona":
            return (
              <AutomateCreateOut
                type={type}
                configuration={esPublicoGestionaConfiguration}
                setConfiguration={setEsPublicoGestionaConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<EsPublico height={25} width={25} />}
                IconHeaderModAddConnection={EsPublico}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Google Sheets":
            return (
              <AutomateCreateOut
                type={type}
                configuration={googleSheetsConfiguration}
                setConfiguration={setGoogleSheetsConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<GoogleSheetsIcon height={25} width={25} />}
                IconHeaderModAddConnection={GoogleSheetsIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "XML":
            return (
              <AutomateCreateOut
                type={type}
                configuration={XMLConfiguration}
                setConfiguration={setXMLConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<XMLIcon height={23} width={23} />}
                IconHeaderModAddConnection={XMLIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}    typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Odoo":
            return (
              <AutomateCreateOut
                type={type}
                configuration={odooConfiguration}
                setConfiguration={setOdooConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<OdooIcon height={25} width={25} />}
                IconHeaderModAddConnection={OdooIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Wolters":
            return (
              <AutomateCreateOut
                type={type}
                configuration={woltersConfiguration}
                setConfiguration={setWoltersConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<WoltersIcon height={25} width={25} />}
                IconHeaderModAddConnection={WoltersIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Agencia Tributaria":
            return (
              <AutomateCreateOut
                type={type}
                configuration={agenciaConfiguration}
                setConfiguration={setAgenciaConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<AgencyIcon height={25} width={25} />}
                IconHeaderModAddConnection={AgencyIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Notificaciones Whatsapp":
            return (
              <AutomateCreateOut
                type={type}
                configuration={whatsAppNotificationsConfiguration}
                setConfiguration={setWhatsAppNotificationsConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<WhatsAppIcon height={25} width={25} />}
                IconHeaderModAddConnection={WhatsAppIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Holded":
            return (
              <AutomateCreateOut
                type={type}
                configuration={holdedConfiguration}
                setConfiguration={setHoldedConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<HoldedIcon height={25} width={25} />}
                IconHeaderModAddConnection={HoldedIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "FTP":
            return (
              <AutomateCreateOut
                type={type}
                configuration={ftpConfiguration}
                setConfiguration={setFtpConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<FTPIcon height={25} width={25} />}
                IconHeaderModAddConnection={FTPIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          case "Telematel":
            return (
              <AutomateCreateOut
                type={type}
                configuration={telematelConfiguration}
                setConfiguration={setTelematelConfiguration}
                typeContent={typeContent}
                setShowCategory={handlePopUps}
                formAutomateContainerRef={formAutomateContainerRef}
                iconType={<TelematelIcon height={25} width={25} />}
                IconHeaderModAddConnection={TelematelIcon}
                close={close}
                setIsModalAutomate={setIsModalAutomate}
                typeVariableModal={typeVariableModal}
                setTypeVariableModal={setTypeVariableModal}
                showVariableListModal={showVariableListModal}
                setShowVariableListModal={setShowVariableListModal}
                showVariableModal={showVariableModal}
                setShowVariableModal={setShowVariableModal}
              />
            );
          default:
            return <></>;
        }
      })()}
      {(() => {
        switch (type) {
          case "esPúblico Gestiona":
            return (
              // <SelectCategori
              //   configuration={esPublicoGestionaConfiguration}
              //   setConfiguration={setEsPublicoGestionaConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={esPublicoGestionaConfiguration}
                setConfiguration={setEsPublicoGestionaConfiguration}
              />
            );
          case "Google Sheets":
            return (
              // <SelectCategori
              //   configuration={googleSheetsConfiguration}
              //   setConfiguration={setGoogleSheetsConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={googleSheetsConfiguration}
                setConfiguration={setGoogleSheetsConfiguration}
              />
            );
          case "XML":
            return (
              // <SelectCategori
              //   configuration={XMLConfiguration}
              //   setConfiguration={setXMLConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={XMLConfiguration}
                setConfiguration={setXMLConfiguration}
              />
            );
          case "Odoo":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={odooConfiguration}
                setConfiguration={setOdooConfiguration}
              />
              // <SelectCategori
              //   configuration={odooConfiguration}
              //   setConfiguration={setOdooConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          case "Wolters":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={woltersConfiguration}
                setConfiguration={setWoltersConfiguration}
              />
              // <SelectCategori
              //   configuration={woltersConfiguration}
              //   setConfiguration={setWoltersConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          case "Agencia Tributaria":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={agenciaConfiguration}
                setConfiguration={setAgenciaConfiguration}
              />
              // <SelectCategori
              //   configuration={agenciaConfiguration}
              //   setConfiguration={setAgenciaConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          case "Notificaciones Whatsapp":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={whatsAppNotificationsConfiguration}
                setConfiguration={setWhatsAppNotificationsConfiguration}
              />
              // <SelectCategori
              //   configuration={whatsAppNotificationsConfiguration}
              //   setConfiguration={setWhatsAppNotificationsConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          case "Holded":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={holdedConfiguration}
                setConfiguration={setHoldedConfiguration}
              />
              // <SelectCategori
              //   configuration={holdedConfiguration}
              //   setConfiguration={setHoldedConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          case "FTP":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={ftpConfiguration}
                setConfiguration={setFtpConfiguration}
              />
              // <SelectCategori
              //   configuration={ftpConfiguration}
              //   setConfiguration={setFtpConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          case "Telematel":
            return (
              <VariableModal
                setShowVariableModal={setShowCategory}
                VariableModal={showCategory}
                type={"category"}
                configuration={telematelConfiguration}
                setConfiguration={setTelematelConfiguration}
              />
              // <SelectCategori
              //   configuration={telematelConfiguration}
              //   setConfiguration={setTelematelConfiguration}
              //   showCategory={showCategory}
              //   setShowCategory={handlePopUps}
              // />
            );
          default:
            return null;
        }
      })()}

      {showQrWhatsApp && (
        <AddConnectionModal
          close={() => handlePopUps("qr")}
          type="WhatsApp"
          icon={<WhatsAppIcon />}
          IconHeader={<WhatsAppIcon height={"30px"} width={"30px"} />}
          custonHeight="auto"
          customCss={"customCss"}
        >
          {qr ? (
            <div className={styles.qrContainer}>
              <img src={qr} alt="whatsapp" />
            </div>
          ) : showFormtoGetQr ? (
            <form onSubmit={generateQR} className={styles.formContent}>
              <div className={styles.contentInput}>
                <label htmlFor="deviceName">{t("deviceName")}</label>
                <div className={styles.inputContainer}>
                  <input
                    type="text"
                    id="deviceName"
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    placeholder={t("MyPhoneWorkPhone")}
                    required
                    className={styles.inputNameDevice}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={deviceName.length < 3}
                className={styles.buttonNameDevice}
              >
                {t("generateQrCode")}
              </button>
            </form>
          ) : (
            <div className={styles.qrContainer}>
              <span className={styles.loader}></span>
            </div>
          )}
        </AddConnectionModal>
      )}
    </>
  );
};

export default AutomatesComponentOut;
