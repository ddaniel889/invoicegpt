import React, { useState, useEffect } from "react";
import styles from "./gmail.module.css";
import TitleFormsComponent from "../../shared/TitleFormsComponent";
import HeaderFormsComponent from "../../../HeadersFormsComponent/HeaderFormsComponent";
import ModalAddConnectionGmail from "./ModalAddConnectionGmail";
import SelectLocation from "../../../SelectLocation/SelectLocation";
// import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";

import { useDispatch, useSelector } from "react-redux";

import { ReactComponent as GmailIcon } from "../../../../assets/gmailwithoutbg.svg";
import { ReactComponent as OutlookIcon } from "../../../../assets/outlook.svg";
import { ReactComponent as IconLock } from "../../panelAutomate/assets/icon_lock.svg";

import EditableInput from "../FileInput/Input";
import FileInputNotification from "../FileInput/Notification";
// import FileInputGPT from "../FileInput/GPT";
import FileInputExport from "../FileInput/Export";
import FileInputImport from "../FileInput/Import";
import SelectInfoToProcess from "../FileInput/selectInfoToProcces/SelectInfoToProcess";

import { getAuth } from "@src/actions/automate";
import { setSelectedEmailConnection } from "../../../../../../slices/automateSlices";

const Gmail = ({
  type,
  configuration,
  setConfiguration,
  setShowSelectCurrencyPopup,
  setSelectedCurrency,
  selectedCurrency,
  setShowCategory,
  formAutomateContainerRef,
}) => {
  const dispatch = useDispatch();

  const [showSelectLocation, setShowSelectLocation] = useState(false);
  const [showAddConnection, setShowAddConnection] = useState(false);
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
  });

  const { automate } = useSelector((state) => state);
  console.log("automate", automate);

  const handleConfigurationChange = (key, value) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // const addConnection = (connection) => {
  //   const updatedConnections = [
  //     ...(configuration?.emailConnectionData || []),
  //     connection,
  //   ];
  //   handleConfigurationChange("emailConnectionData", updatedConnections);
  //   if (!configuration?.selectedEmailConnection) {
  //     handleConfigurationChange("selectedEmailConnection", connection.email);
  //   }
  // };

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

  const [authData, setAuthData] = useState([]);
  useEffect(() => {
    dispatch(getAuth("gmail"));
  }, []);

  useEffect(() => {
    if (automate.authData) {
      setAuthData(automate.authData);
    }
  }, [automate.authData]);

  return (
    <div>
      <HeaderFormsComponent
        selectedEmailConnection={configuration?.selectedEmailConnection}
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={authData || []}
        // emailConnections={(configuration?.emailConnectionData || []).map(
        //   (connection) => connection.email
        // )}
        action={() => setShowAddConnection(true)}
        icon={type === "Outlook" ? <OutlookIcon /> : <GmailIcon />}
        handleConfigurationChange={handleConfigurationChange}
      />
      <TitleFormsComponent type={type} title="Sube tus facturas de" />
      <div className={styles.gmailoutlookContainer}>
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

        {/* <FileInputGPT
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
        /> */}

        <FileInputImport
          handleConfigurationChange={handleConfigurationChange}
          configuration={configuration}
          setShowSelectOutputLocation={setShowSelectOutputLocation}
          setShowCategory={setShowCategory}
          formAutomateContainerRef={formAutomateContainerRef}
        />

        {/* <FileInputExport
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
        /> */}
        <FileInputNotification
          type="Gmail"
          handleConfigurationChange={handleConfigurationChange}
          configuration={configuration}
          formAutomateContainerRef={formAutomateContainerRef}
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
      {showAddConnection && (
        <ModalAddConnectionGmail
          close={() => setShowAddConnection(false)}
          // addConnection={addConnection}
        />
      )}
    </div>
  );
};

export default Gmail;
