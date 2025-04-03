import React, { useEffect, useState } from "react";

import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";

import { ReactComponent as WhiteFolder } from "../../../../assets/whiteFolder.svg";
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import { ReactComponent as ArrowSquare } from "../../../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as ArrowSquareInGreen } from "../../../../assets/ArrowSquareInGreen.svg";
import { ReactComponent as GreenFileDesk } from "../../../../assets/GreenFileDesk.svg";
import { ReactComponent as TorkWhiteIcon } from "../../../../assets/TorkWhiteIcon.svg";
import { ReactComponent as TorkGreenIcon } from "../../../../assets/TorkGreenIcon.svg";
import { ReactComponent as Plus } from "../../../../assets/plus.svg";

import styles from "./FileInput.module.css";

import AddEmailsInput from "../AddEmailsInput/AddEmailsInput";
import CheckboxWithText from "../../../CheckboxWithText/CheckboxWithText";
import InputComponent from "../../../InputComponent/InputComponent";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";

import OptionsSwitchComponent from "../../../OptionsSwichComponent/OptionsSwitchComponent";

import SearchSVG from "../../svgs/SearchSVG";
import DeleteButton from "../../../DeleteButton/DeleteButton";
import Advertency from "../Advertency/Advertency";
import Button from "../../../Button/Button";

