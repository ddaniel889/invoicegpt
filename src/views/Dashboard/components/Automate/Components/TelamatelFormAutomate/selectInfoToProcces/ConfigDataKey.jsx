import React, { useEffect, useRef, useState } from "react";
import styles from "./ConfigDataKey.module.css";
import InputComponent from "../../../../InputComponent/InputComponent";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as GrayChevron } from "../../../../../assets/grayChevron.svg";
import { ReactComponent as ConectarTablas } from "../../../../../assets/ConectarTablas.svg";
import { ReactComponent as SearchWhite } from "../../../../../assets/searchWhite.svg";
import { ReactComponent as CircuitryIcon } from "../../../../../assets/CircuitryIcon.svg";
import { ReactComponent as SearchGreen } from "../../../../../assets/SearchIconGreen.svg";
import { ReactComponent as CircuitryGreen } from "../../../../../assets/CircuitryGreen.svg";
import { ReactComponent as WindMagic } from "../../../../../assets/StarMagic.svg";
import SearchSVG from "../../../svgs/SearchSVG";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import { AutomateDataComponent } from "../../../utils/automatesJson";

import CardAutomate from "../../CardAutomate/CardAutomate";
import RulesFilterAvanced from "./RulesFilterAvanced/RulesFilterAvanced";
import { useDispatch, useSelector } from "react-redux";
import {
  setVariables,
  setVariablesSelectedToRenameFiles,
} from "../../../../../../../slices/automateSlices";
import { deleteAutomation } from "../../../../../../../actions/automate";
import ConfirmationPopup from "../../../../ConfirmationPopup/ConfirmationPopup";
import { useTranslation } from "react-i18next";

