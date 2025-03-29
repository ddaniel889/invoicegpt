import React, { useEffect, useRef, useState } from "react";
import styles from "./selectInfoToProcces.module.css";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import InputComponent from "../../../../InputComponent/InputComponent";
import CheckboxWithText from "../../../../CheckboxWithText/CheckboxWithText";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as ArrowSquare } from "../../../../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as GrayChevron } from "../../../../../assets/grayChevron.svg";
import { ReactComponent as ArrowSquareInGreen } from "../../../../../assets/ArrowSquareInGreen.svg";
import { ReactComponent as WhiteClock } from "../../../../../assets/whiteClock.svg";
import { ReactComponent as ConectarTablas } from "../../../../../assets/ConectarTablas.svg";
import { ReactComponent as SearchWhite } from "../../../../../assets/searchWhite.svg";
import { ReactComponent as CircuitryIcon } from "../../../../../assets/CircuitryIcon.svg";
import { ReactComponent as SearchGreen } from "../../../../../assets/SearchIconGreen.svg";
import { ReactComponent as Imagen } from "../../../../../assets/telematelImage.svg";
import { ReactComponent as Texto } from "../../../../../assets/telematelText.svg";
import { ReactComponent as Fecha } from "../../../../../assets/telematelCalendar.svg";
import { ReactComponent as Archivo } from "../../../../../assets/telematelFile.svg";
import { ReactComponent as Codigo } from "../../../../../assets/telematelCode.svg";
import { ReactComponent as CircuitryGreen } from "../../../../../assets/CircuitryGreen.svg";
import { ReactComponent as Retry } from "../../../../../assets/retry.svg";
import SearchSVG from "../../../svgs/SearchSVG";
import Button from "../../../../Button/Button";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import FiltersLabelOptionsTemplate from "../../FiltersLabelOptionsTemplate/FiltersLabelOptionsTemplate";
import { filter } from "jszip";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import { ifft, log } from "@tensorflow/tfjs";
import { data } from "../../../utils/automatesJson";

import { Currency, Dice1 } from "lucide-react";
import CardAutomate from "../../CardAutomate/CardAutomate";
import RulesFilterAvanced from "./RulesFilterAvanced/RulesFilterAvanced";
import { useDispatch, useSelector } from "react-redux";
import { setVariables } from "../../../../../../../slices/automateSlices";
import { deleteAutomation } from "../../../../../../../actions/automate";
import ConfirmationPopup from "../../../../ConfirmationPopup/ConfirmationPopup";

const mockDataCarrucel = [
  {
    image:
      "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
    name: "Nombre",
    range: "Tú",
    id: 1,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Admin",
    id: 2,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 3,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 4,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 5,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 6,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 7,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 8,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 9,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 10,
  },
  {
    image:
      "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
    name: "Nombre",
    range: "Colaborador",
    id: 11,
  },
];

const mockDataAutomatesKson = data.map((ele, index) => {
  return (
    <CardAutomate
      fullContent={true}
      type={ele.type}
      typeContent={() => console.log("text")}
      key={ele.id}
      name={ele?.automateName}
      nameTitle={ele.inputValue || "Nombre de la automatización"}
      image={ele.image}
      contactType={ele.contactType}
      automationData={""}
      isBorders={true}
      last={index === data.length - 1}
      contentTelematel="contentTelematel"
      id={index}
    />
  );
});

const mockBoxes = [
  { name: "Imagen", icon: <Imagen />, id: "image" },
  { name: "Texto", icon: <Texto />, id: "text" },
  { name: "Fecha", icon: <Fecha />, id: "date" },
  { name: "Archivo", icon: <Archivo />, id: "file" },
  { name: "Código", icon: <Codigo />, id: "code" },
];

