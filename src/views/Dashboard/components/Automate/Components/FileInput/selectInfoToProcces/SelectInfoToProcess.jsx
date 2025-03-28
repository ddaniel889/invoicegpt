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
import { ReactComponent as GreenClock } from "../../../../../assets/WachtGreen.svg";
import { ReactComponent as GrayArrow } from "../../../../../assets/arrowDownBold.svg";
import { ReactComponent as SearchWhite } from "../../../../../assets/searchWhite.svg";
import { ReactComponent as SearchGreen } from "../../../../../assets/SearchIconGreen.svg";
import { ReactComponent as CircuitryIcon } from "../../../../../assets/CircuitryIcon.svg";
import { ReactComponent as CircuitryGreen } from "../../../../../assets/CircuitryGreen.svg";
import { ReactComponent as WindMagic } from "../../../../../assets/WindMagic.svg";
import { ReactComponent as Editor } from "../../../../../assets/editor.svg";
import { ReactComponent as Retry } from "../../../../../assets/Retryvetor.svg";
import { ReactComponent as DragDrop } from "../../../../../assets/DragAndDrop3.svg";
import Button from "../../../../Button/Button";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import FiltersLabelOptionsTemplate from "../../FiltersLabelOptionsTemplate/FiltersLabelOptionsTemplate";
import { filter } from "jszip";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import { ifft, log } from "@tensorflow/tfjs";

import { Currency } from "lucide-react";
import CarouselSelector from "./CarouselSelector";
import { useDispatch, useSelector } from "react-redux";
import { createLabelTitleDescription } from "../../../../../../../actions/automate";
import { setLabelTitleDescription } from "../../../../../../../slices/automateSlices";

