import React, { useEffect, useState } from "react";
import GmailCreateAutomate from "../GmailFormCreateAutomate/Gmail";
import OutlookCreateAutomate from "../OutlookFormCreateAutomate/Outlook";
import GoogleDriveFormCreateAutomate from "../GoogleDriveFormCreateAutomate/GoogleDriveFormCreateAutomate";
import WhatsAppFormCreateAutomate from "../WhatsAppFormCreateAutomate/WhatsAppFormCreateAutomate";
import { useDispatch, useSelector } from "react-redux";
import DropboxFormCreateAutomate from "../DropboxFormCreateAutomate/DropboxFormCreateAutomate";
import {
  createAutomation,
  updateAutomation,
} from "../../../../../../actions/automate";
import SelectCategori from "../../panelAutomate/SelectCategori";

const AutomatesComponentIn = ({
  type,
  typeContent,
  automationData,
  formAutomateContainerRef,
  saveConfiguration,
  setShowSelectCurrencyPopup,
  setSelectedCurrency,
  selectedCurrency,
}) => {
  const [showCategory, setShowCategory] = useState(false);
  const { user } = useSelector((state) => state.user);
  const gloabalstate = useSelector((state) => state.automate);
  console.log("gloabalstate en PanelAutomate 52", gloabalstate);
  const dispatch = useDispatch();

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

  useEffect(() => {
    if (saveConfiguration) {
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
        if (
          type === "Gmail" ||
          type === "Outlook" ||
          type === "WhatsApp" ||
          type === "Google Drive" ||
          type === "Dropbox"
        ) {
          console.log("CREATIING AUTOMATION", selectedAutomationData);
          if (user && selectedAutomationData?.id) {
            console.log("UPDATING AUTOMATION", selectedAutomationData?.id);
            dispatch(
              updateAutomation({
                automationId: selectedAutomationData?.id,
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

  return (
    <>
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
                typeContent={typeContent}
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
                typeContent={typeContent}
              />
            );
          case "Google Drive":
            return (
              <GoogleDriveFormCreateAutomate
                configuration={googleDriveConfiguration}
                setConfiguration={setGoogleDriveConfiguration}
                type={type}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setSelectedCurrency={setSelectedCurrency}
                selectedCurrency={selectedCurrency}
                setShowCategory={setShowCategory}
                formAutomateContainerRef={formAutomateContainerRef}
                typeContent={typeContent}
              />
            );
          case "Dropbox":
            return (
              <DropboxFormCreateAutomate
                configuration={dropBoxConfiguration}
                setConfiguration={setDropBoxConfiguration}
                type={type}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setSelectedCurrency={setSelectedCurrency}
                selectedCurrency={selectedCurrency}
                setShowCategory={setShowCategory}
                formAutomateContainerRef={formAutomateContainerRef}
                typeContent={typeContent}
              />
            );
          case "WhatsApp":
            return (
              <WhatsAppFormCreateAutomate
                configuration={whatsAppConfiguration}
                setConfiguration={setWhatsAppConfiguration}
                type={type}
                setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
                setSelectedCurrency={setSelectedCurrency}
                selectedCurrency={selectedCurrency}
                setShowCategory={setShowCategory}
                formAutomateContainerRef={formAutomateContainerRef}
                typeContent={typeContent}
              />
            );
          default:
            return <></>;
        }
      })()}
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
    </>
  );
};

export default AutomatesComponentIn;
