import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";

import styles from "./AutomateCreateIn.module.css";


import { ReactComponent as IconMagic } from "../../../../assets/icon-magic.svg";

// import { ReactComponent as MicrosoftLogo } from "../../../../assets/MicrosoftLogo.svg";
// import { ReactComponent as MicrosoftLogo } from "../../../../assets/MicrosoftLogo.svg";
import MicrosoftIcon from "../../../../assets/icon/microsoftTeamsIcon.png";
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
import HeaderFormsComponent from "../../../../components/HeadersFormsComponent/HeaderFormsComponent";
import ModalAddConnection from "../ModalsAddConnection/ModalAddConnection";
import SelectInfoToProcess from "../FileInput/selectInfoToProcces/SelectInfoToProcess";
import SelectLocation from "../../../../components/SelectLocation/SelectLocation";
import StatsAutomate from "../StatsAutomate/StatsAutomate";

import { promptAutomate } from "@src/actions/automate";

import {
  cleanTryConnectionAutomate,
  setAutomateNameTitleIn,
  setSelectedEmailConnection,
} from "../../../../../../slices/automateSlices";
import { getUserDevices } from "../../../../../../actions/automate";


const AutomateCreateIn = ({
  type,
  configuration,
  setConfiguration,
  setShowCategory,
  formAutomateContainerRef,
  IconHeaderModAddConnection,
  setTypeVariableModal,
  setShowVariableModal,
  selectedAgent,
  toggleChatSettings,
  setToggleChatSettings
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("AutomatesComponent");
  const [showAddConnection, setShowAddConnection] = useState(false);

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


  const { workspaces } = useSelector(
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

  const { authData, tryConnectionAutomate, userDevices: userDevicesFromStore } = useSelector((state) => state.automate);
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
    if (type === "WhatsApp") {
      dispatch(getUserDevices());
    }
  }, [type]);
// console.log('userDevicesFromStore', userDevicesFromStore)
  useEffect(() => {
    if (type === "Gmail") {
    } else if (type === "Outlook") {
      if (authData) {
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
      }
    } else if (type === "Google Drive") {
      if (authData) {
        const constructorEqualAuthData = authData?.map(
          (ele) => {
            return {
              selectedWorkspace: ele?.selectedWorkspace,
              userId: ele.userId,
              email: ele.email,
              type: type,
              id: ele._id,
            };
          }
        );
        setAuthDrive(constructorEqualAuthData);
      }
    } else if (type === "WhatsApp") {
      if (userDevicesFromStore?.devices) {
        const devices = userDevicesFromStore?.devices?.map((ele) => {
          return {
            selectedWorkspace: ele?.selectedWorkspace,
            userId: ele.userId,
            type: ele.type,
            email: ele.name,
            id: ele.id,
          };
        });
        setUserDevices(devices);
      }
    } else if (type === "One Drive") {
      if (authData) {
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
      }
    } else {
      setUserDevices([]);
    }
  }, [authData, userDevicesFromStore, type]);

  useEffect(() => {
    if (configuration.id) {
      dispatch(setAutomateNameTitleIn(`${t("modifyYourInvoices")} ${type}`));
    } else {
      dispatch(setAutomateNameTitleIn(`${t("addYourInvoices")} ${type}`));
    }
  }, [type, configuration.id]);

  const showAddConnectionPopup = () => {
      if (type === "WhatsApp") {
        setShowCategory("qr");
      } else {
        setShowAddConnection(true);
      }
  }
  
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
        action={showAddConnectionPopup}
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
                  IconLogin={OutlookIcon}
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
                  IconLogin={OutlookIcon}
                  textLogin={t("signinWithMicrosoft")}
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
                  IconLogin={OneDriveIcon}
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
                  IconLogin={DropboxIcon}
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
                  IconLogin={IconHeaderModAddConnection}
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
          IconLogin={OutlookIcon}
          textLogin={t("signinWithMicrosoft")}
          close={() => setShowOutlookModalAddConnection(false)}
          addType={t("imapSmtp")}
          selectedAgent={selectedAgent}
        />
      )}
    </div>
  );
};

export default AutomateCreateIn;
