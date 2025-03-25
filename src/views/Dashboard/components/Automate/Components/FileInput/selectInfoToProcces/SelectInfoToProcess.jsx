import React, { useEffect, useState } from "react";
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

const SelectInfoToProcess = ({
  configuration,
  handleConfigurationChange,
  from,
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

  useEffect(() => {
    if (
      configuration?.showContentSelectInfoToProcess &&
      JSON.stringify(configuration?.showContentSelectInfoToProcess) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentSelectInfoToProcess);
    }
  }, [configuration?.showContentSelectInfoToProcess]);

  const addCondition = (index) => {
    if (labels[index].newCondition.title) {
      const updatedLabels = [...labels];
      updatedLabels[index].conditions.push(updatedLabels[index].newCondition);
      updatedLabels[index].newCondition = {
        title: "",
        description: "",
      };
      updatedLabels[index].conditionCurrency = labels[index].conditions[0];
      setLabels(updatedLabels);
    }
  };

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
        conditions: [],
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

  useEffect(() => {
    if (
      configuration?.filesArrayKeyWords &&
      JSON.stringify(configuration?.filesArrayKeyWords) !==
        JSON.stringify(fileKeywords)
    ) {
      setFileKeywords(configuration?.filesArrayKeyWords);
    }
  }, [configuration?.filesArrayKeyWords]);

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

  const toTelematelAndOthers = (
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
                <DragDrop />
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
                      const updatedLabels = labels.map((label, i) => {
                        if (i === index) {
                          return {
                            ...label,
                            newCondition: {
                              ...label.newCondition,
                              title: e.target.value,
                            },
                          };
                        }
                        return label;
                      });
                      setLabels(updatedLabels);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const updatedLabels = [...labels];
                        // Only proceed if newCondition exists
                        if (updatedLabels[index]?.newCondition.title) {
                          // Ensure conditions array exists and is an array
                          if (!Array.isArray(updatedLabels[index].conditions)) {
                            updatedLabels[index].conditions = [];
                          }
                          // Add the new condition
                          updatedLabels[index].conditions = [
                            ...updatedLabels[index].conditions,
                            updatedLabels[index].newCondition,
                          ];
                          updatedLabels[index].newCondition = {
                            title: "",
                            description: "",
                          };
                          updatedLabels[index].conditionCurrency =
                            updatedLabels[index].conditions[0];
                          setLabels(updatedLabels);
                        }
                        setEditConditionIndex(null);
                      }
                    }}
                    value={label.newCondition.title}
                  />
                  <div className={styles.buttonsAddFilter}>
                    <Button
                      action={() => {
                        // Create a copy of the labels array to modify
                        const updatedLabels = [...labels];
                        // Only proceed if newCondition exists
                        if (updatedLabels[index]?.newCondition.title) {
                          // Ensure conditions array exists and is an array
                          if (!Array.isArray(updatedLabels[index].conditions)) {
                            updatedLabels[index].conditions = [];
                          }
                          // Add the new condition
                          updatedLabels[index].conditions = [
                            ...updatedLabels[index].conditions,
                            updatedLabels[index].newCondition,
                          ];
                          updatedLabels[index].newCondition = {
                            title: "",
                            description: "",
                          };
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
                          <WindMagic /> Detectar variables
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
                        optionsSecond={operatorOptions}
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
      {!from ? (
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
      )}
    </>
  );

  if (from === "RulesFilterAvanced") {
    return toTelematelAndOthers;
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
                  <SearchWhite stroke="#10A37F" style={{ color: "#10A37F" }} />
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
              <div className={styles.contentInput}>
                <p className={styles.titleContentInput}>
                  Título del archivo Contiene
                </p>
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
                  text="Match exacto"
                />
              </div>

              <div className={styles.contentInput}>
                <p className={styles.titleContentInput}>Tipos de Archivo</p>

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
                  text="Incluir todos los tipos de archivos"

                  //     configuration?.selectedFileTypes?.includes(selected)
                  //       ? configuration?.selectedFileTypes?.filter(
                  //           (option) => option !== selected
                  //         )
                  //       : [
                  //           ...(configuration?.selectedFileTypes || []),
                  //           selected,
                  //         ]
                  //   )
                  // }
                />
                {!configuration?.allowAllFileTypes && (
                  <>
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
                    />
                  </>
                )}
              </div>
              <p className={styles.titleContentInput}>
                Filtro de Importe Total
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
                {showContent.info9 && <CircuitryIcon stroke="#10A37F" />}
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
                        <DragDrop />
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
                                        if (
                                          conditionIdx === editConditionIndex
                                        ) {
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
                                  {editIndex === index &&
                                  editConditionIndex === i ? (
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
                                                  conditions:
                                                    label.conditions.map(
                                                      (
                                                        condition,
                                                        conditionIndex
                                                      ) => {
                                                        if (
                                                          conditionIndex === i
                                                        ) {
                                                          return {
                                                            ...condition,
                                                            title:
                                                              e.target.value,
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
                                        onClick={() => {
                                          setEditConditionIndex(i);
                                          setShowDescription(true);
                                          setDescription(
                                            labels[index].conditions[i]
                                              .description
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
                              const updatedLabels = labels.map((label, i) => {
                                if (i === index) {
                                  return {
                                    ...label,
                                    newCondition: {
                                      ...label.newCondition,
                                      title: e.target.value,
                                    },
                                  };
                                }
                                return label;
                              });
                              setLabels(updatedLabels);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                const updatedLabels = [...labels];
                                // Only proceed if newCondition exists
                                if (updatedLabels[index]?.newCondition.title) {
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
                                  updatedLabels[index].newCondition = {
                                    title: "",
                                    description: "",
                                  };
                                  updatedLabels[index].conditionCurrency =
                                    updatedLabels[index].conditions[0];
                                  setLabels(updatedLabels);
                                }
                                setEditConditionIndex(null);
                              }
                            }}
                            value={label.newCondition.title}
                          />
                          <div className={styles.buttonsAddFilter}>
                            <Button
                              action={() => {
                                // Create a copy of the labels array to modify
                                const updatedLabels = [...labels];
                                // Only proceed if newCondition exists
                                if (updatedLabels[index]?.newCondition.title) {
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
                                  updatedLabels[index].newCondition = {
                                    title: "",
                                    description: "",
                                  };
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
                                  <WindMagic /> Detectar variables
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
                                <p></p>
                              )}
                              <FiltersLabelOptionsTemplate
                                key={filter.id}
                                conditionCurrency={
                                  filter.conditionCurrency.title || ""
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
                                optionsSecond={"carrusel"}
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
              {!from ? (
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
              )}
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
                  <WhiteClock stroke="#10A37F" style={{ color: "#10A37F" }} />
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
