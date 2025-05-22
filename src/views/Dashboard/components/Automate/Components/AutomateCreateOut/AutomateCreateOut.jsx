import React, { useEffect, useState } from "react";
import styles from "./AutomateCreateOut.module.css";
import { ReactComponent as GreenBell } from "../../../../assets/GreenBell.svg";
import { ReactComponent as CampanaBordes } from "../../../../assets/CampanaBordes.svg";
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import { ReactComponent as GmailEnG } from "../../../../assets/GmailEnG.svg";
import { ReactComponent as Gmail } from "../../../../assets/gmailCircle.svg";
import { ReactComponent as MicrosoftLogo } from "../../../../assets/MicrosoftLogo.svg";
import { ReactComponent as CircleOutlook } from "../../../../assets/outlookCircle.svg";
import { ReactComponent as EmailGray } from "../../../../assets/EmailGray.svg";
import EditableInput from "../FileInput/Input";
import HeaderFormsComponent from "../../../HeadersFormsComponent/HeaderFormsComponent";
import ConfigDataKey from "../TelamatelFormAutomate/selectInfoToProcces/ConfigDataKey";
import DataToSync from "../DataToSync/DataToSync";
import SaveProcessDocument from "../../../SaveProcessDocument/SaveProcessDocument";
import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import CustomNotify from "../TelamatelFormAutomate/CustomNotify/CustomNotify";
import SelectLocation from "../../../SelectLocation/SelectLocation";
import GoogleSheetsModalAddConnection from "../ModalsAddConnection/GoogleSheetsModalAddConnection";
import OutDefaultModalAddConnection from "../ModalsAddConnection/OutDefaultModalAddConnection";
import {
  cleanTryConnectionAutomate,
  setAutomateNameTitleOut,
  setSelectedEmailConnection,
  setShowEndPointVariables,
  setVariableSelectedToEnpoint,
} from "../../../../../../slices/automateSlices";
import { useDispatch, useSelector } from "react-redux";
import ModalAddConnection from "../ModalsAddConnection/ModalAddConnection";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import FTPModalAddConnection from "../ModalsAddConnection/FTPModalAddConnection";
import { useTranslation } from "react-i18next";
import LeyAntifraudeModalAddConnection from "../ModalsAddConnection/LeyAntifraudeModalAddConnection";
import { getAuth } from "../../../../../../actions/automate";
import AttachmentNotificationOut from "../AttachmentNotificationOut/AttachmentNotificationOut";

