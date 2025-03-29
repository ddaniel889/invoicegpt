import React, { useEffect, useState } from "react";
import styles from "./FTPFormAutomate.module.css";
import { ReactComponent as FTPIcon } from "../../../../assets/ftp.svg";
import { ReactComponent as IconLock } from "../../panelAutomate/assets/icon_lock.svg";

import { ReactComponent as CampanaBordes } from "../../../../assets/CampanaBordes.svg";
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import HeaderFormsComponent from "../../../HeadersFormsComponent/HeaderFormsComponent";
import TitleFormsComponent from "../../shared/TitleFormsComponent";
import EditableInput from "../FileInput/Input";
import SelectInfoToProcess from "../TelamatelFormAutomate/selectInfoToProcces/SelectInfoToProcess";
import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import CustomNotify from "../TelamatelFormAutomate/CustomNotify/CustomNotify";
import SelectLocation from "../../../SelectLocation/SelectLocation";
import ModalAddConnectionFTP from "./ModalAddConnectionFTP";

import FileInputNotification from "../FileInput/Notification";
import FileInputExport from "../FileInput/Export";
import FileInputImport from "../FileInput/Import";
import NewCategory from "../../../NewCategory/NewCategory";
import SaveProcessDocument from "../../../SaveProcessDocument/SaveProcessDocument";
import { ReactComponent as GreenBell } from "../../../../assets/GreenBell.svg";
import DataToSync from "../DataToSync/DataToSync";
const FTPFormAutomate = ({
  type,
  configuration,
  setConfiguration,
  setShowSelectCurrencyPopup,
  setSelectedCurrency,
  selectedCurrency,
  setShowCategory,
  typeContent,
  formAutomateContainerRef,
}) => {
  const [showAddConnection, setShowAddConnection] = useState(false);
  const [showSelectInputLocation, setShowSelectInputLocation] = useState(false);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [dataAddConnection, setDataAddConnection] = useState(null);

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

  const handleConfigurationChange = (key, value) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const addConnection = (connection) => {
    handleConfigurationChange("fptConnectionData", connection);
    setDataAddConnection(connection);
  };

  useEffect(() => {
    console.log("dataAddConnection", dataAddConnection);
  }, [dataAddConnection]);

  useEffect(() => {
    if (
      configuration?.showContentCustomNotify &&
      JSON.stringify(configuration?.showContentCustomNotify) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentCustomNotify);
    }
  }, [configuration]);

  console.log("esto es type desde Panel automate", type);

  return (
    <div>
      <HeaderFormsComponent
        selectedEmailConnection={configuration?.selectedEmailConnection}
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={(configuration?.emailConnectionData || []).map(
          (connection) => connection.email
        )}
        action={() => setShowAddConnection(true)}
        icon={<FTPIcon />}
      />
      <TitleFormsComponent title="Automatiza tu FTP" />

      <EditableInput
        label={"Nombre de la Automatización"}
        // value={userData?.nombre}
        name="automatization"
        // onSave={handleChange}
        placeholder="Automatización 1"
        options={true}
        readOnly={false}
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
      />

      <SelectInfoToProcess
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        setShowSelectOutputLocation={setShowSelectOutputLocation}
      />

      <DataToSync
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        formAutomateContainerRef={formAutomateContainerRef}
        typeContent={typeContent}
        type={type}
      />

      <SaveProcessDocument
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        setShowCategory={setShowCategory}
      />
      <CustomAutomationsWrapper
        Icon={<CampanaBordes />}
        showContent={showContent.info7}
        minWidth={40}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() =>
            setShowContent((prev) => {
              handleConfigurationChange("showContentCustomNotify", {
                ...prev,
                info7: !prev.info7,
              });
              return { ...prev, info7: !prev.info7 };
            })
          }
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {showContent.info7 && <GreenBell />}
              <div className={styles.infoContainer}>
                <div>Configura tus notificaciones personalizadas</div>
                <span>
                  Recibe alertas en tiempo real para mantenerte informado sobre
                  cada proceso.
                </span>
              </div>
            </div>
            <GrayChevron
              style={{
                transform: showContent.info7 ? "rotate(180deg)" : "",
                transition: "transform 0.3s ease-in-out",
              }}
            />
          </div>
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info7 ? styles.active : styles.disabled}`}
        >
          <CustomNotify
            showContent={showContent.info7}
            handleConfigurationChange={handleConfigurationChange}
            configuration={configuration}
          />
        </div>
      </CustomAutomationsWrapper>

      {showNewCategory && (
        <NewCategory setShowNewCategory={setShowNewCategory} />
      )}
      {showSelectInputLocation && (
        <>
          {" "}
          <SelectLocation
            onClose={() => setShowSelectInputLocation(false)}
            pickLocation={(location) => {
              console.log("location", location);
              handleConfigurationChange("filesSource", location);
            }}
          />
          <FileInputImport
            handleConfigurationChange={handleConfigurationChange}
            configuration={configuration}
            setShowCategory={setShowCategory}
          />
          <FileInputExport
            configuration={configuration}
            handleConfigurationChange={handleConfigurationChange}
          />
          <FileInputNotification
            type="Gmail"
            handleConfigurationChange={handleConfigurationChange}
            configuration={configuration}
          />
        </>
      )}

      {showSelectOutputLocation && (
        <SelectLocation
          onClose={() => setShowSelectOutputLocation(false)}
          pickLocation={(location) => {
            console.log("location", location);
            handleConfigurationChange("folderLocation", location);
          }}
        />
      )}
      {showAddConnection && (
        <ModalAddConnectionFTP
          close={() => setShowAddConnection(false)}
          addConnection={addConnection}
        />
      )}
    </div>
  );
};

export default FTPFormAutomate;
