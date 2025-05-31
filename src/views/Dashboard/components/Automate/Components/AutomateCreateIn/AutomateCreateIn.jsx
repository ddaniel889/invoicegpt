import React, { useState, useEffect } from "react";
import styles from "./AutomateCreateIn.module.css";
import HeaderFormsComponent from "../../../HeadersFormsComponent/HeaderFormsComponent";
import SelectLocation from "../../../SelectLocation/SelectLocation";
import { useDispatch, useSelector } from "react-redux";

import EditableInput from "../FileInput/Input";
import FileInputNotification from "../FileInput/Notification";
import FileInputImport from "../FileInput/Import";
import SelectInfoToProcess from "../FileInput/selectInfoToProcces/SelectInfoToProcess";
import { getAuth } from "@src/actions/automate";
import {
  cleanTryConnectionAutomate,
  setAutomateNameTitleIn,
  setSelectedEmailConnection,
} from "../../../../../../slices/automateSlices";

import ModalAddConnection from "../ModalsAddConnection/ModalAddConnection";
import { ReactComponent as Gmail } from "../../../../assets/gmailCircle.svg";
import { ReactComponent as GmailEnG } from "../../../../assets/GmailEnG.svg";
import { ReactComponent as MicrosoftLogo } from "../../../../assets/MicrosoftLogo.svg";
import { ReactComponent as CircleOutlook } from "../../../../assets/outlookCircle.svg";
import { ReactComponent as EmailGray } from "../../../../assets/EmailGray.svg";
import { ReactComponent as GoogleDrive } from "../../../../assets/driveCircle.svg";
import { ReactComponent as DropBox } from "../../../../assets/dropboxCircle.svg";
import { ReactComponent as OneDrive } from "../../../../assets/oneDriveCircle.svg";

import AttachmentNotification from "../AttachmentNotification/AttachmentNotification";
import { useTranslation } from "react-i18next";
import FilterInfoDateKey from "../FilterInfoDateKey/FilterInfoDateKey";