const ConfigDataKey = ({
  configuration,
  handleConfigurationChange,
  setShowSelectOutputLocation,
  typeContent,
  type,
  formAutomateContainerRef,
}) => {
  const [t] = useTranslation("AutomatesComponent");
  const data = AutomateDataComponent();
  const [labels, setLabels] = useState([]); // Ahora labels contiene toda la información necesaria
  const [teamCheckboxes, setTeamCheckboxes] = useState({
    team1: false,
    team2: false,
  });
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [dataCategoryConcept, setDataCategoryConcept] = useState({
    firstSelected: "",
    secondSelected: "",
    thirdSelected: "",
    fourthSelected: "",
  });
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

  /* imagenes de los colaboradores desde la base de datos */
  const [selectedImages, setSelectedImages] = useState([]);
  const [automateSelected, setAutomateSelected] = useState([]);
  const [checkBoxFromOutput, setCheckBoxFromOutput] = useState({
    image: {
      checkBox1: false,
      checkBox2: false,
    },
    text: {
      checkBox1: false,
      checkBox2: false,
    },
    date: {
      checkBox1: false,
      checkBox2: false,
    },
    file: {
      checkBox1: false,
      checkBox2: false,
    },
    code: {
      checkBox1: false,
      checkBox2: false,
    },
  });

  const isScrollingRef = useRef(false);
  const { userAutomations } = useSelector((state) => state.automate);

  useEffect(() => {
    if (userAutomations.length > 0) {
      const automateSelected = userAutomations?.filter((automate) => {
        const foundAutomate = data?.find((ele) => {
          return ele.type === automate.type && ele.role === "input";
        });

        if (foundAutomate) {
          return foundAutomate;
        }

        return null;
      });
      setAutomateSelected(automateSelected);
    }
  }, [userAutomations]);

  useEffect(() => {
    const disableScroll = (event) => {
      if (isScrollingRef.current) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", disableScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", disableScroll);
    };
  }, []);

  useEffect(() => {
    if (
      configuration?.selectedImages?.length > 0 &&
      JSON.stringify(configuration.selectedImages) !==
        JSON.stringify(selectedImages)
    ) {
      setSelectedImages(configuration.selectedImages);
    }
  }, [configuration?.selectedImages]);

  useEffect(() => {
    if (
      configuration?.teamCheckboxes &&
      JSON.stringify(configuration?.teamCheckboxes) !==
        JSON.stringify(teamCheckboxes)
    ) {
      setTeamCheckboxes(configuration?.teamCheckboxes);
    }
  }, [configuration?.teamCheckboxes]);

  useEffect(() => {
    if (
      configuration?.checkBoxFromOutput &&
      JSON.stringify(configuration?.checkBoxFromOutput) !==
        JSON.stringify(checkBoxFromOutput)
    ) {
      setCheckBoxFromOutput(configuration?.checkBoxFromOutput);
    }
  }, [configuration?.checkBoxFromOutput]);

  // const toggleCollapse = () => {
  //   setCollapsed(!collapsed);
  // };

  useEffect(() => {
    if (
      configuration?.showContentSelectInfoToProcess &&
      JSON.stringify(configuration?.showContentSelectInfoToProcess) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentSelectInfoToProcess);
    } else if (
      configuration?.showContentSelectInfoToProcess === null ||
      configuration?.showContentSelectInfoToProcess === "" ||
      configuration?.showContentSelectInfoToProcess === undefined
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
  }, [configuration?.showContentSelectInfoToProcess]);

  useEffect(() => {
    if (configuration?.selectedFileTypes?.length == 6) {
      handleConfigurationChange("allowAllFileTypes", true);
    } else {
      handleConfigurationChange("allowAllFileTypes", false);
    }
  }, [configuration?.selectedFileTypes]);

  useEffect(() => {
    if (configuration?.totalAmount?.currency !== selectedCurrency) {
      setSelectedCurrency(configuration?.totalAmount?.currency);
    }
  }, [configuration?.totalAmount?.currency]);

  useEffect(() => {
    if (
      configuration?.labels &&
      JSON.stringify(configuration?.labels) !== JSON.stringify(labels)
    ) {
      setLabels(configuration?.labels);
    }
  }, [configuration?.labels]);

  const handleSetShowContent = (infoNumber) => {
    setShowContent({ ...showContent, [infoNumber]: !showContent[infoNumber] });
    handleConfigurationChange("showContentSelectInfoToProcess", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  useEffect(() => {
    if (
      configuration.dataFacturaConcepto &&
      JSON.stringify(configuration.dataFacturaConcepto) !==
        JSON.stringify(dataCategoryConcept)
    ) {
      setDataCategoryConcept({
        ...dataCategoryConcept,
        firstSelected: configuration.dataFacturaConcepto.firstSelected,
        secondSelected: configuration.dataFacturaConcepto.secondSelected,
        thirdSelected: configuration.dataFacturaConcepto.thirdSelected,
      });
    }
  }, [configuration.dataFacturaConcepto]);

  return (
    <div>
      <CustomAutomationsWrapper
        Icon={<SearchWhite />}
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
            {showContent.info1 && <SearchGreen />}
            <div className={styles.infoContainer}>
              <div>{t("configureKeyData")}</div>
              <span>{t("configureFiltersToExtractKey")}</span>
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
          className={` ${styles.contentContainer} ${showContent.info1 ? styles.active : styles.disabled}`}
          style={{
            gap: "20px",
            display: showContent.info1 ? "flex" : "none",
            flexDirection: "column",
          }}
        >
          {/* Seleccionar ubicacion */}
          <div>
            <label className={styles.formLabel}>{t("selectLocation")}</label>
            <InputComponent
              readOnly={true}
              value={configuration?.folderLocation || ""}
              setValue={(value) => {
                handleConfigurationChange("folderLocation", value);
              }}
              textButton={t("selectLocation")}
              placeholder={t("home")}
              icon={<SearchSVG />}
              action={() => setShowSelectOutputLocation(true)}
              fromImport={"fromImport"}
            />
          </div>

          {/* Concepto */}
          <React.Fragment>
            {/* <div>
              <label className={styles.formLabel}>{t("concept")}</label>
              <CustomDropdown
                options={[
                  t("bill"),
                  t("ordinary"),
                  t("expensesOther"),
                  t("pending"),
                ]}
                selectedOption={dataCategoryConcept?.firstSelected || ""}
                height="31px"
                textStyles={{
                  fontWeight: 300,
                  color: "#1E0045",
                  fontSize: "13px",
                  marginLeft: "6px",
                  userSelect: "none",
                }}
                placeholder={t("bill")}
                setSelectedOption={(selected) => {
                  console.log("selected ==>", selected);
                  setDataCategoryConcept({
                    ...dataCategoryConcept,
                    firstSelected: selected,
                  });
                  handleConfigurationChange("dataFacturaConcepto", {
                    ...dataCategoryConcept,
                    firstSelected: selected,
                  });
                }}
                formAutomateContainerRef={formAutomateContainerRef}
              />
            </div> */}
            {/* Selecciona una categoria y concepto */}
            <div
              style={{
                display: "flex",
                gap: "0px",
                flexDirection: "column",
              }}
            >
              <label className={styles.formLabel}>
                {t("selectCategoryAndConcept")}
              </label>
              <div style={{ display: "flex", gap: "10px" }}>
                <CustomDropdown
                  options={[
                    t("bill"),
                    t("ordinary"),
                    t("expensesOther"),
                    t("pending"),
                  ]}
                  selectedOption={dataCategoryConcept?.secondSelected || ""}
                  height="31px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "12px",
                    marginLeft: "6px",
                    userSelect: "none",
                    colorHeader: "black",
                  }}
                  setSelectedOption={(selected) => {
                    console.log("selected ==>", selected);
                    setDataCategoryConcept({
                      ...dataCategoryConcept,
                      secondSelected: selected,
                    });
                    handleConfigurationChange("dataFacturaConcepto", {
                      ...dataCategoryConcept,
                      secondSelected: selected,
                    });
                  }}
                  placeholder={
                    <div className={styles.placeholderContainer}>
                      {t("selectCategory")}
                      <div className={styles.iconWindMagic}>
                        <WindMagic />
                      </div>
                    </div>
                  }
                  optionsSecond={true}
                  formAutomateContainerRef={formAutomateContainerRef}
                  backgroundColor={"white"}
                />
                <CustomDropdown
                  options={[
                    t("bill"),
                    t("ordinary"),
                    t("expensesOther"),
                    t("pending"),
                  ]}
                  selectedOption={dataCategoryConcept?.thirdSelected || ""}
                  height="31px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "12px",
                    marginLeft: "6px",
                    userSelect: "none",
                    colorHeader: "black",
                  }}
                  setSelectedOption={(selected) => {
                    console.log("selected ==>", selected);
                    setDataCategoryConcept({
                      ...dataCategoryConcept,
                      thirdSelected: selected,
                    });
                    handleConfigurationChange("dataFacturaConcepto", {
                      ...dataCategoryConcept,
                      thirdSelected: selected,
                    });
                  }}
                  placeholder={t("concept")}
                  optionsSecond={true}
                  formAutomateContainerRef={formAutomateContainerRef}
                  backgroundColor={"white"}
                />
              </div>
              {/* <div style={{ display: "flex", gap: "10px" }}>
                <label
                  style={{
                    margin: "0px",
                    display: "flex",
                    alignItems: "center",
                    color: "#1E0045",
                  }}
                >
                  {t("state")}
                </label>
                <CustomDropdown
                  options={[
                    t("bill"),
                    t("ordinary"),
                    t("expensesOther"),
                    t("pending"),
                  ]}
                  selectedOption={dataCategoryConcept?.fourthSelected || ""}
                  height="31px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "13px",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  setSelectedOption={(selected) => {
                    console.log("selected ==>", selected);
                    setDataCategoryConcept({
                      ...dataCategoryConcept,
                      fourthSelected: selected,
                    });
                    handleConfigurationChange("dataFacturaConcepto", {
                      ...dataCategoryConcept,
                      fourthSelected: selected,
                    });
                  }}
                  placeholder={t("pending")}
                  optionsSecond={true}
                  formAutomateContainerRef={formAutomateContainerRef}
                />
              </div> */}
            </div>
          </React.Fragment>

          {/* Seleccionar Automatizacion */}
          <div>
            <label className={styles.formLabel}>{t("selectAutomation")}</label>
            <CustomDropdown
              options={automateSelected}
              textStyles={{
                fontWeight: 300,
                color: "#1E0045",
                fontSize: "13px",
                marginLeft: "6px",
                userSelect: "none",
              }}
              placeholder={t("selectOneMoreFlows")}
              contentTelematel={"contentTelematel"}
              customOptions={"toComponent"}
              type={type}
              typeContent={typeContent}
              configuration={configuration}
              handleConfigurationChange={handleConfigurationChange}
              formAutomateContainerRef={formAutomateContainerRef}
            />
          </div>

          {/* Output */}
          <div className={styles.outputContainer}>
            <label className={styles.formLabel}>{t("output")}</label>
            <div className={styles.outputContent}>
              {configuration?.automateSelected?.length > 0 &&
                configuration?.automateSelected?.map((automate, index) => {
                  const filteredAutomates = data.filter(
                    (ele) => automate.type === ele.type
                  );

                  return filteredAutomates.map((ele, indexData) => (
                    <div
                      key={ele.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        position: "relative",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={true}
                        onChange={() => {
                          const automateFilter =
                            configuration?.automateSelected?.filter(
                              (automateSelected, indexAutomate) =>
                                indexAutomate !== index
                            );
                          handleConfigurationChange(
                            "automateSelected",
                            automateFilter
                          );
                        }}
                      />
                      <CardAutomate
                        fullContent={false}
                        type={ele.type}
                        typeContent={typeContent}
                        key={ele.id}
                        name={""}
                        nameTitle={automate.inputValue || t("automationName")}
                        image={ele.image}
                        automationData={automate}
                        isBorders={true}
                        last={
                          index === data.length - 1 &&
                          ele.id === filteredAutomates.slice(-1)[0]?.id
                        }
                        contentTelematel={"contentTelematel"}
                        id={ele.id}
                        prueba="elementoPrueba"
                        labelsNames={automate.labels}
                        actionsVariables={(variable) => {
                          dispatch(setVariables(variable));
                          dispatch(setVariablesSelectedToRenameFiles(variable));
                        }}
                      />
                      <div className={styles.deleteButtonContainer}>
                        <ConectarTablas
                          style={{ width: "18px", height: "18px" }}
                        />
                        <DeleteButton
                          action={() => {
                            setShowDeletePopup(true);
                          }}
                        />
                      </div>
                      {showDeletePopup && (
                        <ConfirmationPopup
                          onClose={() => {
                            const automateFilter =
                              configuration?.automateSelected?.filter(
                                (automateSelected, indexAutomate) =>
                                  indexAutomate !== index
                              );
                            handleConfigurationChange(
                              "automateSelected",
                              automateFilter
                            );
                            setShowDeletePopup(false);
                          }}
                          message={t("areYouSureWantDeleteAutomation")}
                          titleMessage={t("deletAutomation")}
                          handleAccept={() =>
                            dispatch(
                              deleteAutomation({
                                automationId: automate.id,
                                userId: automate.userId,
                              })
                            )
                          }
                          customStyles={{
                            minHeight: "300px",
                            padding: "20px 0px",
                          }}
                          customStylesMessage={{
                            textAlign: "center",
                          }}
                        />
                      )}
                    </div>
                  ));
                })}
            </div>
          </div>
          <CustomAutomationsWrapper
            Icon={<CircuitryIcon />}
            showContent={showContent.info9}
          >
            <div
              className={styles.infoContainerWrapper}
              onClick={() => handleSetShowContent("info9")}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {showContent.info9 && <CircuitryGreen />}
                <div className={styles.infoContainer}>
                  <div>{t("advancedRulesFilters")}</div>
                  <span>{t("configureCriteria")}</span>
                </div>
              </div>
              <GrayChevron
                style={{
                  transform: showContent.info9 ? "rotate(180deg)" : "",
                  transition: "transform 0.3s ease-in-out",
                }}
              />
            </div>
            <div
              className={`${styles.contentContainer} ${
                showContent.info9 ? styles.active : styles.disabled
              }`}
            >
              <RulesFilterAvanced
                handleConfigurationChange={handleConfigurationChange}
                configuration={configuration}
                formAutomateContainerRef={formAutomateContainerRef}
                type={type}
              />
            </div>
          </CustomAutomationsWrapper>
        </div>
      </CustomAutomationsWrapper>
      {showSelectCurrencyPopup && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          symbolSelected={symbolSelected}
          setSymbolSelected={setSymbolSelected}
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
        />
      )}
    </div>
  );
};

export default ConfigDataKey;
