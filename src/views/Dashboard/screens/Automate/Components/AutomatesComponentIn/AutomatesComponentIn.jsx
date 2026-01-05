import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./AutomatesComponentIn.module.css";
import { ReactComponent as GmailIcon } from "../../../../assets/gmailwithoutbg.svg";
import { ReactComponent as WhatsAppIcon } from "../../../../assets/whatsappIcon.svg";
import AddConnectionModal from "../AddConenctionModal/AddConnectionModal";
import AutomateCreateIn from "../AutomateCreateIn/AutomateCreateIn";
import VariableModal from "../../../../components/VariableModal/VariableModal";
import { usePermissions } from "../../../../../../utils/usePermissions";

import {
  createAutomation,
  getWhatssapQr,
  updateAutomation,
} from "../../../../../../actions/automate";

const AutomatesComponentIn = ({
  type,
  automationData,
  formAutomateContainerRef,
  saveConfiguration,
  typeVariableModal,
  setTypeVariableModal,
  showVariableListModal,
  setShowVariableListModal,
  showVariableModalIn,
  setShowVariableModalIn, cardSelected,
  selectedAgent,
  configuration,
  setConfiguration,
  toggleChatSettings,
  setToggleChatSettings
}) => {
  const [t] = useTranslation("AutomatesComponent");
  
  const dispatch = useDispatch();
  
  const { user } = useSelector((state) => state.user);
  const {whatsappQr, loading:loadingWhatsappQr, error: whatsappError} = useSelector((state) => state.automate);
  const { canCreateWorkflows } = usePermissions();


  const [showCategory, setShowCategory] = useState(false);
  const [showFormtoGetQr, setShowFormtoGetQr] = useState(true);
  const [deviceName, setDeviceName] = useState("");

  const [showQrWhatsApp, setShowQrWhatsApp] = useState(false);
  const [qr, setQr] = useState("");
  const [showVariableModal, setShowVariableModal] = useState(false);
  const [formError, setFormError] = useState("");

  const formRef = useRef(null);

  const handlePopUps = (fromWhat) => {

    if (fromWhat === "qr") {
      setShowQrWhatsApp((prev) => {
        if (!showFormtoGetQr) {
          setShowFormtoGetQr(true);
        }
        return !prev;
      });
    } else {
      setShowCategory((prev) => !prev);
    }
  };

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



  // console.log('whatsappQr', whatsappQr)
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

  useEffect(() => {
    function clearObject(obj) {
      if (obj && typeof obj === "object" && !Array.isArray(obj)) {
        return Object.fromEntries(
          Object.entries(obj).map(([key, value]) => [key, clearObject(value)])
        );
      }
      return "";
    }

    setConfiguration((prev) => {
      const newConfigurationData = clearObject(prev);
      return newConfigurationData;
    });


  }, [type]);

  useEffect(() => {
    if (automationData) {
      setConfiguration(automationData)
    }
  }, [automationData]);

  useEffect(() => {
    if (saveConfiguration) {
      const handleAddAutomation = async () => {

        let selectedAutomationData;
        selectedAutomationData = {
          ...configuration,
          selectedWorkspace: user?.selectedWorkspace,
          type: type,
        }

        if (
          type === "Gmail" ||
          type === "Outlook" ||
          type === "WhatsApp" ||
          type === "Google Drive" ||
          type === "Dropbox" ||
          type === "One Drive" ||
          type === "Sharepoint" ||
          type === "facturagpt" 

        ) {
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
        }
      };
      handleAddAutomation();
    }
  }, [saveConfiguration]);


  useEffect(() => {
    if (formRef.current && showFormtoGetQr) {
      formRef.current.focus();
    }
  }, [showFormtoGetQr, showQrWhatsApp]);
  return (
    <>
      <AutomateCreateIn
        type={type}
        configuration={configuration}
        setConfiguration={setConfiguration}
        setShowCategory={handlePopUps}
        formAutomateContainerRef={formAutomateContainerRef}
        iconType={<GmailIcon height={"25px"} width={"25px"} />}
        IconHeaderModAddConnection={GmailIcon}
        typeVariableModal={typeVariableModal}
        setTypeVariableModal={setTypeVariableModal}
        showVariableListModal={showVariableListModal}
        setShowVariableListModal={setShowVariableListModal}
        showVariableModal={showVariableModalIn}
        setShowVariableModal={setShowVariableModalIn}
        selectedAgent={selectedAgent}
        toggleChatSettings={toggleChatSettings}
        setToggleChatSettings={setToggleChatSettings}
      />

      <VariableModal
        setShowVariableModal={setShowCategory}
        VariableModal={showCategory}
        type={"category"}
        configuration={configuration}
        setConfiguration={setConfiguration}
      />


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
            <div className={styles.qrContainer}>
              <img src={qr} alt="whatsapp" />
            </div>
          ) : showFormtoGetQr ? (
            <form
              onSubmit={(e) => {
                e.stopPropagation();
                e.preventDefault();
                generateQR(e);
              }}
              className={styles.formContent}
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
              <div className={styles.contentInput}>
                <label htmlFor="deviceName">{t("deviceName")}</label>
                <div className={styles.inputContainer}>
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
                    className={styles.inputNameDevice}
                  />
                </div>
                {/* Mostrar error del formulario */}
                {formError && (
                  <div className={styles.errorMessage}>
                    {formError}
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={deviceName.length < 3 || loadingWhatsappQr}
                className={styles.buttonNameDevice}
              >
                {loadingWhatsappQr ? "Generando QR..." : t("generateQrCode")}
              </button>
            </form>
          ) : (
            <div className={styles.qrContainer}>
              {loadingWhatsappQr ? (
                <div className={styles.loadingContainer}>
                  <span className={styles.loader}></span>
                  <p>Generando código QR...</p>
                </div>
              ) : (
                <div className={styles.errorContainer}>
                  <p>Error al generar el código QR</p>
                  <button 
                    onClick={() => setShowFormtoGetQr(true)}
                    className={styles.retryButton}
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}
            </div>
          )}
        </AddConnectionModal>
      )}
    </>
  );
};

export default AutomatesComponentIn;
