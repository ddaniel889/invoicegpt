import React, { useState, useEffect } from "react";
import styles from "./AutomateCreateIn.module.css";
import TitleFormsComponent from "../../shared/TitleFormsComponent";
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
import GmailModalAddConnection from "../ModalsAddConnection/GmailModalAddConnection";
import OutlookModalAddConnection from "../ModalsAddConnection/OutlookModalAddConnection";
import GoogleDriveModalAddConnection from "../ModalsAddConnection/GoogleDriveModalAddConnection";
import DropBoxModalAddConnection from "../ModalsAddConnection/DropBoxModalAddConnection";
import OutDefaultModalAddConnection from "../ModalsAddConnection/OutDefaultModalAddConnection";

const AutomateCreateIn = ({
  type,
  configuration,
  setConfiguration,
  setShowCategory,
  formAutomateContainerRef,
  iconType,
}) => {
  const dispatch = useDispatch();

  const [showAddConnection, setShowAddConnection] = useState(false);
  const [authData, setAuthData] = useState([]);

  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);

  const { automate } = useSelector((state) => state);
  console.log("automate ==>", automate);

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
    } else {
      setAuthData([]);
    }
  }, [automate.authData, type]);

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleIn(`Modifica tus facturas de ${type}`));
    } else {
      dispatch(setAutomateNameTitleIn(`Añade tus facturas de ${type}`));
    }
  }, [type, configuration.id]);

  return (
    <div>
      <HeaderFormsComponent
        selectedEmailConnection={configuration?.selectedEmailConnection}
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={authData || []}
        action={() => setShowAddConnection(true)}
        icon={iconType}
        handleConfigurationChange={handleConfigurationChange}
        placeholder={
          authData.length > 0
            ? "Selecciona una cuenta"
            : "Todavia no se ha añadido"
        }
      />
      {/* <TitleFormsComponent type={type} title="Sube tus facturas de" /> */}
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
                <GmailModalAddConnection
                  close={() => setShowAddConnection(false)}
                />
              );
            case "Outlook":
              return (
                <OutlookModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={OutlookAddConnection}
                />
              );
            case "Google Drive":
              return (
                <GoogleDriveModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={defaultAddConnection}
                />
              );
            case "Dropbox":
              return (
                <DropBoxModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={defaultAddConnection}
                />
              );
            default:
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={defaultAddConnection}
                  iconType={iconType}
                  type={type}
                />
              );
          }
        })()}
    </div>
  );
};

export default AutomateCreateIn;
