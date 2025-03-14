import React, { useEffect, useRef, useState } from "react";
import styles from "./selectInfoToProcces.module.css";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import InputComponent from "../../../../InputComponent/InputComponent";
import CheckboxWithText from "../../../../CheckboxWithText/CheckboxWithText";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as ArrowSquare } from "../../../../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as GrayChevron } from "../../../../../assets/grayChevron.svg";
import { ReactComponent as WhiteFolder } from "../../../../../assets/whiteFolder.svg";
import { ReactComponent as WhiteClock } from "../../../../../assets/whiteClock.svg";
import { ReactComponent as GrayArrow } from "../../../../../assets/arrowDownBold.svg";
import { ReactComponent as SearchWhite } from "../../../../../assets/searchWhite.svg";
import { ReactComponent as CircuitryIcon } from "../../../../../assets/CircuitryIcon.svg";
import { ReactComponent as WindMagic } from "../../../../../assets/WindMagic.svg";
import { ReactComponent as Imagen } from "../../../../../assets/telematelImage.svg";
import { ReactComponent as Texto } from "../../../../../assets/telematelText.svg";
import { ReactComponent as Fecha } from "../../../../../assets/telematelCalendar.svg";
import { ReactComponent as Archivo } from "../../../../../assets/telematelFile.svg";
import { ReactComponent as Codigo } from "../../../../../assets/telematelCode.svg";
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

const mockDataCarrucel = [
  {
    image:
      "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
    name: "Nombre",
    range: "Tú",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Admin",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
  },
  {
    image:
      "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
    name: "Nombre",
    range: "Colaborador",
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
    />
  );
});

const mockBoxes = [
  { name: "Imagen", icon: <Imagen /> },
  { name: "Texto", icon: <Texto /> },
  { name: "Fecha", icon: <Fecha /> },
  { name: "Archivo", icon: <Archivo /> },
  { name: "Código", icon: <Codigo /> },
];

const CheckboxOption = ({ label, isChecked, onChange }) => {
  console.log("isChecked ==>", isChecked);
  return (
    <div className={styles.checkboxOption}>
      <input
        type="checkbox"
        className={`${styles.checkboxInput} ${isChecked ? `${styles.checkboxChecked}` : ""}`}
        checked={isChecked}
        onChange={onChange}
      />
      <input type="checkbox" className={styles.checkboxInput} />
      <span className={styles.checkboxLabel}>{label}</span>
    </div>
  );
};

