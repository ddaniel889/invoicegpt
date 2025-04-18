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

import AttachmentNotification from "../AttachmentNotification/AttachmentNotification";
import { useTranslation } from "react-i18next";

const AutomateCreateIn = ({
  type,
  configuration,
  setConfiguration,
  setShowCategory,
  formAutomateContainerRef,
  iconType,
  IconHeaderModAddConnection,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('AutomatesComponent')
  const [showAddConnection, setShowAddConnection] = useState(false);
  const [authData, setAuthData] = useState([]);
  const [authOutlook, setAuthOutlook] = useState([]);

  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);

  const { automate } = useSelector((state) => state);

  const handleConfigurationChange = (key, value) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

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
    dispatch(getAuth("gmail"));
  }, []);

  useEffect(() => {
    if (type === "Gmail") {
      if (automate.authData) {
        setAuthData(automate.authData);
      }
    } else if (type === "Outlook") {
      if (automate.authOutlook.success) {
        const constructorEqualAuthData = {
          email: automate.authOutlook.data.account.username,
          userId: automate.authOutlook.data.userId,
          type: type,
        };
        setAuthOutlook([constructorEqualAuthData]);
      }
    } else {
      setAuthData([]);
      setAuthOutlook([]);
    }
  }, [automate.authData, automate.authOutlook.success, type]);

  console.log("automate.authData", automate.authData);

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleIn(`${t('modifyYourInvoices')} ${type}`));
    } else {
      dispatch(setAutomateNameTitleIn(`${t('addYourInvoices')} ${type}`));
    }
  }, [type, configuration.id]);

  return (
    <div>
      {automate.tryConnectionAutomate.success && (
        <AttachmentNotification
          attachments={automate.tryConnectionAutomate.data}
          type={type}
        />
      )}
      <HeaderFormsComponent
        selectedEmailConnection={configuration?.selectedEmailConnection.email || ""}
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={
          type === "Gmail" ? authData : type === "Outlook" ? authOutlook : []
        }
        action={() => setShowAddConnection(true)}
        icon={iconType}
        handleConfigurationChange={handleConfigurationChange}
        placeholder={
          authData.length > 0 || authOutlook.length > 0
            ? "Selecciona una cuenta"
            : "Todavia no se ha añadido"
        }
      />
      <div className={styles.automateContainer}>
        <EditableInput
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          formAutomateContainerRef={formAutomateContainerRef}
        />

        <SelectInfoToProcess
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          setShowSelectOutputLocation={setShowSelectOutputLocation}
          formAutomateContainerRef={formAutomateContainerRef}
          type={type}
        />

        <FileInputImport
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          setShowSelectOutputLocation={setShowSelectOutputLocation}
          setShowCategory={setShowCategory}
          formAutomateContainerRef={formAutomateContainerRef}
        />

        <FileInputNotification
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
          formAutomateContainerRef={formAutomateContainerRef}
          setShowCategory={setShowCategory}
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
                  textLogin={t('signinWithGoogle')}
                  close={() => setShowAddConnection(false)}
                />
              );
            case "Outlook":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={CircleOutlook}
                  IconLogin={MicrosoftLogo}
                  textLogin={t('signinWithMicrosoft')}
                  IconLogin2={EmailGray}
                  TextLogin2={t('emailConnectionImapSmtp')}
                  close={() => setShowAddConnection(false)}
                  addType={t('imapSmtp')}
                />
              );
            case "Google Drive":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={GoogleDrive}
                  IconLogin={GoogleDrive}
                  textLogin={t('signinWithGoogleDrive')}
                  close={() => setShowAddConnection(false)}
                />
              );
            case "Dropbox":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={DropBox}
                  // IconLogin={DropBox}
                  textLogin={t('signinWithDropbox')}
                  close={() => setShowAddConnection(false)}
                />
              );
            default:
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={IconHeaderModAddConnection}
                  // IconLogin={DropBox}
                  textLogin={t('signinWithDropbox')}
                  close={() => setShowAddConnection(false)}
                />
              );
          }
        })()}
    </div>
  );
};

export default AutomateCreateIn;
