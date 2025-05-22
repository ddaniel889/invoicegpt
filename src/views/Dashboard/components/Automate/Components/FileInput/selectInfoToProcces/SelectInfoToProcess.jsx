import React, { useEffect, useRef, useState } from "react";
import styles from "./selectInfoToProcces.module.css";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as ArrowSquare } from "../../../../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as GrayChevron } from "../../../../../assets/grayChevron.svg";
import { ReactComponent as ArrowSquareInGreen } from "../../../../../assets/ArrowSquareInGreen.svg";
import { ReactComponent as WhiteClock } from "../../../../../assets/whiteClock.svg";
import { ReactComponent as GreenClock } from "../../../../../assets/WachtGreen.svg";
import { ReactComponent as CircuitryIcon } from "../../../../../assets/CircuitryIcon.svg";
import { ReactComponent as CircuitryGreen } from "../../../../../assets/CircuitryGreen.svg";
import { ReactComponent as WindMagic } from "../../../../../assets/WindMagic.svg";
import { ReactComponent as Editor } from "../../../../../assets/editor.svg";
import { ReactComponent as Retry } from "../../../../../assets/Retryvetor.svg";
import { ReactComponent as DragDrop } from "../../../../../assets/DragAndDrop3.svg";
import { ReactComponent as IconCamera } from "../../../../../assets/camera-solid.svg";
import Button from "../../../../Button/Button";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import FiltersLabelOptionsTemplate from "../../FiltersLabelOptionsTemplate/FiltersLabelOptionsTemplate";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import { useDispatch, useSelector } from "react-redux";
import { createLabelTitleDescription } from "../../../../../../../actions/automate";
import { setLabelTitleDescription } from "../../../../../../../slices/automateSlices";
import { useTranslation } from "react-i18next";
import AgoDate from "../../../../../../../utils/agoDateUtil";


import { setNotification } from "@src/actions/user";
// import { goFilterAutomate } from "../../../../../../../slices/automateSlices";
// import { getUserFiles } from "../../../../../../../slices/userSlices";
import { goFilterAutomate } from "@src/actions/automate";