const SelectInfoToProcess = ({
  configuration,
  handleConfigurationChange,
  setShowSelectOutputLocation,
  typeContent,
  type,
  formAutomateContainerRef,
}) => {
  const [count, setCount] = useState(0);
  const [labels, setLabels] = useState([]); // Ahora labels contiene toda la información necesaria
  const [editIndex, setEditIndex] = useState(null);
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
  const [images, setImages] = useState(mockDataCarrucel);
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

  const carouselRef = useRef(null);
  const isScrollingRef = useRef(false);
  const { userAutomations } = useSelector((state) => state.automate);

  const handleSelect = (img) => {
    setSelectedImages((prev) => {
      const newSelectedImages = prev.includes(img)
        ? prev.filter((i) => i !== img)
        : [...prev, img];

      handleConfigurationChange("selectedImages", newSelectedImages);

      return newSelectedImages;
    });
  };

  const handleScroll = (event) => {
    if (carouselRef.current) {
      // event.preventDefault();
      carouselRef.current.scrollTo({
        left: carouselRef.current.scrollLeft + event.deltaY,
        behavior: "smooth",
      });
    }
  };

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
              <div>Configura la identificación de datos clave</div>
              <span>Configura los filtros para extraer información clave.</span>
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
            <label className={styles.formLabel}>Seleccionar Ubicacíon</label>
            <InputComponent
              readOnly={true}
              value={configuration?.folderLocation || ""}
              setValue={(value) => {
                handleConfigurationChange("folderLocation", value);
              }}
              textButton="Seleccionar Ubicación"
              placeholder="/Inicio"
              icon={<SearchSVG />}
              action={() => setShowSelectOutputLocation(true)}
              fromImport={"fromImport"}
            />
          </div>

          {/* Concepto */}
          <div>
            <label className={styles.formLabel}>Concepto</label>
            <CustomDropdown
              options={["Factura", "Ordinaria", "Gastos-Otros", "Pendiente"]}
              selectedOption={dataCategoryConcept?.firstSelected || ""}
              height="31px"
              textStyles={{
                fontWeight: 300,
                color: "#1E0045",
                fontSize: "13px",
                marginLeft: "6px",
                userSelect: "none",
              }}
              placeholder="Factura"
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
          </div>
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <CustomDropdown
                options={["Factura", "Ordinaria", "Gastos-Otros", "Pendiente"]}
                selectedOption={dataCategoryConcept?.secondSelected || ""}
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
                    secondSelected: selected,
                  });
                  handleConfigurationChange("dataFacturaConcepto", {
                    ...dataCategoryConcept,
                    secondSelected: selected,
                  });
                }}
                placeholder="Ordinaria"
                optionsSecond={true}
                formAutomateContainerRef={formAutomateContainerRef}
              />
              <CustomDropdown
                options={["Factura", "Ordinaria", "Gastos-Otros", "Pendiente"]}
                selectedOption={dataCategoryConcept?.thirdSelected || ""}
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
                    thirdSelected: selected,
                  });
                  handleConfigurationChange("dataFacturaConcepto", {
                    ...dataCategoryConcept,
                    thirdSelected: selected,
                  });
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
                options={["Factura", "Ordinaria", "Gastos-Otros", "Pendiente"]}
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
                placeholder="Pendiente"
                optionsSecond={true}
                formAutomateContainerRef={formAutomateContainerRef}
              />
            </div>
          </div>

          {/* Seleccionar Automatización */}
          <div>
            <label className={styles.formLabel}>
              Seleccionar Automatización
            </label>
            <CustomDropdown
              options={automateSelected}
              textStyles={{
                fontWeight: 300,
                color: "#1E0045",
                fontSize: "13px",
                marginLeft: "6px",
                userSelect: "none",
              }}
              placeholder="Selecciona uno o varios fliujos"
              contentTelematel={"contentTelematel"}
              customOptions={"toComponent"}
              type={type}
              typeContent={typeContent}
              configuration={configuration}
              handleConfigurationChange={handleConfigurationChange}
              // selectedOption={false}
              /* setSelectedOption={(selected) =>
                    handleConfigurationChange(
                      "facturaConcepto",
                      configuration?.teamProcces?.includes(selected)
                        ? configuration?.teamProcces?.filter(
                            (option) => option !== selected
                          )
                        : [...(configuration?.teamProcces || []), selected]
                    )
                  } */
              formAutomateContainerRef={formAutomateContainerRef}
            />
          </div>

          {/* Output */}
          <div className={styles.outputContainer}>
            <label className={styles.formLabel}>Output</label>
            <div className={styles.outputContent}>
              {configuration.automateSelected?.map((automate, index) => {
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
                      nameTitle={
                        automate.inputValue || "Nombre de la automatización"
                      }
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
                        message="¿Estás seguro de que deseas eliminar esta automatización?"
                        titleMessage="Eliminar Automatización"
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
                  <div>Reglas y filtros avanzados</div>
                  <span>
                    Configura los criterios para extraer información clave
                  </span>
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

export default SelectInfoToProcess;
