import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react'
import styles from './WorkflowComponent.module.css';
import { ReactComponent as AgencyIcon } from "../../../../assets/agenciaTributariaCircle.svg";
import { ReactComponent as DriveIcon } from "../../../../assets/driveCircle.svg";
import { ReactComponent as DropboxIcon } from "../../../../assets/dropbox-icon.svg";
import { ReactComponent as EmailIcon } from "../../../../assets/email.svg";
import { ReactComponent as EsPublico } from "../../../../assets/gestionaEsPubliconNewLogoCircle.svg";
import { ReactComponent as FTPIcon } from "../../../../assets/WhiteFTPCircle.svg";
import { ReactComponent as GmailIcon } from "../../../../assets/gmailwithoutbg.svg";
import { ReactComponent as GoogleSheetsIcon } from "../../../../assets/excelCircle.svg";
import { ReactComponent as HoldedIcon } from "../../../../assets/WhiteHoldedCircle.svg";
import { ReactComponent as OdooIcon } from "../../../../assets/OdooCircleNew.svg";
import { ReactComponent as OneDriveIcon } from "../../../../assets/oneDriveCircle.svg";
import { ReactComponent as OutlookIcon } from "../../../../assets/outlook.svg";
import { ReactComponent as SharepointIcon } from "../../../../assets/sharePointCircle.svg";
import { ReactComponent as TelematelIcon } from "../../../../assets/telematel.svg";
import { ReactComponent as WhatsAppIcon } from "../../../../assets/whatsappIcon.svg";
import { ReactComponent as WoltersIcon } from "../../../../assets/wolters-icon.svg";
import { ReactComponent as XMLIcon } from "../../../../assets/XMLBig.svg";
import ChatAutomate from '../AutomateCreateIn/ChatAutomate/ChatAutomate';
import ConfigDataKey from '../SectionsAutomate/selectInfoToProcces/ConfigDataKey';
import CustomAgent from '../SectionsAutomate/CustomAgent/CustomAgent'
import CustomNotify from '../SectionsAutomate/CustomNotify/CustomNotify';
import HeaderFormsComponent from '../../../HeadersFormsComponent/HeaderFormsComponent';
import SaveProcessDocument from '../../../SaveProcessDocument/SaveProcessDocument';
import { createAutomation, updateAutomation } from '../../../../../../actions/automate';
import { usePermissions } from '../../../../../../utils/usePermissions';