const SelectInfoToProcess = ({ configuration, handleConfigurationChange }) => {
  const [count, setCount] = useState(0);
  const [fileKeywords, setFileKeywords] = useState([]);
  const [labels, setLabels] = useState([]); // Ahora labels contiene toda la información necesaria
  const [editIndex, setEditIndex] = useState(null);
  const [editConditionIndex, setEditConditionIndex] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [images, setImages] = useState(mockDataCarrucel);
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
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
  const [totalAmount, setTotalAmount] = useState({
    min: 0,
    max: 0,
  });
  const [collapsed, setCollapsed] = useState(false);
  const [filtroFechas, setFiltroFechas] = useState(true);
  const [checkboxes, setCheckboxes] = useState({
    horasTrabajadas: true,
    horasExtras: true,
    diasTrabajados: true,
    diasLaborables: true,
    parametrosContacto: true,
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [filterName, setFilterName] = useState("");
  const [promptInput, setPromptInput] = useState("");
  const [conditions, setConditions] = useState([
    { id: 1, prompt: "Condición 1", selected: true },
    { id: 2, prompt: "Condición 2", selected: true },
    { id: 3, prompt: "Condición 3", selected: true },
    { id: 4, prompt: "Condición 4", selected: true },
  ]);
  const toggleCondition = (id) => {
    setConditions(
      conditions.map((condition) =>
        condition.id === id
          ? { ...condition, selected: !condition.selected }
          : condition
      )
    );
  };
  const handleDetectVariables = () => {
    console.log("Detecting variables from prompt:", promptInput);
  };
  const handleRetry = () => {
    console.log("Retrying...");
  };

  const carouselRef = useRef(null);
  const isScrollingRef = useRef(false);

  const handleSelect = (img) => {
    setSelectedImages((prev) =>
      prev.includes(img) ? prev.filter((i) => i !== img) : [...prev, img]
    );
  };

  const handleScroll = (event) => {
    if (carouselRef.current) {
      event.preventDefault();
      carouselRef.current.scrollTo({
        left: carouselRef.current.scrollLeft + event.deltaY,
        behavior: "smooth",
      });
    }
  };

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

  // const toggleCollapse = () => {
  //   setCollapsed(!collapsed);
  // };

  const toggleFiltroFechas = () => {
    setFiltroFechas(!filtroFechas);
  };

  const toggleCheckbox = (name) => {
    setCheckboxes((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  useEffect(() => {
    if (
      configuration.showContentSelectInfoToProcess &&
      JSON.stringify(configuration.showContentSelectInfoToProcess) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration.showContentSelectInfoToProcess);
    }
  }, [configuration.showContentSelectInfoToProcess]);

  const addCondition = (index) => {
    if (labels[index].newCondition) {
      const updatedLabels = [...labels];
      updatedLabels[index].conditions.push(updatedLabels[index].newCondition);
      updatedLabels[index].newCondition = "";
      updatedLabels[index].conditionCurrency = labels[index].conditions[0];
      setLabels(updatedLabels);
    }
  };

  const addFilter = (index, type) => {
    const updatedLabels = [...labels];
    updatedLabels[index].filters.push({
      id: Date.now(),
      // conditionCurrency: type === "AND" ? "provider" : "title",
      // conditionOperator: type === "AND" ? "=" : "CONTAINS",
      conditionCurrency: "",
      conditionOperator: "",
      conditionValue: "",
      type,
    });
    setLabels(updatedLabels);
  };

  const updateFilter = (labelIndex, filterId, key, value) => {
    const updatedLabels = [...labels];
    updatedLabels[labelIndex].filters = updatedLabels[labelIndex].filters.map(
      (filter) =>
        filter.id === filterId ? { ...filter, [key]: value } : filter
    );
    setLabels(updatedLabels);
  };

  const createNewFilter = () => {
    const updatedLabels = [
      ...labels,
      {
        name: "",
        conditions: [],
        newCondition: "",
        filters: [
          {
            id: Date.now(),
            // conditionCurrency: type === "AND" ? "provider" : "title",
            // conditionOperator: type === "AND" ? "=" : "CONTAINS",
            conditionCurrency: "",
            conditionOperator: "CONTAINS",
            conditionValue: "",
            type: "Condition",
          },
        ],
      },
    ];
    console.log("createNewFilter", updatedLabels);

    setLabels(updatedLabels);
  };

  const deleteLabel = (index) => {
    const updatedLabels = labels.filter((_, i) => i !== index);
    setLabels(updatedLabels);
    handleConfigurationChange("labels", updatedLabels);
    setEditIndex(null);
  };

  const editLabel = (index) => {
    setEditIndex(index);
  };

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
      configuration.labels &&
      JSON.stringify(configuration.labels) !== JSON.stringify(labels)
    ) {
      setLabels(configuration.labels);
    }
  }, [configuration.labels]);

  console.log("configuration ==>", configuration);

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
        Icon={<ArrowSquare />}
        showContent={showContent.info1}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() => handleSetShowContent("info1")}
        >
          <GrayChevron />
          <div className={styles.infoContainer}>
            <div>Selecciona la información a procesar</div>
            <span>
              Conecta la fuente de datos de Telematel que FacuraGPT procesará.
            </span>
          </div>
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info1 ? styles.active : styles.disabled}`}
        >
          <CustomAutomationsWrapper
            Icon={<SearchWhite />}
            showContent={showContent.info8}
          >
            <div
              className={styles.infoContainerWrapper}
              onClick={() => handleSetShowContent("info8")}
            >
              <GrayChevron />
              <div className={styles.infoContainer}>
                <div>Configura la identificación de datos clave</div>
                <span>
                  Configura los filtros para extraer información clave.
                </span>
              </div>
            </div>
            <div
              className={` ${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
              style={{
                gap: "20px",
                display: showContent.info8 ? "flex" : "none",
                flexDirection: "column",
              }}
            >
              {/* Check Box Equipo */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Equipo</label>
                <div className={styles.dateFilterOption}>
                  <input
                    type="checkbox"
                    className={styles.checkboxInput}
                    checked={!filtroFechas}
                    onChange={toggleFiltroFechas}
                  />
                  <input
                    type="checkbox"
                    className={`${styles.checkboxInput} ${filtroFechas ? `${styles.checkboxChecked}` : ""}`}
                    checked={filtroFechas}
                    onChange={toggleFiltroFechas}
                  />
                  <span className={styles.checkboxLabel}>
                    Seleecionar todos
                  </span>
                </div>
              </div>

              {/* Carrucel de colaborador */}
              <div
                className={styles.carouselContainer}
                ref={carouselRef}
                onMouseEnter={() => (isScrollingRef.current = true)}
                onMouseLeave={() => (isScrollingRef.current = false)}
                onWheel={handleScroll}
              >
                {images.map((ele, index) => (
                  <div>
                    <div
                      key={index}
                      className={`${styles.story} ${selectedImages.includes(ele.image + index) ? styles.selected : ""}`}
                      onClick={() => handleSelect(ele.image + index)}
                    >
                      <img
                        src={ele.image}
                        alt={`Story ${index + 1}`}
                        className={styles.image}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        fontSize: "10px",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        {ele.name}
                      </span>
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        {ele.range}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Seleccionar ubicacion */}
              <div>
                <label className={styles.formLabel}>
                  Seleccionar Ubicacíon
                </label>
                <InputComponent
                  readOnly={true}
                  value={configuration?.folderLocation || ""}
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

              {/* Concepto */}
              <div>
                <label className={styles.formLabel}>Concepto</label>
                <CustomDropdown
                  options={["Factura 1", "Factura 2", "Factura 3", "Factura 4"]}
                  selectedOption={configuration?.facturaConcepto || []}
                  height="31px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "13px",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  placeholder="Factura"
                  setSelectedOption={(selected) =>
                    handleConfigurationChange(
                      "facturaConcepto",
                      configuration?.teamProcces?.includes(selected)
                        ? configuration?.teamProcces?.filter(
                            (option) => option !== selected
                          )
                        : [...(configuration?.teamProcces || []), selected]
                    )
                  }
                />
              </div>

              {/* Seleccionar Automatización */}
              <div>
                <label className={styles.formLabel}>
                  Seleccionar Automatización
                </label>
                <CustomDropdown
                  options={mockDataAutomatesKson}
                  height="65px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "13px",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  placeholder="Telematel"
                  contentTelematel={"contentTelematel"}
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
                />
              </div>

              {/* Output */}
              <div>
                <label className={styles.formLabel}>Output</label>
                <div
                  style={{
                    display: "flex",
                    width: "100%",
                    justifyContent: "space-between",
                    gap: "5px",
                  }}
                >
                  {mockBoxes.map((ele, index) => {
                    console.log(ele);

                    return (
                      <div
                        key={index}
                        style={{
                          background: "#f3f3f3",
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          padding: "10px",
                          flexDirection: "column",
                          borderRadius: "10px",
                        }}
                      >
                        <div
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          {ele.icon}
                          <label>{ele.name}</label>
                        </div>
                        <div>
                          <input type="checkbox" />
                          <input type="checkbox" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CustomAutomationsWrapper>
          <CustomAutomationsWrapper
            Icon={<CircuitryIcon />}
            showContent={showContent.info9}
          >
            <div
              className={styles.infoContainerWrapper}
              onClick={() => handleSetShowContent("info9")}
            >
              <GrayChevron />
              <div className={styles.infoContainer}>
                <div>Reglas y filtros avanzados</div>
                <span>
                  Configura los criterios para extraer información clave
                </span>
              </div>
            </div>
            <div
              className={`${styles.contentContainer} ${
                showContent.info9 ? styles.active : styles.disabled
              }`}
            >
              <RulesFilterAvanced />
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
