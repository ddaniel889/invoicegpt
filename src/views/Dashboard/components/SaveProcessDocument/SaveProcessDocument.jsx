import CustomAutomationsWrapper from "../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as FileDir } from "../../assets/FileCarpet.svg";
import { ReactComponent as GrayChevron } from "../../assets/grayChevron.svg";
import { ReactComponent as SearchSVG } from "../../assets/searchGray.svg";
import { ReactComponent as TtGreen } from "../../assets/TtGreen.svg";
import { ReactComponent as TtWhite } from "../../assets/TtWhite.svg";
import { ReactComponent as SettingsGreen } from "../../assets/SettingsGreen.svg";
import { ReactComponent as SettingsWhite } from "../../assets/SettingsWhite.svg";
import { ReactComponent as GreenFileDir } from "../../assets/GreenFileDesk.svg";
import { ReactComponent as Plus } from "../../assets/plus.svg";
import styles from "./SaveProcessDocument.module.css";
import React, { useEffect, useState } from "react";
import InputComponent from "../InputComponent/InputComponent";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../OptionsSwichComponent/OptionsSwitchComponent";
import Advertency from "../Automate/Components/Advertency/Advertency";
import Button from "../Button/Button";
import SelectLocation from "../SelectLocation/SelectLocation";
import HeaderCard from "../HeaderCard/HeaderCard";
import { useSelector } from "react-redux";
import { data } from "jquery";

