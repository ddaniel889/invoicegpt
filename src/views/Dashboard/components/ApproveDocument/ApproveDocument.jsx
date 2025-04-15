import React, { useState } from "react";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import styles from "./ApproveDocument.module.css";
import wolters from "../../assets/wolters-icon.svg";
import { ReactComponent as BlackLock } from "../../assets/LockIcon.svg";
import { ReactComponent as OptionDots } from "../../assets/optionDots.svg";
import OptionsPopup from "../OptionsPopup/OptionsPopup";
import DeleteButton from "../DeleteButton/DeleteButton";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { useTranslation } from "react-i18next";

const ApproveDocument = ({ setApproveDocument, setWantCancelDocument }) => {
  const [t] = useTranslation("Preview");
  const [openPopupIndex, setOpenPopupIndex] = useState(null); // Estado para manejar el popup abierto

  const close = () => {
    setApproveDocument(false);
  };

  // Documentos con estado para cada tipo de factura
  const [documents, setDocuments] = useState([
    { img: wolters, state: t("voided"), typeBill: "" },
    { img: wolters, state: t("voided"), typeBill: "" },
  ]);

  const handleOptionDotsClick = (index) => {
    // Al hacer clic en los dots, muestra el OptionsPopup para ese documento
    setOpenPopupIndex(index);
  };

  const handleTypeBillChange = (index, option) => {
    // Actualiza el estado del typeBill del documento correspondiente
    const updatedDocuments = [...documents];
    updatedDocuments[index].typeBill = option;
    setDocuments(updatedDocuments);
  };

  return (
    <div>
      <div>
        <ModalBlackBgTemplate
          close={close}
          customStyle={{
            maxHeight: "fit-content",
            minHeight: "fit-content",
            width: "600px",
          }}
        >
          <HeaderCard
            title={t('approvedDocument')}
            setState={setApproveDocument}
          >
            <Button action={() => setWantCancelDocument(true)} type="white">
              <BlackLock /> {t('cancelDocument')}
            </Button>
            <Button action={() => setApproveDocument(true)}>{t('approve')}</Button>
          </HeaderCard>
          <div className={styles.cancelledDocuments}>
            <div className={styles.documents}>
              {documents.map((document, index) => (
                <div key={index} className={styles.document}>
                  <img src={document.img} alt="" />
                  {document.state}
                  {/* <div className={styles.dropdown}>
                    <CustomDropdown
                      heightScroll={"200px"}
                      scrollDropdown={true}
                      customStyles={styles.transparent}
                      hasObject={true}
                      biggerWidth={true}
                      selectedOption={document.typeBill}
                      setSelectedOption={(option) =>
                        handleTypeBillChange(index, option)
                      }
                      options={[
                        {
                          value: "factura ordinaria",
                          label: (
                            <div className={styles.facturaContainer}>
                              <p>Factura Ordinaria</p>
                              <span>
                                La más común, refleja una operación de venta o
                                servicio.
                              </span>
                            </div>
                          ),
                        },
                        {
                          value: "factura simplificada",
                          label: (
                            <div className={styles.facturaContainer}>
                              <p>Factura Simplificada</p>
                              <span>
                                Usada en operaciones de bajo importe (tickets de
                                caja)
                              </span>
                            </div>
                          ),
                        },
                        {
                          value: "factura rectificativa",
                          label: (
                            <div className={styles.facturaContainer}>
                              <p>Factura Rectificativa</p>
                              <span>
                                Corrige errores o realiza devoluciones sobre
                                facturas previas.
                              </span>
                            </div>
                          ),
                        },
                        {
                          value: "factura recapitulativa",
                          label: (
                            <div className={styles.facturaContainer}>
                              <p>Factura Recapitulativa </p>
                              <span>
                                Agrupa varias operaciones de un mismo cliente en
                                un período.
                              </span>
                            </div>
                          ),
                        },
                      ]}
                    />
                  </div> */}

                  <OptionDots
                    onClick={() => handleOptionDotsClick(index)}
                    className={styles.OptionDots}
                  />

                  {/* Muestra el OptionsPopup solo si el índice coincide */}
                  {openPopupIndex === index && (
                    <div className={styles.optionsPopupContainer}>
                      <OptionsPopup
                        close={() => setOpenPopupIndex(null)}
                        options={[
                          {
                            label: (
                              <div className={styles.optionsPopupOption}>
                                {t('invalidate')}
                                <DeleteButton />
                              </div>
                            ),
                            onClick: () => {},
                          },
                        ]}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className={styles.errors}>
              <p>{t('errors')}</p>
              <span>{t('noErrors')}</span>
            </div>
          </div>
        </ModalBlackBgTemplate>
      </div>
    </div>
  );
};

export default ApproveDocument;