const SelectInfoToProcess = ({
  configuration,
  handleConfigurationChange,
  from,
  formAutomateContainerRef,
  type,
}) => {
  const [t] = useTranslation("AutomatesComponent");

  const [fileKeywords, setFileKeywords] = useState([]);
  const [labels, setLabels] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editConditionIndex, setEditConditionIndex] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [description, setDescription] = useState("");
  const [showDescription, setShowDescription] = useState(false);
  const [inputFileKeywords, setInputFileKeywords] = useState("");
  const [inputFileEmails, setInputFileEmails] = useState("");
  const [errorInputFileEmails, setErrorInputFileEmails] = useState("");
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

  const dispatch = useDispatch();
  const { tokenGPT } = useSelector((state) => state.user.user);
  const automate = useSelector((state) => state.automate);
  const MAX_LENGTH = 300;
  const [text, setText] = useState("");
  const textareaRef = useRef(null);
  const [promptIncorrect, setPromptIncorrect] = useState(false)

  // let promptIncorrect = false
  const setPromptIncorrectFunction = () => {
    // console.log('esto es entra en el funcion para prompt incorrectos')
    if (labels[indexLabelToTitleDescription]?.conditions[labels[0]?.conditions?.length - 1]?.description === "Prompt enviado incorrecto") {
      setPromptIncorrect(true)
      labels[indexLabelToTitleDescription]?.conditions.pop()
      setTimeout(() => {
        setPromptIncorrect(false)
      }, 1000)
    }
  }

  // useEffect(() => {
  //   console.log('esto entra en el useeffect para prompt incorrectos')
  //   if (labels[indexLabelToTitleDescription]?.conditions[labels[0]?.conditions?.length - 1] && labels[indexLabelToTitleDescription]?.conditions[labels[0]?.conditions?.length - 1][0]?.description === "Prompt enviado incorrecto") {
  //     labels[indexLabelToTitleDescription]?.conditions.pop()
  //     setPromptIncorrect(true)
  //     setTimeout(() => {
  //       setPromptIncorrect(false)
  //     }, 2000)
  //   }
  // }, [labels])

  // console.log('esto es labels', labels)


  const handleChange = (e, readyValue) => {
    // console.log('esto es handleChange', e)

    let value
    readyValue ? value = e.slice(0, MAX_LENGTH) :
      value = e.target.value.slice(0, MAX_LENGTH);
    setText(value);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [text]);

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
    if (automate.variables?.title) {
      const updatedLabels = labels?.map((filtro, i) => {
        const findVariable = filtro.conditions.find((variable) => {
          return variable.title === automate.variables.title;
        });
        if (!findVariable) {
          return {
            ...filtro,
            conditions: [...filtro.conditions, automate.variables],
          };
        }
        return filtro;
      });
      setLabels(updatedLabels);
    }
  }, [automate.variables]);

  const addFilter = (index, type) => {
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


  const [isLoading, setIsLoading] = useState(false)

  const handleUploadFile = async (location) => {
    try {
      setIsLoading(true)
      // Create file input element
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = ".pdf,.jpg,.jpeg,.png";

      fileInput.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        // alert(1)

        dispatch(setNotification({
          id: 'is-loading',
          type: 'folder',
          text: 'notification #1'
        }));

        // Convert to PNG if needed

        const response = await dispatch(
          goFilterAutomate({
            // userId: user?.id || "randomId",
            file: file,
            // path: location
          })
        );
        // alert(3)
        console.log('response goautomate', response)
        dispatch(setNotification({
          id: 'is-completed',
          type: 'folder',
          text: 'notification #1'
        }));
      };

      fileInput.click();
    } catch (error) {
      console.error("Error in handleUploadFile:", error);
    }
  };

  useEffect(() => {
    // console.log('esto es title description',titleDescription )
    if (titleDescription.title) {
      const updatedLabels = JSON.parse(JSON.stringify(labels));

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
    // console.log('esto es useEffect donde se setea titledescription',automate.labelTitleDescription)
    if (automate.labelTitleDescription.title) {
      setTitleDescription(automate.labelTitleDescription);
      dispatch(setLabelTitleDescription());
    }
    if (automate.labelTitleDescription.length > 0) {
      //  console.log('esto es useEffect en el if de si hay contenido',automate.labelTitleDescription)

      const updatedLabels = JSON.parse(JSON.stringify(labels));

      // console.log('esto es updatedLabels',updatedLabels)
      // console.log('esto es el indexLabelToTitleDescription', indexLabelToTitleDescription)
      // Add the new condition
      if (updatedLabels[indexLabelToTitleDescription]) {
        updatedLabels[indexLabelToTitleDescription].conditions = [
          ...updatedLabels[indexLabelToTitleDescription].conditions,
          ...automate.labelTitleDescription,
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
        setEditConditionIndex(null)
      } 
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
    } else {
      setSelectedCurrency("USD");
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
    } else if (
      configuration?.filesArrayKeyWords?.length === 0 ||
      !configuration?.filesArrayKeyWords
    ) {
      setFileKeywords([]);
    }
  }, [configuration?.filesArrayKeyWords]);

  useEffect(() => {
    if (
      configuration?.filesArrayEmails &&
      JSON.stringify(configuration?.filesArrayEmails) !==
      JSON.stringify(inputFileEmails)
    ) {
      setFileArrayEmails(configuration?.filesArrayEmails);
    } else {
      setFileArrayEmails([]);
    }
  }, [configuration?.filesArrayEmails]);

  useEffect(() => {
    if (
      configuration?.bodyArrayKeyWords &&
      JSON.stringify(configuration?.bodyArrayKeyWords) !==
      JSON.stringify(bodyArrayKeywords)
    ) {
      setBodyArrayKeywords(configuration?.bodyArrayKeyWords);
    } else if (
      configuration?.bodyArrayKeyWords?.length === 0 ||
      !configuration?.bodyArrayKeyWords
    ) {
      setBodyArrayKeywords([]);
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
      : [t("noOptionsAvailable")];
  };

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

  const handleDateChange = (dateString = 1746125310828) => {
    const date = new Date(dateString);
    const now = new Date();

    // Diferencia en segundos
    const diffInSeconds = Math.floor((now - date) / 1000);

    // Diferencia en minutos
    const diffInMinutes = Math.floor(diffInSeconds / 60);

    // Diferencia en horas
    const diffInHours = Math.floor(diffInMinutes / 60);

    // Diferencia en días
    const diffInDays = Math.floor(diffInHours / 24);

    // Diferencia en meses (aproximado)
    const diffInMonths = Math.floor(diffInDays / 30);

    if (diffInSeconds < 60) {
      return "Hace un momento";
    } else if (diffInMinutes < 60) {
      return `Hace ${diffInMinutes} minuto${diffInMinutes !== 1 ? "s" : ""}`;
    } else if (diffInHours < 24) {
      return `Hace ${diffInHours} hora${diffInHours !== 1 ? "s" : ""}`;
    } else if (diffInDays < 30) {
      return `Hace ${diffInDays} día${diffInDays !== 1 ? "s" : ""}`;
    } else if (diffInMonths < 12) {
      return `Hace ${diffInMonths} mes${diffInMonths !== 1 ? "es" : ""}`;
    } else {
      // Formato dd/mm/yyyy para fechas más antiguas
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    }
  };
  console.log('labels', labels[0])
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
                className={`${editIndex === null || editIndex !== index
                  ? styles.labelName
                  : styles.labelNameFromRulesFilter
                  } ${(() => {
                    const conditions = labels[index].conditions || [];
                    const validConditions = conditions.filter(
                      (c) => c.title && c.title.trim() !== ""
                    );
                    return validConditions.length > 0 ? styles.hasTooltip : "";
                  })()
                  }`}
                {...(() => {
                  const conditions = labels[index].conditions || [];

                  // Filtramos condiciones que tengan título no vacío
                  const validConditions = conditions.filter(c => c.title && c.title.trim() !== "");
                  if (validConditions.length === 0) return {}; // No tooltip si no hay títulos válidos

                  const titles = validConditions
                    .slice(0, 4)
                    .map((c) =>
                      c.title.length > 10 ? c.title.slice(0, 10) + "..." : c.title
                    );
                  const extraCount = validConditions.length - 4;
                  // console.log('esto es titles',titles)
                  return {
                    'data-tooltip':
                      extraCount > 0
                        ? `${titles.join("\n")}\n+${extraCount} ${t("moreVariables", {
                          count: extraCount,
                        })}`
                        : titles.join("\n"),
                  };
                })()}


                style={{ display: "flex", alignItems: "center" }}
              >
                {editIndex === null || editIndex !== index ? (
                  <DragDrop />
                ) : null}
                <input

                  type="text"
                  placeholder={t("filterName")}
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
              {label.updateDate && editIndex === null && (
                <div>
                  <AgoDate
                    dateString={
                      label.updateDate
                    } />
                  {/* {handleDateChange(label.updateDate)} */}
                </div>
              )}
              {(editIndex === null || editIndex !== index) && (
                <div className={styles.optionsContentInput}>
                  <Button
                    type="button"
                    action={() => {
                      editLabel(index);
                    }}
                  >
                    {editIndex === index ? t("save") : <Editor />}
                  </Button>
                  <DeleteButton action={() => deleteLabel(index)} />
                </div>
              )}
            </div>
            {editIndex === index && (
              <div className={styles.labelOptions}>
                <div className={styles.wrapper}>
                  <textarea
                    ref={textareaRef}
                    type="text"
                    // value={JSON.stringify(text, null, 2)}
                    value={text}
                    onChange={handleChange}
                    maxLength={MAX_LENGTH}
                    // value={description}
                    // onChange={(e) => setDescription(e.target.value)}
                    className={`${styles.descriptionInput} ${styles.textarea}`}
                    style={{
                      display: showDescription ? "block" : "none",
                    }}
                    placeholder={t("addDescription")}
                    onBlur={() => setShowDescription(false)}
                  // onKeyDown={(e) => {
                  //   if (e.key === "Enter") {
                  //     const updatedLabels = labels.map((label, idx) => {
                  //       if (idx === index) {
                  //         return {
                  //           ...label,
                  //           conditions: label.conditions.map(
                  //             (condition, conditionIdx) => {
                  //               if (conditionIdx === editConditionIndex) {
                  //                 return {
                  //                   ...condition,
                  //                   description: description,
                  //                 };
                  //               }
                  //               return condition;
                  //             }
                  //           ),
                  //         };
                  //       }
                  //       return label;
                  //     });
                  //     setLabels(updatedLabels);
                  //     setShowDescription(false);
                  //     setDescription("");
                  //   }
                  // }}
                  />
                  <div className={styles.counter} style={{
                    display: showDescription ? "block" : "none",
                  }}>
                    {text && text.length}/{MAX_LENGTH}
                  </div>
                </div>

                <div className={styles.conditionsContainer}>
                  <div className={styles.conditions}>
                    {label.conditions.map((condition, i) => {
                      // console.log('esto es contition', condition)
                      if (
                        condition.title === "" &&
                        editConditionIndex === null
                      ) {
                        // console.log('esto es el primer condicional')
                        const updatedLabels = [...labels];
                        updatedLabels[index].conditions.splice(i, 1);
                        setLabels(updatedLabels);
                        return null;
                      }
                      if (
                        condition.description === 'Prompt enviado incorrecto'
                      ) {
                        //  console.log('esto es el segundo condicional')
                        setPromptIncorrectFunction()
                        return null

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
                                  handleChange(labels[index].conditions[i].description, true)
                                  // setDescription(
                                  //   labels[index].conditions[i].description
                                  // ); 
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
                    placeholder={t("typePromptIdentifyVariables")}
                    onChange={(e) => {
                      setInputPrompt(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        if (buttonValue === "Detectar variables") {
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



                  {inputPrompt.split(" ").length >= 3 &&
                    inputPrompt.split(" ")[2] !== "" ? (
                    <div className={styles.buttonsAddFilter}>
                      <Button
                        action={async () => {
                          if (buttonValue === "Detectar variables") {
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
                          t("save")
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
                        <Retry /> {t("retry")}
                      </button>
                    </div>
                  ) : (
                    <div className={styles.buttonsCameraContainer}>

                      <div
                        onClick={(e) =>{ handleUploadFile(e)
                          setIndexLabelToTitleDescription(index);}
                        }

                      >
                        <IconCamera />
                      </div>
                    </div>
                  )}

                </div>

                <div className={styles.filtersLabelOptions}>
                  {promptIncorrect &&
                    <div style={{ margin: "-5% 0% 0% 40%", position: "absolute" }} ><span>{t("IncorrectPromptSent")}</span></div>
                  }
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
                        placeholder1={
                          getFilterOptions(label)[0] !==
                            "No hay opciones disponibles"
                            ? t("selectAnOption")
                            : t("filtersNeededBeAdded")
                        }
                      />
                    </React.Fragment>
                  ))}
                  <div className={styles.buttonsAddFilter}>
                    <button
                      onClick={() => addFilter(editIndex, "AND")}
                      className={styles.buttonAddFilter}
                    >
                      {t("addCondition")}
                    </button>
                    <button
                      onClick={() => {
                        const updateLabels = [...labels];
                        updateLabels[editIndex].updateDate = new Date();
                        handleConfigurationChange("labels", updateLabels);
                        editLabel(null);
                      }}
                      className={styles.buttonAplyFilter}
                    >
                      {t("applyFilter")}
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
        {t("add")}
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
            {showContent.info1 && <ArrowSquareInGreen />}
            <div className={styles.infoContainer}>
              <div>{t("selectInfoToProcess")}</div>
              <span>{t("connectTelematelData")}</span>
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
          {/* <CustomAutomationsWrapper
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
                  <div>{t("configureKeyDataIdentification")}</div>
                  <span>{t("configureFiltersToExtractKey")}</span>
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
              {type !== "Google Drive" &&
                type !== "One Drive" &&
                type !== "WhatsApp" && (
                  <div className={styles.contentInput}>
                    <p
                      className={styles.titleContentInput}
                      style={{ marginBottom: "0px" }}
                    >
                      {t("senders")}
                    </p>
                    <div className={styles.keywordContainer}>
                      {fileArrayEmails.map((keyword, index) => (
                        <div className={styles.keyword} key={index}>
                          {keyword}
                          <DeleteButton
                            action={() => {
                              setFileArrayEmails((prevKeywords) =>
                                prevKeywords.filter((_, i) => i !== index)
                              );
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    {!configuration?.allRemitentes && (
                      <InputComponent
                        value={inputFileEmails}
                        setValue={(value) => setInputFileEmails(value)}
                        placeholder={"example@email.com"}
                        typeInput="text"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            const keywords = e.target.value;
                            if (emailRegex.test(keywords)) {
                              setFileArrayEmails((prevKeywords) => {
                                const newKeywords = [...prevKeywords, keywords];
                                handleConfigurationChange(
                                  "filesArrayEmails",
                                  newKeywords
                                );
                                return newKeywords;
                              });
                              setInputFileEmails("");
                              setErrorInputFileEmails("");
                            } else if (keywords === "") {
                              setErrorInputFileEmails(
                                t("pleaseEnterEmailAddress")
                              );
                            } else {
                              setErrorInputFileEmails(
                                t("enterValidEmailAddress")
                              );
                            }
                          }
                        }}
                      />
                    )}
                    {errorInputFileEmails && (
                      <WrongAlert
                        message={errorInputFileEmails}
                        customCss={{ marginTop: "4px" }}
                      />
                    )}
                    <CheckboxWithText
                      marginTop="10px"
                      color="#10A37F"
                      state={configuration?.allRemitentes || false}
                      setState={(value) => {
                        console.log("value checked", value);
                        handleConfigurationChange("allRemitentes", value);
                      }}
                      text={t("includeAllSenders")}
                    />
                  </div>
                )}

              {type === "WhatsApp" && (
                <div className={styles.contentInput}>
                  <p
                    className={styles.titleContentInput}
                    style={{ marginBottom: "0px" }}
                  >
                    {t("contact")}
                  </p>
                  <div className={styles.keywordContainer}>
                    {fileArrayEmails.map((keyword, index) => (
                      <div className={styles.keyword} key={index}>
                        {keyword}
                        <DeleteButton
                          action={() => {
                            setFileArrayEmails((prevKeywords) =>
                              prevKeywords.filter((_, i) => i !== index)
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  {!configuration?.allRemitentes && (
                    <InputComponent
                      value={inputFileEmails}
                      setValue={(value) => setInputFileEmails(value)}
                      placeholder={t("nameAndNumber")}
                      typeInput="text"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const keywords = e.target.value;
                          if (keywords) {
                            setFileArrayEmails((prevKeywords) => {
                              const newKeywords = [...prevKeywords, keywords];
                              handleConfigurationChange(
                                "filesArrayEmails",
                                newKeywords
                              );
                              return newKeywords;
                            });
                            setInputFileEmails("");
                            setErrorInputFileEmails("");
                          } else if (keywords === "") {
                            setErrorInputFileEmails(
                              t("pleaseEnterEmailAddress")
                            );
                          } else {
                            setErrorInputFileEmails(
                              t("enterValidEmailAddress")
                            );
                          }
                        }
                      }}
                    />
                  )}
                  {errorInputFileEmails && (
                    <WrongAlert
                      message={errorInputFileEmails}
                      customCss={{ marginTop: "4px" }}
                    />
                  )}
                  <CheckboxWithText
                    marginTop="10px"
                    color="#10A37F"
                    state={configuration?.allRemitentes || false}
                    setState={(value) => {
                      console.log("value checked", value);
                      handleConfigurationChange("allRemitentes", value);
                    }}
                    text={t("includeAllSenders")}
                  />
                </div>
              )}

              {(type === "Google Drive" || type === "One Drive") && (
                <div className={styles.contentInput}>
                  <p
                    className={styles.titleContentInput}
                    style={{ marginBottom: "0px" }}
                  >
                    {type === "Google Drive" || type === "One Drive"
                      ? t("path")
                      : t("senders")}
                  </p>
                  <div className={styles.keywordContainer}>
                    {fileArrayEmails.map((keyword, index) => (
                      <div className={styles.keyword} key={index}>
                        {keyword}
                        <DeleteButton
                          action={() => {
                            setFileArrayEmails((prevKeywords) =>
                              prevKeywords.filter((_, i) => i !== index)
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  {!configuration?.allRemitentes && (
                    <div className={styles.inputContainer}>
                      <input
                        value={inputFileEmails}
                        onChange={(e) => setInputFileEmails(e.target.value)}
                        placeholder="example/path"
                        type="text"
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === "Enter") {
                            const keywords = e.target.value;
                            if (keywords) {
                              setFileArrayEmails((prevKeywords) => {
                                const newKeywords = [...prevKeywords, keywords];
                                handleConfigurationChange(
                                  "filesArrayEmails",
                                  newKeywords
                                );
                                return newKeywords;
                              });
                              setInputFileEmails("");
                              setErrorInputFileEmails("");
                            } else if (keywords === "") {
                              setErrorInputFileEmails(
                                t("pleaseEnterEmailAddress")
                              );
                            } else {
                              setErrorInputFileEmails(
                                t("enterValidEmailAddress")
                              );
                            }
                          }
                        }}
                        className={styles.inputPath}
                      />
                    </div>
                  )}
                  {errorInputFileEmails && (
                    <WrongAlert
                      message={errorInputFileEmails}
                      customCss={{ marginTop: "4px" }}
                    />
                  )}
                  <CheckboxWithText
                    marginTop="10px"
                    color="#10A37F"
                    state={configuration?.allRemitentes || false}
                    setState={(value) => {
                      console.log("value checked", value);
                      handleConfigurationChange("allRemitentes", value);
                    }}
                    text={t("includeAllSenders")}
                  />
                </div>
              )}

              {type !== "WhatsApp" && (
                <div className={styles.contentInput}>
                  <p className={styles.titleContentInput}>
                    {type === "Google Drive" || type === "One Drive"
                      ? t("nameFiles")
                      : t("subjectContains")}
                  </p>
                  <div className={styles.keywordContainer}>
                    {fileKeywords.map((keyword, index) => (
                      <div className={styles.keyword} key={index}>
                        {keyword}
                        <DeleteButton
                          action={() => {
                            setFileKeywords((prevKeywords) => {
                              const newKeywords = prevKeywords.filter(
                                (_, i) => i !== index
                              );
                              handleConfigurationChange(
                                "filesArrayKeyWords",
                                newKeywords
                              );
                              return newKeywords;
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <InputComponent
                    value={inputFileKeywords}
                    setValue={(value) => setInputFileKeywords(value)}
                    placeholder={t("keywordsseparatedByCommas")}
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
                    text={t("exactMatch")}
                  />
                </div>
              )}

              {type !== "Google Drive" && (
                <div className={styles.contentInput}>
                  <p className={styles.titleContentInput}>
                    {t("bodyContains")}
                  </p>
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
                    placeholder={t("keywordsseparatedByCommas")}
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
                    text={t("exactMatch")}
                  />
                </div>
              )}

              <div className={styles.contentInput}>
                <p
                  className={styles.titleContentInput}
                  style={{ marginBottom: "6px" }}
                >
                  {t("attachmentType")}
                </p>

                {!configuration?.allowAllFileTypes && (
                  <>
                    <CustomDropdown
                      options={["XML", "JSON", "PDF", "PNG", "JPG", "HTML"]}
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
                    {configuration?.selectedFileTypes &&
                      configuration?.selectedFileTypes.length > 0 && (
                        <div className={styles.cardTypesContainer}>
                          {(configuration?.selectedFileTypes || []).map(
                            (type) => (
                              <div className={styles.singleTypeCard} key={type}>
                                <span>{type}</span>
                                <DeleteButton
                                  action={() =>
                                    handleConfigurationChange(
                                      "selectedFileTypes",
                                      (
                                        configuration?.selectedFileTypes || []
                                      ).filter((option) => option !== type)
                                    )
                                  }
                                ></DeleteButton>
                              </div>
                            )
                          )}
                        </div>
                      )}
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

                      value ? ["XML", "JSON", "PDF", "PNG", "JPG", "HTML"] : []
                    );
                  }}
                  text={t("allowAllAttachmentTypes")}
                />
              </div>

              <>
                <p
                  className={styles.titleContentInput}
                  style={{ marginBottom: "6px" }}
                >
                  {t("shippingDates")}
                </p>
                <CheckboxWithText
                  marginTop="10px"
                  color="#10A37F"
                  state={configuration?.filterByPeriod || false}
                  setState={(value) =>
                    handleConfigurationChange("filterByPeriod", value)
                  }
                  text={t("filterByPeriod")}
                />
                {configuration?.filterByPeriod ? (
                  <span className={styles.quantityContainer}>
                    <span />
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
                            justifyContent: "center",
                            padding: "0 10px",
                            margin: 0,
                          }}
                        >
                          {startDate ? startDate : t("from")}
                        </label>
                        <input
                          ref={startDateInputRef}
                          id="startDate"
                          type="date"
                          onChange={(e) => {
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
                          justifyContent: "center",
                          padding: "0 10px",
                          margin: 0,
                        }}
                      >
                        {endDate ? endDate : t("until")}
                      </label>
                      <input
                        ref={endDateInputRef}
                        id="endDate"
                        type="date"
                        min={startDate}
                        onChange={(e) => {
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
                ) : (
                  <CustomDropdown
                    options={[
                      t("1Day"),
                      t("2Days"),
                      t("3Days"),
                      t("4Days"),
                      t("5Days"),
                    ]}
                    selectedOption={configuration?.date}
                    height="31px"
                    textStyles={{
                      fontWeight: 300,
                      color: "#1E0045",
                      fontSize: "13px",
                      marginLeft: "6px",
                      userSelect: "none",
                    }}
                    setSelectedOption={(selected) =>
                      handleConfigurationChange("date", selected)
                    }
                    formAutomateContainerRef={formAutomateContainerRef}
                  />
                )}
              </>
            </div>
          </CustomAutomationsWrapper> */}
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
              className={`${styles.contentContainer} ${showContent.info9 ? styles.active : styles.disabled
                }`}
            >
              {toTelematelAndOthers("Generar")}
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
                  <div>{t("selectFrequencyActionExecuted")}</div>
                  <span>{t("ifThisOptionNotChecked")}</span>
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
                  t("default"),
                  t("30Minutes"),
                  t("1Hour"),
                  t("6Hour"),
                  t("12Hour"),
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
