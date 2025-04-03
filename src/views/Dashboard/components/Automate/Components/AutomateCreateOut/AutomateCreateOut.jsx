import React, { useEffect, useState } from "react";
import styles from "./AutomateCreateOut.module.css";
import { ReactComponent as GreenBell } from "../../../../assets/GreenBell.svg";
import { ReactComponent as CampanaBordes } from "../../../../assets/CampanaBordes.svg";
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import EditableInput from "../FileInput/Input";
import HeaderFormsComponent from "../../../HeadersFormsComponent/HeaderFormsComponent";
import TitleFormsComponent from "../../shared/TitleFormsComponent";
import ConfigDataKey from "../TelamatelFormAutomate/selectInfoToProcces/ConfigDataKey";
import DataToSync from "../DataToSync/DataToSync";
import SaveProcessDocument from "../../../SaveProcessDocument/SaveProcessDocument";
import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import CustomNotify from "../TelamatelFormAutomate/CustomNotify/CustomNotify";
import NewCategory from "../../../NewCategory/NewCategory";
import SelectLocation from "../../../SelectLocation/SelectLocation";
import FileInputImport from "../FileInput/Import";
import FileInputExport from "../FileInput/Export";
import FileInputNotification from "../FileInput/Notification";
import GoogleSheetsModalAddConnection from "../ModalsAddConnection/GoogleSheetsModalAddConnection";
import OutDefaultModalAddConnection from "../ModalsAddConnection/OutDefaultModalAddConnection";
import { setAutomateNameTitleOut } from "../../../../../../slices/automateSlices";
import { useDispatch } from "react-redux";

const AutomateCreateOut = ({
  type,
  configuration,
  setConfiguration,
  typeContent,
  setShowCategory,
  formAutomateContainerRef,
  iconType,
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
  
  const dispatch = useDispatch();

  const handleConfigurationChange = (key, value) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const addConnection = (connection) => {
    handleConfigurationChange("telematelConnectionData", connection);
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

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleOut(`Modifica tu ${type}`));
    } else {
      dispatch(setAutomateNameTitleOut(`Añade tu ${type}`));
    }
  }, [type, configuration.id]);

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
        icon={iconType}
      />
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

      <ConfigDataKey
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        typeContent={typeContent}
        type={type}
        formAutomateContainerRef={formAutomateContainerRef}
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
        setShowCategory={setShowCategory}
        formAutomateContainerRef={formAutomateContainerRef}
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
        <div
          className={`${styles.contentContainer} ${showContent.info7 ? styles.active : styles.disabled}`}
        >
          <CustomNotify
            showContent={showContent.info7}
            handleConfigurationChange={handleConfigurationChange}
            configuration={configuration}
            formAutomateContainerRef={formAutomateContainerRef}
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
            type={type}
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
      {showAddConnection &&
        (() => {
          switch (type) {
            case "esPúblico Gestiona":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "Google Sheets":
              return (
                <GoogleSheetsModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "XML":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "Odoo":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "Wolters":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "Agencia Tributaria":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "whatsApp notifications":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "Holded":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "FTP":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            case "Telematel":
              return (
                <OutDefaultModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                />
              );
            default:
              return null;
          }
        })()}
    </div>
  );
};

export default AutomateCreateOut;
