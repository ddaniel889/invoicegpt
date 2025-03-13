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
import Button from "../../../../Button/Button";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import FiltersLabelOptionsTemplate from "../../FiltersLabelOptionsTemplate/FiltersLabelOptionsTemplate";
import { filter } from "jszip";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import { ifft, log } from "@tensorflow/tfjs";

import { Currency } from "lucide-react";

const images = [
  "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
  "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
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
        behavior: 'smooth'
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

  const handleTotalAmountFilter = (e, minMax) => {
    const minMaxAmount = {
      ...configuration.totalAmount,
      [minMax]: e.target.value,
    };
    handleConfigurationChange("totalAmount", minMaxAmount);
  };

  const handleSetShowContent = (infoNumber) => {
    setShowContent({ ...showContent, [infoNumber]: !showContent[infoNumber] });
    handleConfigurationChange("showContentSelectInfoToProcess", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  console.log("esto es labels anotado", labels);

  const updateFilterProperty = (
    labelIndex,
    filterIndex,
    propertyName,
    value
  ) => {
    const updatedLabels = [...labels];
    const updatedFilters = [...updatedLabels[labelIndex].filters];
    updatedFilters[filterIndex] = {
      ...updatedFilters[filterIndex],
      [propertyName]: value,
    };
    updatedLabels[labelIndex] = {
      ...updatedLabels[labelIndex],
      filters: updatedFilters,
    };
    setLabels(updatedLabels);
  };

  const getFilterOptions = (label) => {
    return label.conditions.length > 0
      ? label.conditions
      : ["No hay opciones disponibles"];
  };

  const operatorOptions = [
    "=",
    "!=",
    ">",
    "<",
    ">=",
    "<=",
    "between",
    "not between",
    "in",
    "not in",
    "contains",
    "not contains",
    "starts with",
    "ends with",
    "matches regex",
    "before",
    "after",
    "on",
    "between dates",
    "day of week",
    "is null",
    "is not null",
  ];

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
              className={`${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
            >
              <div className={styles.contentInput}>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#1F184B",
                    paddingBottom: "6px",
                    margin: "0px",
                    fontWeight: "500",
                  }}
                >
                  Equipo
                </p>
                <div
                  className={styles.carouselContainer}
                  ref={carouselRef}
                  onMouseEnter={() => (isScrollingRef.current = true)}
                  onMouseLeave={() => (isScrollingRef.current = false)}
                  onWheel={handleScroll}
                >
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className={`${styles.story} ${selectedImages.includes(img + index) ? styles.selected : ""}`}
                      onClick={() => handleSelect(img + index)}
                    >
                      <img
                        src={img}
                        alt={`Story ${index + 1}`}
                        className={styles.image}
                      />
                    </div>
                  ))}
                </div>
                <CustomDropdown
                  options={[
                    "Automatizacion 1",
                    "Automatizacion 2",
                    "Automatizacion 3",
                    "Automatizacion 4",
                  ]}
                  selectedOption={configuration?.teamProcces || []}
                  height="31px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "13px",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  placeholder="Equipo"
                  setSelectedOption={(selected) =>
                    handleConfigurationChange(
                      "teamProcces",
                      configuration?.teamProcces?.includes(selected)
                        ? configuration?.teamProcces?.filter(
                            (option) => option !== selected
                          )
                        : [...(configuration?.teamProcces || []), selected]
                    )
                  }
                />
              </div>
              <div className={styles.formGroup}>
                <div
                  className={styles.dateHeader}
                  style={{ marginTop: "20px" }}
                >
                  <label className={styles.formLabel}>Fecha</label>
                </div>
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
                    Filtrar por período
                  </span>
                </div>
                <div className={styles.dateSelectors}>
                  <CustomDropdown
                    options={["25 DEC 2024"]}
                    selectedOption={configuration?.startDate || []}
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
                        "startDate",
                        configuration?.startDate?.includes(selected)
                          ? configuration?.startDate?.filter(
                              (option) => option !== selected
                            )
                          : [...(configuration?.startDate || []), selected]
                      )
                    }
                    placeholder="Fecha Inicio"
                  />
                  <CustomDropdown
                    options={["25 DEC 2024"]}
                    selectedOption={configuration?.endDate || []}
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
                        "endDate",
                        configuration?.endDate?.includes(selected)
                          ? configuration?.endDate?.filter(
                              (option) => option !== selected
                            )
                          : [...(configuration?.endDate || []), selected]
                      )
                    }
                    placeholder="Fecha Fin"
                  />
                </div>
              </div>
              <div className={styles.checkboxGroups}>
                <CheckboxOption
                  label="Horas Trabajadas"
                  isChecked={checkboxes.horasTrabajadas}
                  onChange={() => toggleCheckbox("horasTrabajadas")}
                />

                <CheckboxOption
                  label="Horas Extras"
                  isChecked={checkboxes.horasExtras}
                  onChange={() => toggleCheckbox("horasExtras")}
                />

                <CheckboxOption
                  label="Días trabajados"
                  isChecked={checkboxes.diasTrabajados}
                  onChange={() => toggleCheckbox("diasTrabajados")}
                />

                <CheckboxOption
                  label="Días laborables"
                  isChecked={checkboxes.diasLaborables}
                  onChange={() => toggleCheckbox("diasLaborables")}
                />

                <CheckboxOption
                  label="Parámetros del contacto"
                  isChecked={checkboxes.parametrosContacto}
                  onChange={() => toggleCheckbox("parametrosContacto")}
                />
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
              <div className={styles.contentInput}>
                {labels?.map((label, index) => (
                  <div key={index}>
                    <div className={styles.titleContentInput}>
                      <div className={styles.labelName}>
                        <input
                          type="text"
                          placeholder="Nombre del Filtro"
                          value={label.name}
                          onChange={(e) => {
                            const updatedLabels = [...labels];
                            updatedLabels[index] = {
                              ...updatedLabels[index],
                              name: e.target.value,
                            };
                            setLabels(updatedLabels);
                          }}
                          disabled={editIndex !== index}
                        />
                      </div>
                      <div className={styles.optionsContentInput}>
                        <Button
                          type="button"
                          action={() => {
                            if (editIndex === index) {
                              handleConfigurationChange("labels", labels);
                              editLabel(null);
                            } else {
                              editLabel(index);
                            }
                          }}
                        >
                          {editIndex === index ? "Guardar" : "Editar"}
                        </Button>
                        <DeleteButton action={() => deleteLabel(index)} />
                      </div>
                    </div>
                    {editIndex === index && (
                      <div className={styles.labelOptions}>
                        <div className={styles.conditionsContainer}>
                          <div className={styles.conditions}>
                            {label.conditions.map((condition, i) => {
                              if (
                                condition === "" &&
                                editConditionIndex === null
                              ) {
                                const updatedLabels = [...labels];
                                updatedLabels[index].conditions.splice(i, 1);
                                setLabels(updatedLabels);
                                return null;
                              }
                              return (
                                <div key={i} className={styles.condition}>
                                  {editIndex === index &&
                                  editConditionIndex === i ? (
                                    <textarea
                                      className={styles.conditionInput}
                                      type="text"
                                      value={condition}
                                      onChange={(e) => {
                                        const updatedLabels = [...labels];
                                        updatedLabels[index].conditions[i] =
                                          e.target.value;
                                        setLabels(updatedLabels);
                                      }}
                                      onBlur={() => setEditConditionIndex(null)}
                                      onKeyDown={(e) => {
                                        if (
                                          e.key === "Enter" ||
                                          e.key === "Escape"
                                        ) {
                                          setEditConditionIndex(null);
                                        }
                                      }}
                                    />
                                  ) : (
                                    <>
                                      <span
                                        onClick={() => setEditConditionIndex(i)}
                                      >
                                        {condition}
                                      </span>
                                      <DeleteButton
                                        action={() => {
                                          const updatedLabels = [...labels];
                                          const newConditions = [
                                            ...updatedLabels[index].conditions,
                                          ];
                                          newConditions.splice(i, 1);
                                          updatedLabels[index] = {
                                            ...updatedLabels[index],
                                            conditions: newConditions,
                                          };
                                          setLabels(updatedLabels);
                                        }}
                                      />
                                    </>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          <input
                            type="text"
                            placeholder="Escribe el prompt para identificar variables"
                            onChange={(e) => {
                              const updatedLabels = labels.map((label, i) => {
                                if (i === index) {
                                  return {
                                    ...label,
                                    newCondition: e.target.value,
                                  };
                                }
                                return label;
                              });
                              setLabels(updatedLabels);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                addCondition(index);
                                setEditConditionIndex(null);
                              }
                            }}
                          />
                          <Button
                            action={() => {
                              // Create a copy of the labels array to modify
                              const updatedLabels = [...labels];
                              // Only proceed if newCondition exists
                              if (updatedLabels[index]?.newCondition) {
                                // Ensure conditions array exists and is an array
                                if (
                                  !Array.isArray(
                                    updatedLabels[index].conditions
                                  )
                                ) {
                                  updatedLabels[index].conditions = [];
                                }
                                // Add the new condition
                                updatedLabels[index].conditions = [
                                  ...updatedLabels[index].conditions,
                                  updatedLabels[index].newCondition,
                                ];
                                updatedLabels[index].newCondition = "";
                                updatedLabels[index].conditionCurrency =
                                  updatedLabels[index].conditions[0];
                                setLabels(updatedLabels);
                              }
                              setEditConditionIndex(null);
                            }}
                            headerStyle={{
                              height: "40px",
                              padding: "13px 11px",
                            }}
                          >
                            {editConditionIndex == null ? (
                              <>
                                <WindMagic /> Generar
                              </>
                            ) : (
                              "Guardar"
                            )}
                          </Button>
                        </div>

                        <div className={styles.filtersLabelOptions}>
                          {label.filters.map((filter, filterIndex) => (
                            <React.Fragment key={`${filter.id}-${filterIndex}`}>
                              {filter.type !== "Condition" ? (
                                <div
                                  className={styles.changeTypeContainerButton}
                                >
                                  <button
                                    className={`${styles.buttonAddFilter} ${filter.type == "AND" && styles.typeFilterBtn}`}
                                    onClick={() => {
                                      const updatedLabels = [...labels];
                                      const updatedFilters = [
                                        ...updatedLabels[index].filters,
                                      ];
                                      updatedFilters[filterIndex] = {
                                        ...updatedFilters[filterIndex],
                                        type: "AND",
                                      };
                                      updatedLabels[index] = {
                                        ...updatedLabels[index],
                                        filters: updatedFilters,
                                      };
                                      setLabels(updatedLabels);
                                    }}
                                  >
                                    AND
                                  </button>
                                  <button
                                    className={`${styles.buttonAddFilter} ${filter.type == "OR" && styles.typeFilterBtn}`}
                                    onClick={() => {
                                      const updatedLabels = [...labels];
                                      const updatedFilters = [
                                        ...updatedLabels[index].filters,
                                      ];
                                      updatedFilters[filterIndex] = {
                                        ...updatedFilters[filterIndex],
                                        type: "OR",
                                      };
                                      updatedLabels[index] = {
                                        ...updatedLabels[index],
                                        filters: updatedFilters,
                                      };
                                      setLabels(updatedLabels);
                                    }}
                                  >
                                    OR
                                  </button>
                                </div>
                              ) : (
                                <p>Condition</p>
                              )}
                              <FiltersLabelOptionsTemplate
                                key={filter.id}
                                conditionCurrency={
                                  filter.conditionCurrency || ""
                                }
                                setConditionCurrency={(value) =>
                                  updateFilterProperty(
                                    index,
                                    filterIndex,
                                    "conditionCurrency",
                                    value
                                  )
                                }
                                conditionOperator={
                                  filter.conditionOperator || ""
                                }
                                setConditionOperator={(value) =>
                                  updateFilterProperty(
                                    index,
                                    filterIndex,
                                    "conditionOperator",
                                    value
                                  )
                                }
                                conditionValue={filter.conditionValue || ""}
                                setConditionValue={(value) =>
                                  updateFilterProperty(
                                    index,
                                    filterIndex,
                                    "conditionValue",
                                    value
                                  )
                                }
                                text={filter.type}
                                optionsFirst={getFilterOptions(label)}
                                optionsSecond={operatorOptions}
                              />
                            </React.Fragment>
                          ))}
                          <button
                            onClick={() => addFilter(editIndex, "AND")}
                            className={styles.buttonAddFilter}
                          >
                            Añadir Condición
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className={styles.buttonsTypeCondition}>
                <Button
                  headerStyle={{
                    height: "40px",
                    padding: "13px 11px",
                  }}
                  action={() => {
                    if (editIndex != null) {
                      handleConfigurationChange("labels", labels);
                      editLabel(null);
                    } else {
                      createNewFilter();
                    }
                  }}
                >
                  {editIndex != null ? "Guardar Filtro" : "Crear Filtro"}
                </Button>
              </div>
            </div>
          </CustomAutomationsWrapper>

          <CustomAutomationsWrapper
            Icon={<WhiteClock />}
            showContent={configuration?.actionFrequency}
          >
            <div className={styles.infoContainerWrapper}>
              <div className={styles.infoContainer}>
                <div>
                  Selecciona la frecuencia del tiempo que se ejecutará la acción
                </div>
                <span>
                  Si no se marca esta opción se ejecutara siempre y de forma
                  inmediata
                </span>
              </div>

              <OptionsSwitchComponent
                border={"none"}
                marginLeft={"auto"}
                isChecked={configuration?.actionFrequency || false}
                setIsChecked={(value) =>
                  handleConfigurationChange("actionFrequency", value)
                }
              />
            </div>
            <div
              className={`${styles.contentContainer} ${configuration?.actionFrequency ? styles.active : styles.disabled}`}
            >
              <CustomDropdown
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
                selectedOption={configuration?.selectedActionFrequency || []}
                height="31px"
                textStyles={{
                  fontWeight: 300,
                  color: "#1E0045",
                  fontSize: "13px",
                  marginLeft: "6px",
                  userSelect: "none",
                }}
                setSelectedOption={(selected) =>
                  handleConfigurationChange("selectedActionFrequency", selected)
                }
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
