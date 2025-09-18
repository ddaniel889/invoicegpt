import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";

import styles from "./AutomateCreateIn.module.css";

// import { ReactComponent as CircleOutlook } from "../../../../assets/outlookCircle.svg";
// import { ReactComponent as DropBox } from "../../../../assets/dropboxCircle.svg";
// import { ReactComponent as EmailGray } from "../../../../assets/EmailGray.svg";
// import { ReactComponent as Gmail } from "../../../../assets/gmailCircle.svg";
// import { ReactComponent as GmailEnG } from "../../../../assets/GmailEnG.svg";
// import { ReactComponent as GoogleDrive } from "../../../../assets/driveCircle.svg";
// import { ReactComponent as IconMagic } from "../../../../assets/icon-magic.svg";
// import { ReactComponent as MicrosoftLogo } from "../../../../assets/MicrosoftLogo.svg";
// import { ReactComponent as OneDrive } from "../../../../assets/oneDriveCircle.svg";

// import CircleOutlook from "../../../../assets/icon/outlook.png";
// import DropBox from "../../../../assets/icon/droopbox.png";
// import EmailGray from "../../../../assets/icon/emailRecurrente.png";
// import Gmail from "../../../../assets/icon/gmail.png";
// import GmailEnG from "../../../../assets/icon/gmail.png";
// import GoogleDrive from "../../../../assets/icon/drive.png";
// import OneDrive from "../../../../assets/icon/oneDriveCircle.png";

import { ReactComponent as MicrosoftLogo } from "../../../../assets/MicrosoftLogo.svg";
import { ReactComponent as IconMagic } from "../../../../assets/icon-magic.svg";

// import { ReactComponent as GmailIcon } from "../../../../assets/gmailwithoutbg.svg";
// import { ReactComponent as OutlookIcon } from "../../../../assets/outlook.svg";
// import { ReactComponent as EmailIcon } from "../../../../assets/email.svg";
// import { ReactComponent as DriveIcon } from "../../../../assets/driveCircle.svg";
// import { ReactComponent as DropboxIcon } from "../../../../assets/dropbox-icon.svg";
// import { ReactComponent as WhatsAppIcon } from "../../../../assets/whatsappIcon.svg";
// import { ReactComponent as SharepointIcon } from "../../../../assets/sharePointCircle.svg";
// import { ReactComponent as OneDriveIcon } from "../../../../assets/oneDriveCircle.svg";
// import { ReactComponent as FacturagptIcon } from "../../../../assets/logo-facturagpt.svg";
import GmailIcon from "../../../../assets/icon/gmail.png";
import OutlookIcon from "../../../../assets/icon/outlook.png";
import EmailIcon from "../../../../assets/icon/emailRecurrente.png";
import DriveIcon from "../../../../assets/icon/drive.png";
import DropboxIcon from "../../../../assets/icon/droopbox.png";
import WhatsAppIcon from "../../../../assets/icon/whatsappIcon.png";
import SharepointIcon from "../../../../assets/icon/sharePointCircle.png";
import OneDriveIcon from "../../../../assets/icon/oneDriveCircle.png";
import FacturagptIcon from "../../../../assets/icon/facturagpt.png";

import AttachmentNotification from "../AttachmentNotification/AttachmentNotification";
import ChatAutomate from "./ChatAutomate/ChatAutomate";
import FilterInfoDateKey from "../FilterInfoDateKey/FilterInfoDateKey";
import HeaderFormsComponent from "../../../HeadersFormsComponent/HeaderFormsComponent";
import ModalAddConnection from "../ModalsAddConnection/ModalAddConnection";
import SelectInfoToProcess from "../FileInput/selectInfoToProcces/SelectInfoToProcess";
import SelectLocation from "../../../SelectLocation/SelectLocation";
import StatsAutomate from "../StatsAutomate/StatsAutomate";

import { promptAutomate } from "@src/actions/automate";