const AutomateCreateIn = ({
  type,
  configuration,
  setConfiguration,
  setShowCategory,
  formAutomateContainerRef,
  iconType,
  IconHeaderModAddConnection,
  typeVariableModal,
  setTypeVariableModal,
  showVariableListModal,
  setShowVariableListModal,
  showVariableModal,
  setShowVariableModal,
}) => {
  console.log('configurationconfiguration',configuration)
  const dispatch = useDispatch();
  const [t] = useTranslation("AutomatesComponent");
  const [showAddConnection, setShowAddConnection] = useState(false);
  const [authData, setAuthData] = useState([]);
  const [authOutlook, setAuthOutlook] = useState([]);
  const [authDrive, setAuthDrive] = useState([]);
  const [userDevices, setUserDevices] = useState([]);
  const [authOneDrive, setAuthOneDrive] = useState([]);

  console.log("type 199 ==>", type);

  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);

  const [showOutlookModalAddConnection, setShowOutlookModalAddConnection] =
    useState(false);

  const { automate } = useSelector((state) => state);
  const [showGmailModalAddConnection, setShowGmailModalAddConnection] =
    useState(false);

    

    const handleConfigurationChange = (field, value, index = null, filterIndex = null) => {
      setConfiguration(prev => {
        const updatedLabels = Array.isArray(prev.labels) ? [...prev.labels] : [];
    
        // Validamos que el label existe
        if (index !== null && updatedLabels[index]) {
          const label = { ...updatedLabels[index] };
    
          // Si quieres actualizar directamente dentro de filters
          if (filterIndex !== null && Array.isArray(label.filters)) {
            const updatedFilters = [...label.filters];
            const filter = { ...updatedFilters[filterIndex] };
    
            // Actualizamos el campo indicado (field) con el nuevo valor
            filter[field] = value;
    
            updatedFilters[filterIndex] = filter;
            label.filters = updatedFilters;
          } 
          // Si es para actualizar otra propiedad del label (como plainTextLabels)
          else if (field === 'plainTextLabels' || field === 'labels') {
            label[field] = value;
          }
    
          updatedLabels[index] = label;
    
          return {
            ...prev,
            labels: updatedLabels
          };
        }
    
        // Actualización genérica (fuera de labels)
        return {
          ...prev,
          [field]: value
        };
      });
    };
    console.log('probandoHOla',configuration)
    
  const OutlookAddConnection = (connection) => {
    const updatedConnections = [
      ...(configuration?.emailConnectionData || []),
      connection,
    ];
    handleConfigurationChange("emailConnectionData", updatedConnections);
    if (!configuration?.selectedEmailConnection) {
      handleConfigurationChange("selectedEmailConnection", connection.email);
    }
  };

  const defaultAddConnection = (connection) => {
    console.log("adding connection", connection);
    const updatedConnections = [
      ...(configuration?.defaultConnectionData || []),
      connection,
    ];
    handleConfigurationChange("defaultConnectionData", updatedConnections);
    if (!configuration?.selectedDefaultConnection) {
      handleConfigurationChange(
        "selectedDefaultConnection",
        connection.clientId
      );
    }
  };

  useEffect(() => {
    if (configuration.selectedEmailConnection) {
      dispatch(
        setSelectedEmailConnection(configuration.selectedEmailConnection || "")
      );
    }
    return () => {
      dispatch(setSelectedEmailConnection(""));
    };
  }, [configuration.selectedEmailConnection]);

  useEffect(() => {
    // if (type === "Gmail") {
    //   dispatch(getAuth("Gmail"));
    // }
    return () => {
      dispatch(cleanTryConnectionAutomate());
    };
  }, []);

  useEffect(() => {
    if (type === "Gmail") {
      if (automate.authData) {
        setAuthData(automate.authData);
      }
    } else if (type === "Outlook") {
      if (automate.authOutlook?.success) {
        console.log("automate.authOutlook", automate.authOutlook);
        const constructorEqualAuthData = automate.authOutlook?.data?.map(
          (ele) => {
            return {
              email: ele.account?.mail,
              userId: ele.userId,
              type: type,
              id: ele._id,
            };
          }
        );
        console.log("constructorEqualAuthData", constructorEqualAuthData);
        setAuthOutlook(constructorEqualAuthData);
      }
    } else if (type === "Google Drive") {
      if (automate.authDrive?.success) {
        console.log("automate.authDrive", automate.authDrive);
        const constructorEqualAuthData = automate.authDrive?.data?.map(
          (ele) => {
            return {
              email: ele.email,
              userId: ele.userId,
              type: type,
              id: ele._id,
            };
          }
        );
        setAuthDrive(constructorEqualAuthData);
      }
    } else if (type === "WhatsApp") {
      if (automate.userDevices?.success) {
        const devices = automate.userDevices?.devices.map((ele) => {
          return {
            email: ele.deviceId,
            userId: ele.userId,
            type: ele.type,
            id: ele.id,
          };
        });
        console.log("devices 321 ==>", devices);
        setUserDevices(devices);
      }
    } else if (type === "One Drive") {
      if (automate.authOneDrive?.success) {
        console.log("automate.authOneDrive", automate.authOneDrive);
        // const constructorEqualAuthData = automate.authOneDrive.data?.map(
        //   (account) => {
        //     return {
        //       email: account.account.username,
        //       userId: account.userId,
        //       type: account.type,
        //       id: account._id,
        //     };
        //   }
        // );
        const constructorEqualAuthDataOneDrive = automate.authOneDrive?.data?.map(
          (ele) => {
            return {
              email: ele.account?.mail,
              userId: ele.userId,
              type: type,
              id: ele._id,
            };
          }
        );
        setAuthOneDrive(constructorEqualAuthDataOneDrive);
      }
    } else {
      setAuthData([]);
      setAuthOutlook([]);
      setUserDevices([]);
    }
  }, [
    automate.authData,
    automate.authOutlook?.success,
    automate.authDrive?.data,
    automate.userDevices,
    type,
  ]);

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleIn(`${t("modifyYourInvoices")} ${type}`));
    } else {
      dispatch(setAutomateNameTitleIn(`${t("addYourInvoices")} ${type}`));
    }
  }, [type, configuration.id]);

  const handleModalAddConnection = (modalType) => {
    if (modalType === "Gmail") {
      setShowGmailModalAddConnection(true);
    } else if (modalType === "Outlook") {
      setShowOutlookModalAddConnection(true);
    }
  };

  return (
    <div style={{
      width:"94%"
    }}>
      {automate.tryConnectionAutomate.success && (
        <AttachmentNotification
          attachments={automate.tryConnectionAutomate.data}
          type={type}
          automationId={configuration.id}
        />
      )}
      <HeaderFormsComponent
        selectedEmailConnection={
          configuration?.selectedEmailConnection?.email || ""
        }
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={
          type === "Gmail"
            ? authData
            : type === "Outlook"
              ? authOutlook
              : type === "Google Drive"
                ? authDrive
                : type === "WhatsApp"
                  ? userDevices
                  : type === "One Drive"
                    ? authOneDrive
                    : []
        }
        action={() => {
          if (type === "WhatsApp") {
            setShowCategory("qr");
          } else {
            setShowAddConnection(true);
          }
        }}
        icon={iconType}
        handleConfigurationChange={handleConfigurationChange}
        placeholder={
          authData?.length > 0 || authOutlook?.length > 0
            ? t("selectAnAccount")
            : t("notYetAdded")
        }
        type={type}
        CustomDropdownOptionStyles={{
          maxWidth: "250px",
          width: "unset",
        }}
      />
      <div className={styles.automateContainer}>
        <EditableInput
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          formAutomateContainerRef={formAutomateContainerRef}
        />

        <FilterInfoDateKey
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          formAutomateContainerRef={formAutomateContainerRef}
          type={type}
        />

        <SelectInfoToProcess
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          setShowSelectOutputLocation={setShowSelectOutputLocation}
          formAutomateContainerRef={formAutomateContainerRef}
          type={type}
          setShowVariableModal={setShowVariableModal}
          setTypeVariableModal={setTypeVariableModal}
        />

        <FileInputImport
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          setShowSelectOutputLocation={setShowSelectOutputLocation}
          setShowCategory={setShowCategory}
          formAutomateContainerRef={formAutomateContainerRef}
          typeVariableModal={typeVariableModal}
          setTypeVariableModal={setTypeVariableModal}
          showVariableListModal={showVariableListModal}
          setShowVariableListModal={setShowVariableListModal}
          showVariableModal={showVariableModal}
          setShowVariableModal={setShowVariableModal}
          
        />

        <FileInputNotification
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          formAutomateContainerRef={formAutomateContainerRef}
          setShowCategory={setShowCategory}
          setShowGmailModalAddConnection={handleModalAddConnection}
        />
      </div>

      {showSelectOutputLocation && (
        <SelectLocation
          onClose={() => setShowSelectOutputLocation(false)}
          pickLocation={(location) => {
            console.log("location", location);
            handleConfigurationChange("folderLocation", location);
          }}
          emailListColab={(emailListColab) => {
            handleConfigurationChange("emailListColab", emailListColab);
          }}
          configuration={configuration}
        />
      )}
      {showAddConnection &&
        (() => {
          switch (type) {
            case "Gmail":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={Gmail}
                  IconLogin={GmailEnG}
                  textLogin={t("signinWithGoogle")}
                  close={() => setShowAddConnection(false)}
                />
              );
            case "SMTP":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={CircleOutlook}
                  // IconLogin={MicrosoftLogo}
                  // textLogin={t("signinWithMicrosoft")}
                  // IconLogin2={EmailGray}
                  // TextLogin2={t("emailConnectionImapSmtp")}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                />
              );
            case "Outlook":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={CircleOutlook}
                  IconLogin={MicrosoftLogo}
                  textLogin={t("signinWithMicrosoft")}
                  IconLogin2={EmailGray}
                  TextLogin2={t("emailConnectionImapSmtp")}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                />
              );
            case "One Drive":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={OneDrive}
                  IconLogin={MicrosoftLogo}
                  textLogin={t("signinWithMicrosoft")}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                />
              );
            case "Google Drive":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={GoogleDrive}
                  IconLogin={GoogleDrive}
                  textLogin={t("signinWithGoogleDrive")}
                  close={() => setShowAddConnection(false)}
                />
              );
            case "Dropbox":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={DropBox}
                  // IconLogin={DropBox}
                  textLogin={t("signinWithDropbox")}
                  close={() => setShowAddConnection(false)}
                />
              );
            default:
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={IconHeaderModAddConnection}
                  // IconLogin={DropBox}
                  textLogin={t("signinWithDropbox")}
                  close={() => setShowAddConnection(false)}
                />
              );
          }
        })()}

      {showGmailModalAddConnection && (
        <ModalAddConnection
          type={"Gmail"}
          IconHeader={Gmail}
          IconLogin={GmailEnG}
          textLogin={t("signinWithGoogle")}
          close={() => setShowGmailModalAddConnection(false)}
        />
      )}
      {showOutlookModalAddConnection && (
        <ModalAddConnection
          type={"Outlook"}
          IconHeader={CircleOutlook}
          IconLogin={MicrosoftLogo}
          textLogin={t("signinWithMicrosoft")}
          IconLogin2={EmailGray}
          TextLogin2={t("emailConnectionImapSmtp")}
          close={() => setShowOutlookModalAddConnection(false)}
          addType={t("imapSmtp")}
        />
      )}
    </div>
  );
};

export default AutomateCreateIn;