const SaveProcessDocument = ({
  configuration,
  handleConfigurationChange,
  setShowCategory,
  formAutomateContainerRef,
}) => {
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [dataCategoryConcept, setDataCategoryConcept] = useState([]);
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

  const automate = useSelector((state) => state.automate);
  console.log("automate en Alerta", automate);

  const handleSetShowContent = (infoNumber) => {
    console.log("infoNumber", infoNumber);
    setShowContent((prev) => {
      const newShowContent = { ...prev, [infoNumber]: !prev[infoNumber] };
      console.log("newShowContent", newShowContent);
      handleConfigurationChange("docsProcessedShowContent", newShowContent);
      return newShowContent;
    });
  };

  useEffect(() => {
    if (
      configuration?.docsProcessedShowContent &&
      JSON.stringify(configuration?.docsProcessedShowContent) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.docsProcessedShowContent);
    } else if (
      configuration?.docsProcessedShowContent === null ||
      configuration?.docsProcessedShowContent === "" ||
      configuration?.docsProcessedShowContent === undefined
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
  }, [configuration?.docsProcessedShowContent]);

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
      Icon={<FileDir />}
      showContent={showContent.info1}
    >
      <div
        className={styles.infoContainerWrapper}
        onClick={() => handleSetShowContent("info1")}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {showContent.info1 && <GreenFileDir />}
          <div className={styles.infoContainer}>
            <div>Decide dónde guardar los documentos procesados</div>
            <span>
              Elige una ubicación en FacturaGPT para organizar tus archivos
              procesados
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
        {/* Seleccionar ubicacion */}
        <div>
          <label className={styles.formLabel}>Seleccionar Ubicacíon</label>
          <InputComponent
            readOnly={true}
            value={configuration?.docsProcessedFolderLocation || ""}
            setValue={(value) => {
              console.log("value ==>", value);
              handleConfigurationChange("docsProcessedFolderLocation", value);
            }}
            textButton="Seleccionar Ubicación"
            placeholder="/Inicio"
            icon={<SearchSVG />}
            action={() => setShowSelectOutputLocation(true)}
            fromImport={"fromImport"}
          />
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info1 ? styles.active : styles.disabled}`}
        >
          <p style={{ marginBottom: "10px" }} className={styles.formLabel}>
            Formato del Archivo
          </p>
          <CustomDropdown
            options={["XML", "FacturaE", "UBL", "PEPPOL"]}
            selectedOption={
              configuration?.docsProcessedSelectedStandardExport || []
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
                "docsProcessedSelectedStandardExport",
                selected
              )
            }
            formAutomateContainerRef={formAutomateContainerRef}
          />
        </div>
        <CustomAutomationsWrapper
          Icon={<TtWhite />}
          showContent={showContent.info2}
        >
          <div
            className={styles.infoContainerWrapper}
            // onClick={() => handleSetShowContent("info2")}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {showContent.info2 && <TtGreen />}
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
              isChecked={showContent.info2}
              setIsChecked={(value) => {
                // setOptionSwitch(value);
                handleSetShowContent("info2");
                // setOptionSwitch(value);
              }}
            />
          </div>
          <div
            className={`${styles.contentContainer} ${showContent.info2 ? styles.active : styles.disabled}`}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <InputComponent
                value={configuration?.docsProcessedFilesKeyWords}
                setValue={(value) =>
                  handleConfigurationChange("docsProcessedFilesKeyWords", value)
                }
                placeholder="Nombre del Archivo [-]"
                typeInput="text"
              />
              <Advertency
                text={`Escribe ${
                  automate.allVariablesFromEnPointUse.length > 3
                    ? automate.allVariablesFromEnPointUse.map(
                        (variable, index) => {
                          if (index >= 6) {
                            return "";
                          }
                          return ` [${variable.title}]`;
                        }
                      )
                    : automate.allVariablesFromEnPointUse.length > 0
                      ? automate.allVariablesFromEnPointUse.map(
                          (variable) =>
                            `[${variable.title}], [id], [title], [date], [totalamount], [contactid]`
                        )
                      : "[id], [title], [date], [totalamount], [contactid], [category]"
                } para personalizar los documentos subidos`}
              />
            </div>
          </div>
        </CustomAutomationsWrapper>
        <CustomAutomationsWrapper
          Icon={<SettingsWhite />}
          showContent={showContent.info3}
        >
          <div
            className={styles.infoContainerWrapper}
            // onClick={() => handleSetShowContent("info3")}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {showContent.info3 && <SettingsGreen />}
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
            <OptionsSwitchComponent
              border={"none"}
              marginLeft={"auto"}
              isChecked={showContent.info3}
              setIsChecked={(value) => {
                // setOptionSwitch(value);
                handleSetShowContent("info3");
                // setOptionSwitch(value);
              }}
            />
          </div>
          <div
            className={`${styles.contentContainer} ${showContent.info3 ? styles.active : styles.disabled}`}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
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
                  <React.Fragment key={index}>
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
                        console.log(
                          "selected and newCategoryConcept",
                          selected,
                          newCategoryConcept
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
                            selectedOption={
                              categoryConcept?.secondSelected || ""
                            }
                            height="31px"
                            textStyles={{
                              fontWeight: 300,
                              color: "#1E0045",
                              fontSize: "13px",
                              marginLeft: "6px",
                              userSelect: "none",
                            }}
                            setSelectedOption={(selected) => {
                              const newCategoryConcept =
                                dataCategoryConcept.map((ele) => {
                                  // se hara una copia profunda del objeto
                                  return { ...ele };
                                });
                              newCategoryConcept[index].secondSelected =
                                selected;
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
                            selectedOption={
                              categoryConcept?.thirdSelected || ""
                            }
                            height="31px"
                            textStyles={{
                              fontWeight: 300,
                              color: "#1E0045",
                              fontSize: "13px",
                              marginLeft: "6px",
                              userSelect: "none",
                            }}
                            setSelectedOption={(selected) => {
                              const newCategoryConcept =
                                dataCategoryConcept.map((ele) => {
                                  // se hara una copia profunda del objeto
                                  return { ...ele };
                                });
                              newCategoryConcept[index].thirdSelected =
                                selected;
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
                            selectedOption={
                              categoryConcept?.fourthSelected || ""
                            }
                            height="31px"
                            textStyles={{
                              fontWeight: 300,
                              color: "#1E0045",
                              fontSize: "13px",
                              marginLeft: "6px",
                              userSelect: "none",
                            }}
                            setSelectedOption={(selected) => {
                              const newCategoryConcept =
                                dataCategoryConcept.map((ele) => {
                                  // se hara una copia profunda del objeto
                                  return { ...ele };
                                });
                              newCategoryConcept[index].fourthSelected =
                                selected;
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
                  </React.Fragment>
                ))}
            </div>
          </div>
        </CustomAutomationsWrapper>
      </div>
      {showSelectOutputLocation && (
        <SelectLocation
          onClose={() => setShowSelectOutputLocation(false)}
          pickLocation={(location) => {
            console.log("location", location);
            handleConfigurationChange("docsProcessedFolderLocation", location);
          }}
        />
      )}
    </CustomAutomationsWrapper>
  );
};

export default SaveProcessDocument;