const FileInputImport = ({
  configuration,
  handleConfigurationChange,
  setShowSelectOutputLocation,
  setShowCategory,
  formAutomateContainerRef,
}) => {
  const [dataCategoryConcept, setDataCategoryConcept] = useState([]);
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
  });

  useEffect(() => {
    const compareValues =
      JSON.stringify(configuration.showContentImport) !==
      JSON.stringify(showContent);
    if (configuration.showContentImport && compareValues) {
      setShowContent(configuration.showContentImport);
    }
  }, [configuration.showContentImport]);

  useEffect(() => {
    if (
      configuration?.categoryConcept &&
      JSON.stringify(configuration?.categoryConcept) !==
        JSON.stringify(dataCategoryConcept)
    ) {
      setDataCategoryConcept(configuration?.categoryConcept);
    }
  }, [configuration?.categoryConcept]);

  return (
    <CustomAutomationsWrapper
      Icon={<WhiteFolder />}
      showContent={showContent.info1}
    >
      <div
        className={`${styles.infoContainerWrapper}`}
        onClick={() => {
          setShowContent({ ...showContent, info1: !showContent.info1 });
          handleConfigurationChange("showContentImport", {
            ...showContent,
            info1: !showContent.info1,
          });
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {showContent.info1 && <GreenFileDesk />}
          <div className={styles.infoContainer}>
            <div>Decide dónde guardar los documentos procesados</div>
            <span>
              Elige una ubicación en FacturaGPT para organizar tus archivos
            </span>
          </div>
        </div>
        <GrayChevron
          style={{
            transform: showContent.info1 ? "rotate(180deg)" : "",
            transition: "transform 0.3s ease-in-out",
          }}
        />
      </div>
      <div
        className={`${styles.contentContainer} ${showContent.info1 ? styles.active : styles.disabled}`}
      >
        <div className={styles.contentInput}>
          <p className={styles.titleContentInput}>Ubicación</p>

          <InputComponent
            readOnly={true}
            value={configuration?.folderLocation}
            setValue={(value) =>
              handleConfigurationChange("folderLocation", value)
            }
            textButton="Seleccionar Ubicación"
            placeholder="/Inicio"
            icon={<SearchSVG />}
            action={() => setShowSelectOutputLocation(true)}
            fromImport={"fromImport"}
          />
        </div>

        <div className={styles.contentInput}>
          <p
            className={styles.titleContentInput}
            style={{ marginBottom: "6px" }}
          >
            Formato del Archivo
          </p>

          <CustomDropdown
            options={["XML", "FacturaE", "UBL", "PEPPOL"]}
            selectedOption={configuration?.fileFormat || []}
            height="31px"
            textStyles={{
              fontWeight: 300,
              color: "#1E0045",
              fontSize: "13px",
              marginLeft: "6px",
              userSelect: "none",
            }}
            setSelectedOption={(selected) =>
              handleConfigurationChange(
                "fileFormat",
                configuration?.fileFormat?.includes(selected)
                  ? configuration?.fileFormat?.filter(
                      (option) => option !== selected
                    )
                  : [...(configuration?.fileFormat || []), selected]
              )
            }
            formAutomateContainerRef={formAutomateContainerRef}
          />
          <div className={styles.cardTypesContainer}>
            {(configuration?.fileFormat || []).map((type) => (
              <div className={styles.singleTypeCard} key={type}>
                <span>{type}</span>
                <DeleteButton
                  action={() =>
                    handleConfigurationChange(
                      "fileFormat",
                      (configuration?.fileFormat || []).filter(
                        (option) => option !== type
                      )
                    )
                  }
                ></DeleteButton>
              </div>
            ))}
          </div>
          {/* <CheckboxWithText
            marginTop="10px"
            color="#10A37F"
            state={configuration?.allowAllFileTypes || false}
            setState={(value) => {
              handleConfigurationChange("allowAllFileTypes", value);
              handleConfigurationChange(
                "selectedFileTypes",

                value ? ["PDF", "PNG", "JPG", "XML", "JSON", "HTML"] : []
              );
            }}
            text="Permitir todos los tipos adjuntos"
          /> */}
        </div>

        <CustomAutomationsWrapper
          Icon={<ArrowSquare />}
          showContent={configuration?.selectStandardExport}
        >
          <div
            className={styles.infoContainerWrapper}
            // onClick={() =>
            //     setShowContent({ ...showContent, info7: !showContent.info7 })
            // }
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {configuration?.selectStandardExport && (
                <ArrowSquareInGreen height="65px" width="65px" />
              )}
              <div className={styles.infoContainer}>
                <div>Renombra automáticamente tus archivos</div>
                <span>
                  Configura nombres claros y personalizados para mantener todo
                  organizado. Si no se marca esta opción, se añadirán con el
                  nombre del archivo
                </span>
              </div>
            </div>
            <OptionsSwitchComponent
              border={"none"}
              marginLeft={"auto"}
              isChecked={configuration?.selectStandardExport || false}
              setIsChecked={(value) =>
                handleConfigurationChange("selectStandardExport", value)
              }
            />
          </div>
          <div
            className={`${styles.contentContainer} ${configuration?.selectStandardExport ? styles.active : styles.disabled}`}
          >
            {/* <p
              style={{ marginBottom: "10px" }}
              className={styles.titleContentInput}
            >
              Formato del Archivo
            </p> */}
            {/* <CustomDropdown
              options={["XML", "FacturaE", "UBL", "PEPPOL"]}
              selectedOption={configuration?.selectedStandardExport || []}
              height="31px"
              textStyles={{
                fontWeight: 300,
                color: "#1E0045",
                fontSize: "13px",
                marginLeft: "6px",
                userSelect: "none",
              }}
              setSelectedOption={(selected) =>
                handleConfigurationChange("selectedStandardExport", selected)
              }
            /> */}
            <InputComponent
              value={configuration?.renameFile}
              setValue={(value) =>
                handleConfigurationChange("renameFile", value)
              }
              placeholder="Nombre del archivo [-]"
            />
            <Advertency
              text="Escribe [id], [title], [date], [totalamount], [contactid], [category] para personalizar los documentos subidos"
              marginTop="10px"
            />
          </div>
        </CustomAutomationsWrapper>
        <CustomAutomationsWrapper
          Icon={<TorkWhiteIcon />}
          showContent={configuration?.actionExtractionFrequency}
        >
          <div className={styles.infoContainerWrapper} style={{ gap: "10px" }}>
            <div
              className={styles.infoContainer}
              onClick={() =>
                setShowContent({ ...showContent, info3: !showContent.info3 })
              }
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {configuration?.actionExtractionFrequency && (
                  <TorkGreenIcon height="45px" width="45px" />
                )}
                <div className={styles.infoContainer}>
                  <div>
                    Configura la categoría y el estado de los documentos
                    procesados
                  </div>
                  <span>
                    Sin no se marca esta opción todos los documentos procesados
                    estarán pendientes de pago y se categorizan automáticamente.
                  </span>
                </div>
              </div>
            </div>

            <OptionsSwitchComponent
              border={"none"}
              marginLeft={"auto"}
              isChecked={configuration?.actionExtractionFrequency || false}
              setIsChecked={(value) =>
                handleConfigurationChange("actionExtractionFrequency", value)
              }
            />
          </div>
          <div
            className={`${styles.contentContainer} ${configuration?.actionExtractionFrequency ? styles.active : styles.disabled}`}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                justifyContent: "end",
              }}
            >
              <Button
                action={() => {}}
                actionCategory={setShowCategory}
                type="button"
                headerStyle={{
                  backgroundColor: "#666666",
                  color: "#fff",
                  fontSize: "11px",
                  // fontWeight: 500,
                  padding: "5px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  textDecoration: "none",
                  borderRadius: "20px",
                }}
              >
                <Plus /> Nueva Categoría
              </Button>
            </div>
            {dataCategoryConcept &&
              dataCategoryConcept.map((categoryConcept, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      justifyContent: "space-between",
                    }}
                  >
                    <p className={styles.formLabel}>{categoryConcept.name}</p>
                  </div>
                  <CustomDropdown
                    options={[
                      "Factura",
                      "Ordinaria",
                      "Gasto-Otros",
                      "Pendiente",
                    ]}
                    selectedOption={categoryConcept?.firstSelected || ""}
                    height="31px"
                    textStyles={{
                      fontWeight: 300,
                      color: "#1E0045",
                      fontSize: "13px",
                      marginLeft: "6px",
                      userSelect: "none",
                    }}
                    setSelectedOption={(selected) => {
                      const newCategoryConcept = dataCategoryConcept.map(
                        (ele) => {
                          // se hara una copia profunda del objeto
                          return { ...ele };
                        }
                      );
                      newCategoryConcept[index].firstSelected = selected;
                      setDataCategoryConcept(newCategoryConcept);
                      handleConfigurationChange(
                        "categoryConcept",
                        newCategoryConcept
                      );
                    }}
                    placeholder="Selecciona una categoría"
                    optionsSecond={true}
                    formAutomateContainerRef={formAutomateContainerRef}
                  />
                  {categoryConcept?.firstSelected && (
                    <>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <CustomDropdown
                          options={[
                            "Factura",
                            "Ordinaria",
                            "Gasto-Otros",
                            "Pendiente",
                          ]}
                          selectedOption={categoryConcept?.secondSelected || ""}
                          height="31px"
                          textStyles={{
                            fontWeight: 300,
                            color: "#1E0045",
                            fontSize: "13px",
                            marginLeft: "6px",
                            userSelect: "none",
                          }}
                          setSelectedOption={(selected) => {
                            const newCategoryConcept = dataCategoryConcept.map(
                              (ele) => {
                                // se hara una copia profunda del objeto
                                return { ...ele };
                              }
                            );
                            newCategoryConcept[index].secondSelected = selected;
                            setDataCategoryConcept(newCategoryConcept);
                            handleConfigurationChange(
                              "categoryConcept",
                              newCategoryConcept
                            );
                          }}
                          placeholder="Ordinaria"
                          optionsSecond={true}
                          formAutomateContainerRef={formAutomateContainerRef}
                        />
                        <CustomDropdown
                          options={[
                            "Factura",
                            "Ordinaria",
                            "Gasto-Otros",
                            "Pendiente",
                          ]}
                          selectedOption={categoryConcept?.thirdSelected || ""}
                          height="31px"
                          textStyles={{
                            fontWeight: 300,
                            color: "#1E0045",
                            fontSize: "13px",
                            marginLeft: "6px",
                            userSelect: "none",
                          }}
                          setSelectedOption={(selected) => {
                            const newCategoryConcept = dataCategoryConcept.map(
                              (ele) => {
                                // se hara una copia profunda del objeto
                                return { ...ele };
                              }
                            );
                            newCategoryConcept[index].thirdSelected = selected;
                            setDataCategoryConcept(newCategoryConcept);
                            handleConfigurationChange(
                              "categoryConcept",
                              newCategoryConcept
                            );
                          }}
                          placeholder="Gastos-Otros"
                          optionsSecond={true}
                          formAutomateContainerRef={formAutomateContainerRef}
                        />
                      </div>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <label
                          style={{
                            margin: "0px",
                            display: "flex",
                            alignItems: "center",
                            color: "#1E0045",
                          }}
                        >
                          Estado
                        </label>
                        <CustomDropdown
                          options={[
                            "Factura",
                            "Ordinaria",
                            "Gasto-Otros",
                            "Pendiente",
                          ]}
                          selectedOption={categoryConcept?.fourthSelected || ""}
                          height="31px"
                          textStyles={{
                            fontWeight: 300,
                            color: "#1E0045",
                            fontSize: "13px",
                            marginLeft: "6px",
                            userSelect: "none",
                          }}
                          setSelectedOption={(selected) => {
                            const newCategoryConcept = dataCategoryConcept.map(
                              (ele) => {
                                // se hara una copia profunda del objeto
                                return { ...ele };
                              }
                            );
                            newCategoryConcept[index].fourthSelected = selected;
                            setDataCategoryConcept(newCategoryConcept);
                            handleConfigurationChange(
                              "categoryConcept",
                              newCategoryConcept
                            );
                          }}
                          placeholder="Pendiente"
                          optionsSecond={true}
                          formAutomateContainerRef={formAutomateContainerRef}
                        />
                      </div>
                    </>
                  )}
                </div>
              ))}
            {/* <CustomDropdown
              options={[
                "Inmediatamente",
                "5 Minutos",
                "10 Minutos",
                "30 Minutos",
                "1 Hora",
                "3 Horas",
                "6  Horas",
                "12 Horas",
                "1 Día",
              ]}
              selectedOption={
                configuration?.selectedActionExtractionFrequency || []
              }
              height="31px"
              textStyles={{
                fontWeight: 300,
                color: "#1E0045",
                fontSize: "13px",
                marginLeft: "6px",
                userSelect: "none",
              }}
              setSelectedOption={(selected) =>
                handleConfigurationChange(
                  "selectedActionExtractionFrequency",
                  selected
                )
              }
            /> */}
          </div>
        </CustomAutomationsWrapper>
      </div>
    </CustomAutomationsWrapper>
  );
};

export default FileInputImport;