import {
  cleanTryConnectionAutomate,
  setAutomateNameTitleIn,
  setSelectedEmailConnection,
} from "../../../../../../slices/automateSlices";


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
  selectedAgent,
  toggleChatSettings,
  setToggleChatSettings
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("AutomatesComponent");
  const [showAddConnection, setShowAddConnection] = useState(false);
  // const [authData, setAuthData] = useState([]);
  const [authOutlook, setAuthOutlook] = useState([]);
  const [authDrive, setAuthDrive] = useState([]);
  const [userDevices, setUserDevices] = useState([]);
  const [authOneDrive, setAuthOneDrive] = useState([]);
  const iconComponents = {
    "Gmail": GmailIcon,
    "Outlook": OutlookIcon,
    "SMTP": EmailIcon,
    "Google Drive": DriveIcon,
    "Dropbox": DropboxIcon,
    "WhatsApp": WhatsAppIcon,
    "Sharepoint": SharepointIcon,
    "One Drive": OneDriveIcon,
    "facturagpt": FacturagptIcon,
  };

  const [showContent, setShowContent] = useState({
    info1: false,
  });
  const { workspaces, selectedWorkspaceId } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
      selectedWorkspaceId: state.workspace.selectedWorkspaceId,
    }),
    shallowEqual
  );

  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);

  const [showOutlookModalAddConnection, setShowOutlookModalAddConnection] =
    useState(false);

  // const { automate } = useSelector((state) => state);
  const { authData, tryConnectionAutomate } = useSelector((state) => state.automate);

  const [showGmailModalAddConnection, setShowGmailModalAddConnection] =
    useState(false);

  const [isOpenAutomate, setIsOpenAutomate] = useState(false);



  const handleConfigurationChange = (field, value, index = null, filterIndex = null) => {
    setConfiguration(prev => {
      const updatedLabels = Array.isArray(prev.labels) ? [...prev.labels] : [];

      if (index !== null && updatedLabels[index]) {
        const label = { ...updatedLabels[index] };

        if (filterIndex !== null && Array.isArray(label.filters)) {
          const updatedFilters = [...label.filters];
          const filter = { ...updatedFilters[filterIndex] };

          if (field === "variables") {
            const currentArray = Array.isArray(filter.variables) ? [...filter.variables] : [];
            const exists = currentArray.some(v => v._id === value._id);

            filter.variables = exists
              ? currentArray.filter(v => v._id !== value._id)
              : [...currentArray, value];
          } else {
            filter[field] = value;
          }

          updatedFilters[filterIndex] = filter;
          label.filters = updatedFilters;
        }
        else if (["plainTextLabels", "labels", "variables"].includes(field)) {
          label[field] = value;
        }

        updatedLabels[index] = label;

        return {
          ...prev,
          labels: updatedLabels
        };
      }

      return {
        ...prev,
        [field]: value
      };
    });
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





  const handleModalAddConnection = (modalType) => {
    if (modalType === "Gmail") {
      setShowGmailModalAddConnection(true);
    } else if (modalType === "Outlook") {
      setShowOutlookModalAddConnection(true);
    }
  };


  const handlePromptAutomateAI = async () => {
    const response = await dispatch(promptAutomate({
      prompt: configuration.inputValue,
    }))


    if (response.payload && response.payload.success) {

      setConfiguration({
        ...configuration,
        ...response.payload.data,
        showContentFilterInfoDateKey: {
          info9: true,
        },
        showContentSelectInfoToProcess: {
          info9: true,
        },
        showContentImport: {
          info1: true,
        },
        showContentCustomNotify: {
          info4: true
        },
        actionExtractionFrequency: true,
      })

    }
  }



  useEffect(() => {
    if (configuration.selectedEmailConnection) {

      console.log('configuration.selectedEmailConnection', configuration.selectedEmailConnection)
      dispatch(
        setSelectedEmailConnection(configuration.selectedEmailConnection || "")
      );
    }
    return () => {
      dispatch(setSelectedEmailConnection(""));
    };
  }, [configuration.selectedEmailConnection]);

  useEffect(() => {

    return () => {
      dispatch(cleanTryConnectionAutomate());
    };
  }, []);

  useEffect(() => {
    console.log('automate ININININ', type)
    if (type === "Gmail") {
      // if (authData) {
      //   // setAuthData(authData);
      // }
    } else if (type === "Outlook") {
      console.log('automate.authOutlook?.success', authData)
      const constructorEqualAuthData = authData?.map(
        (ele) => {
          return {
            selectedWorkspace: ele?.selectedWorkspace,
            userId: ele.userId,
            email: ele.account?.mail,
            type: type,
            id: ele._id,
          };
        }
      );
      setAuthOutlook(constructorEqualAuthData);
    } else if (type === "Google Drive") {
      const constructorEqualAuthData = authData?.map(
        (ele) => {
          return {
            selectedWorkspace: ele?.selectedWorkspace,
            userId: ele.userId,
            email: ele.email,
            type: type,
            id: ele._id,
          };
        })
      setAuthDrive(constructorEqualAuthData);
    } else if (type === "WhatsApp") {
      // if (automate.userDevices?.success) {
      // if (userDevices?.success) {
      const devices = userDevices?.devices?.map((ele) => {
        return {
          selectedWorkspace: ele?.selectedWorkspace,
          userId: ele.userId,
          type: ele.type,
          email: ele.deviceId,
          id: ele.id,
        };
      });
      setUserDevices(devices);
      // }
    } else if (type === "One Drive") {
      // if (authOneDrive?.success) {

      const constructorEqualAuthDataOneDrive = authData?.map(
        (ele) => {
          return {
            selectedWorkspace: ele?.selectedWorkspace,
            userId: ele.userId,
            type: type,
            email: ele.account?.mail,
            id: ele._id,
          };
        }
      );
      setAuthOneDrive(constructorEqualAuthDataOneDrive);
      // }
    } else {
      // setAuthData([]);
      // setAuthOutlook([]);
      setUserDevices([]);
    }
  }, [
    // automate.authData,
    // automate.authOutlook?.success,
    // automate.authDrive?.data,
    // automate.userDevices,
    // type,
    authData
  ]);

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleIn(`${t("modifyYourInvoices")} ${type}`));
    } else {
      dispatch(setAutomateNameTitleIn(`${t("addYourInvoices")} ${type}`));
    }
  }, [type, configuration.id]);


  return (
    <div style={{
      height: toggleChatSettings == 'chat' && '90%',
    }}>
      {tryConnectionAutomate.success && (
        <AttachmentNotification
          attachments={tryConnectionAutomate.data}
          type={type}
          automationId={configuration.id}
        />
      )}
      <HeaderFormsComponent
        selectedEmailConnection={
          configuration?.selectedEmailConnection?.email || ""
        }
        setToggleChatSettings={setToggleChatSettings}
        toggleChatSettings={toggleChatSettings}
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
                    : type === "facturagpt"
                      ? workspaces.map(workspace => ({
                        selectedWorkspace: workspace.selectedWorkspace,
                        userId: workspace.createdBy,
                        email: workspace.title,
                        type: 'facturagpt',
                        id: workspace._id,
                      }))
                      : []
        }
        action={() => {
          if (type === "WhatsApp") {
            setShowCategory("qr");
          } else {
            setShowAddConnection(true);
          }
        }}
        icon={iconComponents[type]}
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
        setIsOpenAutomate={setIsOpenAutomate}
        isOpenAutomate={isOpenAutomate}
      />
      {toggleChatSettings == 'setting' ? (
        <div className={styles.automateContainer}>

          <StatsAutomate />

          <div className={styles.inputContainer}>

            {configuration?.inputValue?.split(' ').length > 3 && (
              <button
                className={styles.iconMagic}
                onClick={handlePromptAutomateAI}>
                <IconMagic />
              </button>
            )}
          </div>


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

        </div>
      ) : (
        <ChatAutomate type={type} configuration={configuration} />
      )}

      {showSelectOutputLocation && (
        <SelectLocation
          onClose={() => setShowSelectOutputLocation(false)}
          pickLocation={(location) => {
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
                  IconHeader={GmailIcon}
                  IconLogin={GmailIcon}
                  textLogin={t("signinWithGoogle")}
                  close={() => setShowAddConnection(false)}
                  selectedAgent={selectedAgent}
                />
              );
            case "SMTP":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={OutlookIcon}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                  selectedAgent={selectedAgent}
                />
              );
            case "Outlook":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={OutlookIcon}
                  IconLogin={MicrosoftLogo}
                  textLogin={t("signinWithMicrosoft")}
                  IconLogin2={EmailIcon}
                  TextLogin2={t("emailConnectionImapSmtp")}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                  selectedAgent={selectedAgent}
                />
              );
            case "One Drive":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={OneDriveIcon}
                  IconLogin={MicrosoftLogo}
                  textLogin={t("signinWithMicrosoft")}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                  selectedAgent={selectedAgent}
                />
              );
            case "Google Drive":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={DriveIcon}
                  IconLogin={DriveIcon}
                  textLogin={t("signinWithGoogleDrive")}
                  close={() => setShowAddConnection(false)}
                  selectedAgent={selectedAgent}
                />
              );
            case "Dropbox":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={DropboxIcon}
                  textLogin={t("signinWithDropbox")}
                  close={() => setShowAddConnection(false)}
                  selectedAgent={selectedAgent}
                />
              );
            default:
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={IconHeaderModAddConnection}
                  textLogin={t("signinWithDropbox")}
                  close={() => setShowAddConnection(false)}
                  selectedAgent={selectedAgent}
                />
              );
          }
        })()}

      {showGmailModalAddConnection && (
        <ModalAddConnection
          type={"Gmail"}
          IconHeader={GmailIcon}
          IconLogin={GmailIcon}
          textLogin={t("signinWithGoogle")}
          close={() => setShowGmailModalAddConnection(false)}
          selectedAgent={selectedAgent}
        />
      )}
      {showOutlookModalAddConnection && (
        <ModalAddConnection
          type={"Outlook"}
          IconHeader={OutlookIcon}
          IconLogin={MicrosoftLogo}
          textLogin={t("signinWithMicrosoft")}
          IconLogin2={EmailIcon}
          TextLogin2={t("emailConnectionImapSmtp")}
          close={() => setShowOutlookModalAddConnection(false)}
          addType={t("imapSmtp")}
          selectedAgent={selectedAgent}
        />
      )}
    </div>
  );
};

export default AutomateCreateIn;