const AutomateCreateOut = ({
  type,
  configuration,
  setConfiguration,
  typeContent,
  setShowCategory,
  formAutomateContainerRef,
  iconType,
  IconHeaderModAddConnection,
  close,
  setIsModalAutomate,
  typeVariableModal,
  setTypeVariableModal,
  showVariableListModal,
  setShowVariableListModal,
  showVariableModal,
  setShowVariableModal,
}) => {
  const [t] = useTranslation("AutomatesComponent");

  const [showAddConnection, setShowAddConnection] = useState(false);
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [dataAddConnection, setDataAddConnection] = useState(null);
  const [authDataTelametel, setAuthDataTelametel] = useState([]);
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

  const [allVariablesFromEnPoint, setAllVariablesFromEnPoint] = useState([]);
  const [showGmailModalAddConnection, setShowGmailModalAddConnection] =
    useState(false);
  const [showOutlookModalAddConnection, setShowOutlookModalAddConnection] =
    useState(false);
  const {
    showEndPointVariables,
    allVariablesFromEnPointUse,
    authTelematel,
    testConnectionFilesOut,
  } = useSelector((state) => state.automate);
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(cleanTryConnectionAutomate());
    };
  }, [type]);

  useEffect(() => {
    if (type === "Telematel") {
      console.log("authTelematel", authTelematel);
      // const constructorEqualAuthDataOneDrive = automate.authOneDrive?.data?.map(
      //   (ele) => {
      //     return {
      //       email: ele.account?.mail,
      //       userId: ele.userId,
      //       type: type,
      //       id: ele._id,
      //     };
      //   }
      // );
      if (authTelematel?.success) {
        console.log("authTelematel?.data", authTelematel?.data);
        const constructorEqualAuthDataTelametel = authTelematel?.data?.map(
          (ele) => {
            return {
              email: ele.host,
              userId: ele.userId,
              type: type,
              id: ele._id,
            };
          }
        );
        setAuthDataTelametel(constructorEqualAuthDataTelametel);
      }
    }
  }, [authTelematel]);

  const handleConfigurationChange = (key, value) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const addConnection = (connection) => {
    handleConfigurationChange(`connectionData${type}`, connection);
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
    } else if (
      configuration?.showContentCustomNotify === null ||
      configuration?.showContentCustomNotify === "" ||
      configuration?.showContentCustomNotify === undefined
    ) {
      setShowContent({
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
    }
  }, [configuration]);

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleOut(`${t("modifyYour")} ${type}`));
    } else {
      dispatch(setAutomateNameTitleOut(`${t("addYour")} ${type}`));
    }
  }, [type, configuration.id]);

  useEffect(() => {
    setAllVariablesFromEnPoint(allVariablesFromEnPointUse);
  }, [allVariablesFromEnPointUse]);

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

  console.log("IconHeaderModAddConnection ==>", type);

  const handleModalAddConnection = (modalType) => {
    if (modalType === "Gmail") {
      setShowGmailModalAddConnection(true);
    } else if (modalType === "Outlook") {
      setShowOutlookModalAddConnection(true);
    }
  };

  return (
    <div>
      {testConnectionFilesOut.success && (
        <AttachmentNotificationOut
          attachments={testConnectionFilesOut.data}
          type={type}
          automationId={configuration.id}
        />
      )}
      <HeaderFormsComponent
        selectedEmailConnection={configuration?.selectedEmailConnection}
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={(
          configuration?.emailConnectionData ||
          authDataTelametel ||
          []
        ).map((connection) => connection.email)}
        action={() => setShowAddConnection(true)}
        icon={iconType}
        type={type}
        handleConfigurationChange={handleConfigurationChange}
        CustomDropdownOptionStyles={{
          maxWidth: "250px", 
          width: "unset",
        }}
      />
      <EditableInput
        label={t("automationName")}
        // value={userData?.nombre}
        name="automatization"
        // onSave={handleChange}
        placeholder={`${t("automation")} 1`}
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
        close={close}
        setIsModalAutomate={setIsModalAutomate}
        typeVariableModal={typeVariableModal}
        setTypeVariableModal={setTypeVariableModal}
        showVariableListModal={showVariableListModal}
        setShowVariableListModal={setShowVariableListModal}
        showVariableModal={showVariableModal}
        setShowVariableModal={setShowVariableModal}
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
        typeVariableModal={typeVariableModal}
        setTypeVariableModal={setTypeVariableModal}
        showVariableListModal={showVariableListModal}
        setShowVariableListModal={setShowVariableListModal}
        showVariableModal={showVariableModal}
        setShowVariableModal={setShowVariableModal}
      />
      {/* wrapper de notificaciones */}
      {/* <CustomAutomationsWrapper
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
              <div>{t("setupCustomNotifications")}</div>
              <span>{t("receiveAlertsRealtime")}</span>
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
            setShowCategory={setShowCategory}
            setShowGmailModalAddConnection={handleModalAddConnection}
          />
        </div>
      </CustomAutomationsWrapper> */}
      <CustomNotify
        showContent={showContent.info7}
        handleConfigurationChange={handleConfigurationChange}
        configuration={configuration}
        formAutomateContainerRef={formAutomateContainerRef}
        setShowCategory={setShowCategory}
        setShowGmailModalAddConnection={handleModalAddConnection}
      />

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
                <ModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  IconLogin={GmailEnG}
                  textLogin={t("signinWithGoogle")}
                  iconType={iconType}
                  IconHeader={IconHeaderModAddConnection}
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
                <LeyAntifraudeModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  iconType={iconType}
                  IconHeader={IconHeaderModAddConnection}
                />
              );
            case "Notificaciones Whatsapp":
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
                <FTPModalAddConnection
                  close={() => setShowAddConnection(false)}
                  addConnection={addConnection}
                  type={type}
                  IconType={iconType}
                />
              );
            case "Telematel":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={IconHeaderModAddConnection}
                  close={() => setShowAddConnection(false)}
                />
              );
            default:
              return null;
          }
        })()}

      {/* Endpoint */}
      {showEndPointVariables && (
        <AddConnectionModal
          close={() => dispatch(setShowEndPointVariables(false))}
          type="Endpoint"
          // icon={<WhatsAppIcon />}
          // IconHeader={<WhatsAppIcon height={"30px"} width={"30px"} />}
          custonHeight="auto"
          customCss={"customCss"}
          showTitle={false}
          customCssChildernContent={{ padding: "20px 12px" }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "25px" }}
          >
            {allVariablesFromEnPoint.length === 0 ? (
              <div className={styles.variableContainer}>
                {t("noVariablesAvailable")}
              </div>
            ) : (
              allVariablesFromEnPoint.map((variable) => (
                <div
                  key={variable.id}
                  className={styles.variableContainer}
                  onClick={() => {
                    dispatch(setVariableSelectedToEnpoint(variable.title));
                    dispatch(setShowEndPointVariables(false));
                    // setAllVariablesFromEnPoint((prev) => {
                    //   return prev.map((v) => {
                    //     if (v.title === variable.title) {
                    //       return { ...v, selected: !v.selected };
                    //     }
                    //     return v;
                    //   });
                    // });
                  }}
                >
                  <div>{variable.title}</div>
                  <input
                    type="checkbox"
                    checked={variable.selected}
                    onChange={() => { }}
                  />
                </div>
              ))
            )}
          </div>
        </AddConnectionModal>
      )}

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

export default AutomateCreateOut;