const SelectInfoToProcess = ({
  configuration,
  handleConfigurationChange,
  from,
  formAutomateContainerRef,
}) => {
  const [count, setCount] = useState(0);
  const [fileKeywords, setFileKeywords] = useState([]);
  const [labels, setLabels] = useState([]); // Ahora labels contiene toda la información necesaria
  const [editIndex, setEditIndex] = useState(null);
  const [editConditionIndex, setEditConditionIndex] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [description, setDescription] = useState("");
  const [showDescription, setShowDescription] = useState(false);
  const [inputFileKeywords, setInputFileKeywords] = useState("");
  const [inputFileEmails, setInputFileEmails] = useState("");
  const [fileArrayEmails, setFileArrayEmails] = useState([]);
  const [bodyArrayKeywords, setBodyArrayKeywords] = useState([]);
  const [inputBodyKeywords, setInputBodyKeywords] = useState("");
  const [inputPrompt, setInputPrompt] = useState("");
  const [indexLabelToTitleDescription, setIndexLabelToTitleDescription] =
    useState(null);
  const [titleDescription, setTitleDescription] = useState({
    title: "",
    description: "",
    value: "",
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
  // const [totalAmount, setTotalAmount] = useState({
  //   min: 0,
  //   max: 0,
  // });

  const dispatch = useDispatch();
  const { tokenGPT } = useSelector((state) => state.user.user);
  const automate = useSelector((state) => state.automate);

  console.log("automate ==>", automate);

  useEffect(() => {
    if (
      configuration?.showContentSelectInfoToProcess &&
      JSON.stringify(configuration?.showContentSelectInfoToProcess) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentSelectInfoToProcess);
    }
  }, [configuration?.showContentSelectInfoToProcess]);

  // const addCondition = (index) => {
  //   if (labels[index].newCondition.title) {
  //     const updatedLabels = [...labels];
  //     updatedLabels[index].conditions.push(updatedLabels[index].newCondition);
  //     updatedLabels[index].newCondition = {
  //       title: "",
  //       description: "",
  //     };
  //     updatedLabels[index].conditionCurrency = labels[index].conditions[0];
  //     setLabels(updatedLabels);
  //   }
  // };

  const addFilter = (index, type) => {
    console.log("entro en addFilter ==>", labels, index, type);
    setLabels((prev) => {
      // Realiza una copia profunda del array y sus objetos
      const newLabels = prev.map((label, idx) => {
        if (idx === index) {
          // Copia el objeto y modifica la propiedad deseada
          return {
            ...label,
            filters: [
              ...label.filters,
              {
                id: Date.now(),
                conditionCurrency: {
                  title: "",
                  description: "",
                },
                conditionOperator: "",
                conditionValue: "",
                type,
              },
            ],
          };
        }
        return label;
      });

      return newLabels;
    });
  };

  const createNewFilter = () => {
    const updatedLabels = [
      ...labels,
      {
        name: "",
        conditions: [
          {
            title: "",
            description: "",
          },
        ],
        newCondition: {
          title: "",
          description: "",
        },
        filters: [
          {
            id: Date.now(),
            // conditionCurrency: type === "AND" ? "provider" : "title",
            // conditionOperator: type === "AND" ? "=" : "CONTAINS",
            conditionCurrency: {
              title: "",
              description: "",
            },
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
    console.log("entro en editLabel ==>", index);
    setEditIndex(index);
  };

  useEffect(() => {
    if (titleDescription.title) {
      const updatedLabels = [...labels];
      console.log("indexLabelToTitleDescription", indexLabelToTitleDescription);

      // Add the new condition
      updatedLabels[indexLabelToTitleDescription].conditions = [
        ...updatedLabels[indexLabelToTitleDescription].conditions,
        titleDescription,
      ];

      updatedLabels[indexLabelToTitleDescription].conditionCurrency =
        updatedLabels[indexLabelToTitleDescription].conditions[0];
      setLabels(updatedLabels);
      setTitleDescription({
        title: "",
        description: "",
        value: "",
      });
      setInputPrompt("");
      setEditConditionIndex(null);
    }
  }, [titleDescription]);

  useEffect(() => {
    if (automate.labelTitleDescription.title) {
      setTitleDescription(automate.labelTitleDescription);
      dispatch(setLabelTitleDescription());
    }
  }, [automate.labelTitleDescription]);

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
      console.log("entro en useEffect ==>", configuration?.labels);
      setLabels(configuration?.labels);
    }
  }, [configuration?.labels]);

  useEffect(() => {
    if (
      configuration?.filesArrayKeyWords &&
      JSON.stringify(configuration?.filesArrayKeyWords) !==
        JSON.stringify(fileKeywords)
    ) {
      setFileKeywords(configuration?.filesArrayKeyWords);
    }
  }, [configuration?.filesArrayKeyWords]);

  useEffect(() => {
    if (
      configuration?.filesArrayEmails &&
      JSON.stringify(configuration?.filesArrayEmails) !==
        JSON.stringify(inputFileEmails)
    ) {
      setFileArrayEmails(configuration?.filesArrayEmails);
    }
  }, [configuration?.filesArrayEmails]);

  useEffect(() => {
    if (
      configuration?.bodyArrayKeyWords &&
      JSON.stringify(configuration?.bodyArrayKeyWords) !==
        JSON.stringify(bodyArrayKeywords)
    ) {
      setBodyArrayKeywords(configuration?.bodyArrayKeyWords);
    }
  }, [configuration?.bodyArrayKeyWords]);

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
    if (propertyName === "conditionCurrency") {
      const updatedLabels = [...labels];
      const updatedFilters = [...updatedLabels[labelIndex].filters];
      updatedFilters[filterIndex] = {
        ...updatedFilters[filterIndex],
        [propertyName]: {
          ...updatedFilters[filterIndex][propertyName],
          title: value,
        },
      };
      updatedLabels[labelIndex] = {
        ...updatedLabels[labelIndex],
        filters: updatedFilters,
      };
      setLabels(updatedLabels);
    } else {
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
    }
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

  console.log("editIndex ==>", editIndex);
  const [draggedItem, setDraggedItem] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.target.classList.add(styles.dragging);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove(styles.dragging);
    setDraggedItem(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === targetIndex) return;

    const updatedLabels = [...labels];
    const [reorderedItem] = updatedLabels.splice(draggedItem, 1);
    updatedLabels.splice(targetIndex, 0, reorderedItem);

    setLabels(updatedLabels);
    setDraggedItem(null);
  };

  /* Start Date */
  const [startDate, setStartDate] = useState("");
  const startDateInputRef = useRef(null);
  const [showStartDate, setShowStartDate] = useState(false);
  const handleLabelClickStartDate = () => {
    if (startDateInputRef.current) {
      startDateInputRef.current.showPicker(); // Abre el selector de fecha
    }
  };

  /* End Date */
  const [endDate, setEndDate] = useState("");
  const endDateInputRef = useRef(null);
  const [showEndDate, setShowEndDate] = useState(false);
  const handleLabelClickEndDate = () => {
    if (endDateInputRef.current) {
      endDateInputRef.current.showPicker(); // Abre el selector de fecha
    }
  };

  const toTelematelAndOthers = (buttonValue) => (
    <>
      <div className={styles.contentInput}>
        {labels?.map((label, index) => (
          <div
            key={index}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className={`${draggedItem === index ? styles.beingDragged : ""}`}
          >
            <div
              className={
                editIndex === null || editIndex !== index
                  ? styles.titleContentInput
                  : styles.titleContentInputFromRulesFilter
              }
            >
              <div
                className={
                  editIndex === null || editIndex !== index
                    ? styles.labelName
                    : styles.labelNameFromRulesFilter
                }
                style={{ display: "flex", alignItems: "center" }}
              >
                {editIndex === null || editIndex !== index ? (
                  <DragDrop />
                ) : null}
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
              {(editIndex === null || editIndex !== index) && (
                <div className={styles.optionsContentInput}>
                  <Button
                    type="button"
                    action={() => {
                      editLabel(index);
                    }}
                  >
                    {editIndex === index ? "Guardar" : <Editor />}
                  </Button>
                  <DeleteButton action={() => deleteLabel(index)} />
                  {/* {from && (
                    <button className={styles.saveFilterButton}>
                      Save Filter
                    </button>
                  )} */}
                </div>
              )}
            </div>
            {editIndex === index && (
              <div className={styles.labelOptions}>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={styles.descriptionInput}
                  style={{
                    display: showDescription ? "block" : "none",
                  }}
                  placeholder="Añade una descripción"
                  onBlur={() => setShowDescription(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const updatedLabels = labels.map((label, idx) => {
                        if (idx === index) {
                          return {
                            ...label,
                            conditions: label.conditions.map(
                              (condition, conditionIdx) => {
                                if (conditionIdx === editConditionIndex) {
                                  return {
                                    ...condition,
                                    description: description,
                                  };
                                }
                                return condition;
                              }
                            ),
                          };
                        }
                        return label;
                      });
                      setLabels(updatedLabels);
                      setShowDescription(false);
                      setDescription("");
                    }
                  }}
                />
                <div className={styles.conditionsContainer}>
                  <div className={styles.conditions}>
                    {label.conditions.map((condition, i) => {
                      if (
                        condition.title === "" &&
                        editConditionIndex === null
                      ) {
                        const updatedLabels = [...labels];
                        updatedLabels[index].conditions.splice(i, 1);
                        setLabels(updatedLabels);
                        return null;
                      }
                      return (
                        <div key={i} className={styles.condition}>
                          {editIndex === index && editConditionIndex === i ? (
                            <textarea
                              key={i}
                              className={styles.conditionInput}
                              type="text"
                              value={condition.title}
                              onChange={(e) => {
                                setLabels((prevLabels) => {
                                  // Realiza una copia profunda del array y sus objetos
                                  const updatedLabels = prevLabels.map(
                                    (label, idx) => {
                                      if (idx === index) {
                                        // Copia el objeto y modifica la propiedad deseada
                                        return {
                                          ...label,
                                          conditions: label.conditions.map(
                                            (condition, conditionIndex) => {
                                              if (conditionIndex === i) {
                                                return {
                                                  ...condition,
                                                  title: e.target.value,
                                                }; // Modifica solo el elemento necesario
                                              }
                                              return condition;
                                            }
                                          ),
                                        };
                                      }
                                      return label;
                                    }
                                  );

                                  return updatedLabels;
                                });
                              }}
                              onBlur={() => setEditConditionIndex(null)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === "Escape") {
                                  setEditConditionIndex(null);
                                }
                              }}
                            />
                          ) : (
                            <>
                              <span
                                onClick={() => {
                                  setEditConditionIndex(i);
                                  setShowDescription(true);
                                  setDescription(
                                    labels[index].conditions[i].description
                                  );
                                }}
                              >
                                {condition.title}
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
                      setInputPrompt(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        if (buttonValue === "Detectar variables") {
                          console.log("entro en onKeyDown ==>", labels);
                          const updatedLabels = labels?.map((label, i) => {
                            if (i === index) {
                              return {
                                ...label,
                                conditions: [
                                  ...label.conditions,
                                  {
                                    description: "",
                                    title: inputPrompt,
                                  },
                                ],
                              };
                            }
                            return label;
                          });
                          setLabels(updatedLabels);
                          setEditConditionIndex(null);
                          setInputPrompt("");
                        } else {
                          setIndexLabelToTitleDescription(index);
                          dispatch(
                            createLabelTitleDescription({
                              prompt: inputPrompt,
                              token: tokenGPT,
                            })
                          );
                        }
                      }
                    }}
                    value={inputPrompt}
                  />
                  <div className={styles.buttonsAddFilter}>
                    <Button
                      action={async () => {
                        if (buttonValue === "Detectar variables") {
                          console.log("entro en onKeyDown ==>", labels);
                          const updatedLabels = labels?.map((label, i) => {
                            if (i === index) {
                              return {
                                ...label,
                                conditions: [
                                  ...label.conditions,
                                  {
                                    description: "",
                                    title: inputPrompt,
                                  },
                                ],
                              };
                            }
                            return label;
                          });
                          setLabels(updatedLabels);
                          setEditConditionIndex(null);
                          setInputPrompt("");
                        } else {
                          setIndexLabelToTitleDescription(index);
                          dispatch(
                            createLabelTitleDescription({
                              prompt: inputPrompt,
                              token: tokenGPT,
                            })
                          );
                        }
                      }}
                      headerStyle={{
                        height: "40px",
                        padding: "13px 11px",
                        width: "110px",
                      }}
                    >
                      {editConditionIndex == null ? (
                        <>
                          {automate.loading ? (
                            <>
                              <span className={styles.loaderGenerar}></span>
                            </>
                          ) : (
                            <>
                              {buttonValue} <WindMagic />
                            </>
                          )}
                        </>
                      ) : (
                        "Guardar"
                      )}
                    </Button>
                    <button
                      className={styles.buttonRetry}
                      onClick={() => {
                        const updatedLabels = [...labels];
                        updatedLabels[index].newCondition = {
                          title: "",
                          description: "",
                        };
                        setLabels(updatedLabels);
                      }}
                    >
                      <Retry /> Retry
                    </button>
                  </div>
                </div>

                <div className={styles.filtersLabelOptions}>
                  {label.filters.map((filter, filterIndex) => (
                    <React.Fragment key={`${filter.id}-${filterIndex}`}>
                      {filter.type !== "Condition" ? (
                        <div className={styles.changeTypeContainerButton}>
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
                        <p></p>
                      )}
                      <FiltersLabelOptionsTemplate
                        key={filter.id}
                        conditionCurrency={filter.conditionCurrency.title || ""}
                        setConditionCurrency={(value) =>
                          updateFilterProperty(
                            index,
                            filterIndex,
                            "conditionCurrency",
                            value
                          )
                        }
                        conditionOperator={filter.conditionOperator || ""}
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
                        optionsSecond={"carrusel"}
                        formAutomateContainerRef={formAutomateContainerRef}
                      />
                    </React.Fragment>
                  ))}
                  <div className={styles.buttonsAddFilter}>
                    <button
                      onClick={() => addFilter(editIndex, "AND")}
                      className={styles.buttonAddFilter}
                    >
                      Añadir Condición
                    </button>
                    <button
                      onClick={() => {
                        handleConfigurationChange("labels", labels);
                        editLabel(null);
                      }}
                      className={styles.buttonAplyFilter}
                    >
                      Aplicar filtro
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => {
          // if (editIndex != null) {
          // handleConfigurationChange("labels", labels);
          // editLabel(null);
          // } else {
          createNewFilter();
          // }
        }}
        className={styles.buttonsTypeConditionAbsolute}
      >
        Añadir variable
      </button>
    </>
  );

  if (from === "RulesFilterAvanced") {
    return toTelematelAndOthers("Detectar variables");
  }

  return (
    <div>
      {" "}
      <CustomAutomationsWrapper
        Icon={<ArrowSquare />}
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
              width: "100%",
            }}
          >
            {showContent.info1 && <ArrowSquare stroke="#10A37F" />}
            <div className={styles.infoContainer}>
              <div>Selecciona la información a procesar</div>
              <span>
                Conecta la fuente de datos de Telematel que FacuraGPT procesará.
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
          <CustomAutomationsWrapper
            Icon={<SearchWhite />}
            showContent={showContent.info8}
          >
            <div
              className={styles.infoContainerWrapper}
              onClick={() => handleSetShowContent("info8")}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                }}
              >
                {showContent.info8 && (
                  <SearchGreen stroke="#10A37F" style={{ color: "#10A37F" }} />
                )}
                <div className={styles.infoContainer}>
                  <div>Configura la identificación de datos clave</div>
                  <span>
                    Configura los filtros para extraer información clave.
                  </span>
                </div>
              </div>
              <GrayChevron
                style={{
                  transform: showContent.info8 ? "rotate(180deg)" : "",
                  transition: "transform 0.3s ease-in-out",
                }}
              />
            </div>
            <div
              className={`${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
            >
              {/* Remitentes */}
              <div className={styles.contentInput}>
                <p
                  className={styles.titleContentInput}
                  style={{ marginBottom: "6px" }}
                >
                  Remitentes
                </p>
                <InputComponent
                  value={inputFileEmails}
                  setValue={(value) => setInputFileEmails(value)}
                  placeholder="example@email.com"
                  typeInput="text"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      // hay que verificar si el valor es un email
                      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                      const keywords = e.target.value;
                      console.log("newKeywords 123 ==>", keywords);
                      if (emailRegex.test(keywords)) {
                        setFileArrayEmails((prevKeywords) => {
                          console.log("prevKeywords 123 ==>", prevKeywords);
                          const newKeywords = [...prevKeywords, keywords];
                          handleConfigurationChange(
                            "filesArrayEmails",
                            newKeywords
                          );
                          return newKeywords;
                        });
                        setInputFileEmails("");
                      }
                    }
                  }}
                  options={fileArrayEmails}
                  fromRemitentes="remitentes"
                  action={(index) => {
                    setFileArrayEmails((prevKeywords) =>
                      prevKeywords.filter((_, i) => i !== index)
                    );
                  }}
                />
                <CheckboxWithText
                  marginTop="10px"
                  color="#10A37F"
                  state={configuration?.allRemitentes || false}
                  setState={(value) =>
                    handleConfigurationChange("allRemitentes", value)
                  }
                  text="Incluir todos los remitentes"
                />
              </div>

              {/* Asunto Contiene */}
              <div className={styles.contentInput}>
                <p className={styles.titleContentInput}>Asunto Contiene</p>
                <div className={styles.keywordContainer}>
                  {fileKeywords.map((keyword, index) => (
                    <div className={styles.keyword} key={index}>
                      {keyword}
                      <DeleteButton
                        action={() => {
                          setFileKeywords((prevKeywords) =>
                            prevKeywords.filter((_, i) => i !== index)
                          );
                        }}
                      />
                    </div>
                  ))}
                </div>
                <InputComponent
                  value={inputFileKeywords}
                  setValue={(value) => setInputFileKeywords(value)}
                  placeholder="Palabras clave separadas por coma"
                  typeInput="text"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const keywords = e.target.value
                        .split(",")
                        .map((keyword) => keyword.trim())
                        .filter((keyword) => keyword !== "");
                      setFileKeywords((prevKeywords) => {
                        const newKeywords = [...prevKeywords, ...keywords];
                        handleConfigurationChange(
                          "filesArrayKeyWords",
                          newKeywords
                        );
                        return newKeywords;
                      });
                      setInputFileKeywords("");
                    }
                  }}
                />
                <CheckboxWithText
                  marginTop="10px"
                  color="#10A37F"
                  state={configuration?.filesExactMatch || false}
                  setState={(value) =>
                    handleConfigurationChange("filesExactMatch", value)
                  }
                  text="Coincidencia exacta"
                />
              </div>

              {/* Body Contiene */}
              <div className={styles.contentInput}>
                <p className={styles.titleContentInput}>Body Contiene</p>
                <div className={styles.keywordContainer}>
                  {bodyArrayKeywords.map((keyword, index) => (
                    <div className={styles.keyword} key={index}>
                      {keyword}
                      <DeleteButton
                        action={() => {
                          setBodyArrayKeywords((prevKeywords) =>
                            prevKeywords.filter((_, i) => i !== index)
                          );
                        }}
                      />
                    </div>
                  ))}
                </div>
                <InputComponent
                  value={inputBodyKeywords}
                  setValue={(value) => setInputBodyKeywords(value)}
                  placeholder="Palabras clave separadas por coma"
                  typeInput="text"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const keywords = e.target.value
                        .split(",")
                        .map((keyword) => keyword.trim())
                        .filter((keyword) => keyword !== "");
                      setBodyArrayKeywords((prevKeywords) => {
                        const newKeywords = [...prevKeywords, ...keywords];
                        handleConfigurationChange(
                          "bodyArrayKeyWords",
                          newKeywords
                        );
                        return newKeywords;
                      });
                      setInputBodyKeywords("");
                    }
                  }}
                />
                <CheckboxWithText
                  marginTop="10px"
                  color="#10A37F"
                  state={configuration?.bodyCoincidenceExact || false}
                  setState={(value) =>
                    handleConfigurationChange("bodyCoincidenceExact", value)
                  }
                  text="Coincidencia exacta"
                />
              </div>

              {/* Filtro de Importe Total */}
              <p
                className={styles.titleContentInput}
                style={{ marginBottom: "6px" }}
              >
                Filtrar por Cantidad Total
                <div className={styles.currencyContainer}>
                  <div
                    className={styles.currencyDropdownButton}
                    onClick={() => setShowSelectCurrencyPopup(true)}
                  >
                    <span style={{ textTransform: "uppercase" }}>
                      {selectedCurrency}
                    </span>
                    <GrayArrow
                      className={styles.chevronIcon}
                      color="#71717A"
                      size={12}
                    />
                  </div>
                </div>
              </p>
              <span className={styles.quantityContainer}>
                <div className={styles.quantityContent}>
                  <span>Min</span>
                  <input
                    type="number"
                    placeholder="-"
                    onChange={(e) => handleTotalAmountFilter(e, "min")}
                    value={configuration?.totalAmount?.min}
                  />
                  {symbolSelected}
                </div>
                <p>-</p>
                <div className={styles.quantityContent}>
                  <span>Max</span>
                  <input
                    type="number"
                    placeholder="-"
                    onChange={(e) => handleTotalAmountFilter(e, "max")}
                    value={configuration?.totalAmount?.max}
                  />
                  {symbolSelected}
                </div>
              </span>

              {/* Tipos de Archivos */}
              <div className={styles.contentInput}>
                <p
                  className={styles.titleContentInput}
                  style={{ marginBottom: "6px" }}
                >
                  Attatchment Type
                </p>

                {!configuration?.allowAllFileTypes && (
                  <>
                    <CustomDropdown
                      options={["PDF", "PNG", "JPG", "XML", "JSON", "HTML"]}
                      selectedOption={configuration?.selectedFileTypes || []}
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
                          "selectedFileTypes",
                          configuration?.selectedFileTypes?.includes(selected)
                            ? configuration?.selectedFileTypes?.filter(
                                (option) => option !== selected
                              )
                            : [
                                ...(configuration?.selectedFileTypes || []),
                                selected,
                              ]
                        )
                      }
                      formAutomateContainerRef={formAutomateContainerRef}
                    />
                    <div className={styles.cardTypesContainer}>
                      {(configuration?.selectedFileTypes || []).map((type) => (
                        <div className={styles.singleTypeCard} key={type}>
                          <span>{type}</span>
                          <DeleteButton
                            action={() =>
                              handleConfigurationChange(
                                "selectedFileTypes",
                                (configuration?.selectedFileTypes || []).filter(
                                  (option) => option !== type
                                )
                              )
                            }
                          ></DeleteButton>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                <CheckboxWithText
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
                />
              </div>

              {/* Fechas de envio */}
              <>
                <p
                  className={styles.titleContentInput}
                  style={{ marginBottom: "6px" }}
                >
                  Fechas de envío
                </p>
                <CheckboxWithText
                  marginTop="10px"
                  color="#10A37F"
                  state={configuration?.filterByPeriod || false}
                  setState={(value) =>
                    handleConfigurationChange("filterByPeriod", value)
                  }
                  text="Filtrar por periodo"
                />
                <span className={styles.quantityContainer}>
                  <div className={styles.quantityContent}>
                    <div
                      className={styles.quantityContent}
                      style={{ position: "relative" }}
                      onClick={() => setShowStartDate(!showStartDate)}
                    >
                      <label
                        onClick={handleLabelClickStartDate}
                        style={{
                          cursor: "pointer",
                          width: "100%",
                          background: "#f4f4f4",
                          height: "35px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0 10px",
                        }}
                      >
                        {startDate ? startDate : "Desde"}
                        {/* <GrayChevron
                          style={{
                            transform: showStartDate
                              ? "rotate(180deg)"
                              : "",
                            transition: "transform 0.3s ease-in-out",
                          }}
                        /> */}
                      </label>
                      <input
                        ref={startDateInputRef}
                        id="startDate"
                        type="date"
                        onChange={(e) => {
                          console.log("startDate", e.target.value);
                          setStartDate(e.target.value);
                          handleConfigurationChange(
                            "startDate",
                            e.target.value
                          );
                        }}
                        value={startDate}
                        style={{
                          position: "absolute",
                          top: "100%", // Coloca el popup debajo del label
                          left: "0",
                          width: "1px", // Lo hace prácticamente invisible
                          height: "1px",
                          opacity: 0,
                          pointerEvents: "none", // Evita que interfiera con otros elementos
                        }}
                      />
                    </div>
                  </div>
                  <div
                    className={styles.quantityContent}
                    style={{ position: "relative" }}
                    onClick={() => setShowEndDate(!showEndDate)}
                  >
                    <label
                      onClick={handleLabelClickEndDate}
                      style={{
                        cursor: "pointer",
                        width: "100%",
                        background: "#f4f4f4",
                        height: "35px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 10px",
                      }}
                    >
                      {endDate ? endDate : "Hasta"}
                      {/* <GrayChevron
                        style={{
                          transform: showEndDate ? "rotate(180deg)" : "",
                          transition: "transform 0.3s ease-in-out",
                        }}
                      /> */}
                    </label>
                    <input
                      ref={endDateInputRef}
                      id="endDate"
                      type="date"
                      onChange={(e) => {
                        console.log("endDate", e.target.value);
                        setEndDate(e.target.value);
                        handleConfigurationChange("endDate", e.target.value);
                      }}
                      value={endDate}
                      style={{
                        position: "absolute",
                        top: "100%", // Coloca el popup debajo del label
                        left: "0",
                        width: "1px", // Lo hace prácticamente invisible
                        height: "1px",
                        opacity: 0,
                        pointerEvents: "none", // Evita que interfiera con otros elementos
                      }}
                      onBlur={() => setShowEndDate(false)}
                    />
                  </div>
                </span>
              </>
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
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
              {/* Labels y filtros */}
              {toTelematelAndOthers("Generar")}
              {/* {!from ? (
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
              ) : (
                <button
                  onClick={() => {
                    // if (editIndex != null) {
                    // handleConfigurationChange("labels", labels);
                    // editLabel(null);
                    // } else {
                    createNewFilter();
                    // }
                  }}
                  className={styles.buttonsTypeConditionAbsolute}
                >
                  Añadir variable
                </button>
              )} */}
            </div>
          </CustomAutomationsWrapper>

          <CustomAutomationsWrapper
            Icon={<WhiteClock />}
            showContent={configuration?.actionFrequency}
          >
            <div className={styles.infoContainerWrapper}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {configuration?.actionFrequency && (
                  <GreenClock stroke="#10A37F" style={{ color: "#10A37F" }} />
                )}
                <div className={styles.infoContainer}>
                  <div>
                    Selecciona la frecuencia del tiempo que se ejecutará la
                    acción
                  </div>
                  <span>
                    Si no se marca esta opción se ejecutara siempre y de forma
                    inmediata
                  </span>
                </div>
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
