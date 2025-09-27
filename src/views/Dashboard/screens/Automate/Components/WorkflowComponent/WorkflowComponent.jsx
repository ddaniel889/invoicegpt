import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useRef, useState } from 'react'
import styles from './WorkflowComponent.module.css';
import style from "../AutomatesComponentIn/AutomatesComponentIn.module.css";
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
import GmailIconModal from "../../../../assets/icon/gmail.png";
import OutlookIconModal from "../../../../assets/icon/outlook.png";
import ChatAutomate from '../AutomateCreateIn/ChatAutomate/ChatAutomate';
import ConfigDataKey from '../SectionsAutomate/selectInfoToProcces/ConfigDataKey';
import CustomAgent from '../SectionsAutomate/CustomAgent/CustomAgent'
import CustomNotify from '../SectionsAutomate/CustomNotify/CustomNotify';
import HeaderFormsComponent from '../../../../components/HeadersFormsComponent/HeaderFormsComponent';
import ModalAddConnection from '../ModalsAddConnection/ModalAddConnection';
import AddConnectionModal from '../AddConenctionModal/AddConnectionModal';
import SaveProcessDocument from './SaveProcessDocument/SaveProcessDocument';
import { createAutomation, updateAutomation, getWhatssapQr } from '../../../../../../actions/automate';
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
  const {
    selectedAgent, searchTerm: searchTermState
  } = useSelector((state) => state.chat);
  const {whatsappQr, loading:loadingWhatsappQr, error: whatsappError} = useSelector((state) => state.automate);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { canCreateWorkflows } = usePermissions();
  const formRef = useRef(null);

  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [selectedAutomates, setSelectedAutomates] = useState([])
  useEffect(() => {
    if (automationData?._id) {
      setConfiguration(automationData)

    }
  }, [automationData]);

  // useEffect para manejar el QR de WhatsApp
  useEffect(() => {
    if(whatsappQr !== 'Error server'){
      setQr(whatsappQr);
      return () => {
        setQr("");
      }
    }else{
      setFormError("Error al generar el código QR. Inténtalo de nuevo.");
      setShowFormtoGetQr(true); // Volver al formulario en caso de error
    }
  }, [whatsappQr]);

  // Manejar errores del estado global
  useEffect(() => {
    if (whatsappError) {
      setFormError(whatsappError.message || "Error al generar el código QR. Inténtalo de nuevo.");
      setShowFormtoGetQr(true); // Volver al formulario en caso de error
    }
  }, [whatsappError]);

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
        let selectedAutomationData;
        selectedAutomationData = {
          ...configuration,
          selectedWorkspace: user?.selectedWorkspace,
          type: type,
          role: 'workflow'
        }

        if (user && selectedAutomationData?.id) {
          dispatch(
            updateAutomation({
              automationId: selectedAutomationData?._id,
              toUpdate: { ...cardSelected, ...selectedAutomationData },
              
            })
          );
        } else if (user) {
          dispatch(
            createAutomation({
              email: user?.email,
              automationData: { ...cardSelected, ...selectedAutomationData },
            })
          );
        }
      };
      handleAddAutomation();
    }
  }, [saveConfiguration]);
  // Estados para los modales de conexión
  const [showAddConnection, setShowAddConnection] = useState(false);
  const [showGmailModalAddConnection, setShowGmailModalAddConnection] = useState(false);
  const [showOutlookModalAddConnection, setShowOutlookModalAddConnection] = useState(false);
  
  // Estados para WhatsApp
  const [showQrWhatsApp, setShowQrWhatsApp] = useState(false);
  const [showFormtoGetQr, setShowFormtoGetQr] = useState(true);
  const [deviceName, setDeviceName] = useState("");
  const [qr, setQr] = useState("");
  const [formError, setFormError] = useState("");

  const handleModalAddConnection = (modalType) => {
    if (modalType === "Gmail") {
      setShowGmailModalAddConnection(true);
    } else if (modalType === "Outlook") {
      setShowOutlookModalAddConnection(true);
    } else {
      // Para otros tipos, mostrar el modal genérico
      setShowAddConnection(true);
    }
  };

  const showAddConnectionPopup = (type) => {
    if (type === "WhatsApp") {
      setShowQrWhatsApp(true);
    } else {
      handleModalAddConnection(type);
    }
  }

  // Funciones para WhatsApp
  const generateQR = async (e) => {
    e.preventDefault();
    setFormError(""); // Limpiar errores previos
    
    if (!deviceName || deviceName.trim().length < 3) {
      setFormError("El nombre del dispositivo debe tener al menos 3 caracteres");
      return;
    }
    
    try {
      dispatch(getWhatssapQr({ deviceName }));
      setDeviceName("");
      setShowFormtoGetQr(false);
    } catch (error) {
      setFormError("Error al generar el código QR. Inténtalo de nuevo.");
      console.error("Error generating QR:", error);
    }
  };

  const handlePopUps = (fromWhat) => {
    if (fromWhat === "qr") {
      setShowQrWhatsApp((prev) => {
        if (!showFormtoGetQr) {
          setShowFormtoGetQr(true);
        }
        return !prev;
      });
    }
  };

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
        action={showAddConnectionPopup}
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
            showAddConnectionPopup={showAddConnectionPopup}
          />
        </>
      ) :
        (
          <ChatAutomate type={type} configuration={configuration} />
        )
      }

      {/* Modales de conexión */}
      {showAddConnection && (
        (() => {
          switch (type) {
            case "Gmail":
              return (
                <ModalAddConnection
                  type={icon}
                  IconHeader={GmailIconModal}
                  IconLogin={GmailIconModal}
                  textLogin={t("signinWithGoogle")}
                  close={() => setShowAddConnection(false)}
                  selectedAgent={selectedAgent}
                />
              );
            case "SMTP":
              return (
                <ModalAddConnection
                  type={type}
                  IconHeader={OutlookIconModal}
                  IconLogin={OutlookIconModal}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                  selectedAgent={selectedAgent}
                />
              );
            case "Outlook":
              return (
                <ModalAddConnection
                  type={icon}
                  IconHeader={OutlookIconModal}
                  IconLogin={OutlookIconModal}
                  textLogin={t("signinWithMicrosoft")}
                  close={() => setShowAddConnection(false)}
                  addType={t("imapSmtp")}
                  selectedAgent={selectedAgent}
                />
              );
            case "One Drive":
              return (
                <ModalAddConnection
                  type={icon}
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
                  type={icon}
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
                  IconHeader={GmailIconModal}
                  IconLogin={GmailIconModal}
                  textLogin={t("signinWithGoogle")}
                  close={() => setShowAddConnection(false)}
                  selectedAgent={selectedAgent}
                />
              );
          }
        })()
      )}

      {showGmailModalAddConnection && (
        <ModalAddConnection
          type={"Gmail"}
          IconHeader={GmailIconModal}
          IconLogin={GmailIconModal}
          textLogin={t("signinWithGoogle")}
          close={() => setShowGmailModalAddConnection(false)}
          selectedAgent={selectedAgent}
        />
      )}
      {showOutlookModalAddConnection && (
        <ModalAddConnection
          type={"Outlook"}
          IconHeader={OutlookIconModal}
          IconLogin={OutlookIconModal}
          textLogin={t("signinWithMicrosoft")}
          close={() => setShowOutlookModalAddConnection(false)}
          addType={t("imapSmtp")}
          selectedAgent={selectedAgent}
        />
      )}

      {/* Modal de WhatsApp */}
      {showQrWhatsApp && (
        <AddConnectionModal
          close={() => {
            handlePopUps("qr");
            setFormError(""); // Limpiar errores al cerrar
          }}
          type="WhatsApp"
          icon={<WhatsAppIcon />}
          IconHeader={<WhatsAppIcon height={"30px"} width={"30px"} />}
          custonHeight="auto"
          customCss={"customCss"}
          selectedAgent={selectedAgent}
        >
         {qr ? (
            <div className={style.qrContainer}>
              <img src={qr} alt="whatsapp" />
            </div>
          ) : showFormtoGetQr ? (
            <form
              onSubmit={(e) => {
                e.stopPropagation();
                e.preventDefault();
                generateQR(e);
              }}
              className={style.formContent}
              ref={formRef}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === "Escape") {
                  setShowFormtoGetQr(false);
                  setShowQrWhatsApp(false);
                  setFormError("");
                }
              }}
              tabIndex="0"
            >
              <div className={style.contentInput}>
                <label htmlFor="deviceName">{t("deviceName")}</label>
                <div className={style.inputContainer}>
                  <input
                    type="text"
                    id="deviceName"
                    value={deviceName}
                    onChange={(e) => {
                      setDeviceName(e.target.value);
                      setFormError(""); // Limpiar error al escribir
                    }}
                    placeholder={t("MyPhoneWorkPhone")}
                    required
                    className={style.inputNameDevice}
                  />
                </div>
                {/* Mostrar error del formulario */}
                {formError && (
                  <div className={style.errorMessage}>
                    {formError}
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={deviceName.length < 3 || loadingWhatsappQr}
                className={style.buttonNameDevice}
              >
                {loadingWhatsappQr ? "Generando QR..." : t("generateQrCode")}
              </button>
            </form>
          ) : (
            <div className={style.qrContainer}>
              {loadingWhatsappQr ? (
                <div className={style.loadingContainer}>
                  <span className={style.loader}></span>
                  <p>Generando código QR...</p>
                </div>
              ) : (
                <div className={style.errorContainer}>
                  <p>Error al generar el código QR</p>
                  <button 
                    onClick={() => setShowFormtoGetQr(true)}
                    className={style.retryButton}
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}
            </div>
          )}
        </AddConnectionModal>
      )}
    </div>
  )
}

export default WorkflowComponent