const WorkflowComponent = ({
  type,
  typeContent,
  isAnimating,
  automationData,
  formAutomateContainerRef,
  configuration,
  setConfiguration,
  setShowCategory,
  handleModalAddConnection,
  typeVariableModal,
  setTypeVariableModal,
  showVariableListModal,
  setShowVariableListModal,
  showVariableModal,
  setShowVariableModal,
  setIsModalAutomate,
  setHideAutomate,
  setRoleAutomate,
  close,
  toggleChatSettings,
  setToggleChatSettings,
  saveConfiguration,
  cardSelected,
  roleAutomate
}) => {
  const { t } = useTranslation();
  const [showContent, setShowContent] = useState({
    info1: false,
  });
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { canCreateWorkflows } = usePermissions();
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [selectedAutomates, setSelectedAutomates] = useState([])
  useEffect(() => {
    console.log('!!1new automationData', automationData)
    if (automationData?._id) {
      setConfiguration(automationData)

    }
  }, [automationData]);

  const iconComponents = {
    "Telematel": <TelematelIcon />,
    "Google Sheets": <GoogleSheetsIcon />,
    "XML": <XMLIcon />,
    "Odoo": <OdooIcon />,
    "Wolters": <WoltersIcon />,
    "Notificaciones Whatsapp": <WhatsAppIcon />,
    "Agencia Tributaria": <AgencyIcon />,
    "FTP": <FTPIcon />,
    "Holded": <HoldedIcon />,
    "esPúblico Gestiona": <EsPublico />,
    "Gmail": <GmailIcon />,
    "Outlook": <OutlookIcon />,
    "SMTP": <EmailIcon />,
    "Google Drive": <DriveIcon />,
    "Dropbox": <DropboxIcon />,
    "WhatsApp": <WhatsAppIcon />,
    "Sharepoint": <SharepointIcon />,
    "One Drive": <OneDriveIcon />,
  };

  const handleConfigurationChange = (field, value, index = null, filterIndex = null) => {
    setConfiguration(prev => {
      const updatedLabels = Array.isArray(prev.labels) ? [...prev.labels] : [];

      console.log('!!prev prevprev', prev)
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

  useEffect(() => {
    if (saveConfiguration) {
      const handleAddAutomation = async () => {
        console.log('!!user user', user.selectedWorkspace)
        let selectedAutomationData;
        selectedAutomationData = {
          ...configuration,
          selectedWorkspace: user?.selectedWorkspace,
          type: type,
          role: 'workflow'
        }

        console.log('!!selectedAutomationData selectedAutomationData', selectedAutomationData)



        if (user && selectedAutomationData?.id) {
          dispatch(
            updateAutomation({
              automationId: selectedAutomationData?._id,
              toUpdate: { ...cardSelected, ...selectedAutomationData },
              // userId: user?.id,
              
            })
          );
        } else if (user) {
          dispatch(
            createAutomation({
              // userId: user?.id,
              email: user?.email,
              automationData: { ...cardSelected, ...selectedAutomationData },
            })
          );
        }
      };
      handleAddAutomation();
    }
  }, [saveConfiguration]);

  return (
    <div>
      <HeaderFormsComponent
        selectedEmailConnection={configuration?.selectedEmailConnection}
        setSelectedEmailConnection={(value) =>
          handleConfigurationChange("selectedEmailConnection", value)
        }
        emailConnections={(
          configuration?.emailConnectionData ||
          []
        ).map((connection) => connection.email)}
        action={() => setShowAddConnection(true)}
        icon={iconComponents[type]}
        type={type}
        handleConfigurationChange={handleConfigurationChange}
        CustomDropdownOptionStyles={{
          maxWidth: "250px",
          width: "unset",
        }}
        toggleChatSettings={toggleChatSettings}
        setToggleChatSettings={setToggleChatSettings}
        roleAutomate={roleAutomate}
      />

      {toggleChatSettings == 'setting' ? (
        <>
          <ConfigDataKey
            configuration={configuration}
            handleConfigurationChange={handleConfigurationChange}
            setShowSelectOutputLocation={setShowSelectOutputLocation}
            typeContent={typeContent}
            type={type}
            formAutomateContainerRef={formAutomateContainerRef}
            close={close}
            setIsModalAutomate={setIsModalAutomate}
            setHideAutomate={setHideAutomate}
            typeVariableModal={typeVariableModal}
            setTypeVariableModal={setTypeVariableModal}
            showVariableListModal={showVariableListModal}
            setShowVariableListModal={setShowVariableListModal}
            showVariableModal={showVariableModal}
            setShowVariableModal={setShowVariableModal}
            setRoleAutomate={setRoleAutomate}
            setSelectedAutomates={setSelectedAutomates}
            selectedAutomates={selectedAutomates}
          />



          <CustomAgent
            configuration={configuration}
            handleConfigurationChange={handleConfigurationChange}
            formAutomateContainerRef={formAutomateContainerRef}
            setShowCategory={setShowCategory}
            setShowGmailModalAddConnection={handleModalAddConnection}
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

          <CustomNotify
            showContent={showContent.info7}
            handleConfigurationChange={handleConfigurationChange}
            configuration={configuration}
            formAutomateContainerRef={formAutomateContainerRef}
            setShowCategory={setShowCategory}
            setShowGmailModalAddConnection={handleModalAddConnection}
          />
        </>
      ) :
        (
          <ChatAutomate type={type} configuration={configuration} />
        )
      }
    </div>
  )
}

export default WorkflowComponent