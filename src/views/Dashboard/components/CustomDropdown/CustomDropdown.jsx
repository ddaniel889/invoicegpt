import React, { useRef, useState, useEffect } from "react";
import styles from "./CustomDropdown.module.css";
import { useTranslation } from "react-i18next";
import { FaChevronDown } from "react-icons/fa";
import Deletebutton from "../DeleteButton/DeleteButton";
import spanish_flag from "../../assets/spain_flag.svg";
import english_flag from "../../assets/english_flag.svg";
// import { data } from "../../../utils/automatesJson";
import { AutomateDataComponent } from "../../../Dashboard/components/Automate/utils/automatesJson";
import CardAutomate from "../Automate/Components/CardAutomate/CardAutomate";
import { useDispatch, useSelector } from "react-redux";
import { deleteAuth, deleteAutomation } from "../../../../actions/automate";
import {
  setDeleteAuthData,
  setDeleteAuthDrive,
  setSelectedEmailConnection,
} from "../../../../slices/automateSlices";
import FlexApi from "twilio/lib/rest/FlexApi";

const CustomDropdown = ({
  editing = true,
  editable = true,
  options = [],
  optionsLabel = {},
  selectedOption,
  setSelectedOption,
  hasObject,
  emailsDropdown,
  height = "35px",
  borderRadius = "4px",
  placeholder,
  textStyles = {
    fontWeight: 500,
    color: "#3d3c42",
    marginLeft: "6px",
    userSelect: "none",
  },
  multioption,
  customStyles = {},
  customStylesOptions = {},
  stateStripe,
  biggerWidth,
  acceptButton = false,
  contentTelematel,
  scrollDropdown = false,
  heightScroll,
  customOptions,
  CustomDropdownOptionStyles,
  AIModels = false,
  type,
  typeContent,
  optionsSecond,
  configuration,
  handleConfigurationChange,
  deleteSelectedEmail,
  formAutomateContainerRef,
  emailConnectionsId,
  fromHeader,
  icons,
  selectedColor,
  setSelectedColor,
  backgroundColor,
  setIcon,
  father,
  fnUpDateDoc,
  generalStyleFilterSort,
  generalDropdownHeader
}) => {
  const [t] = useTranslation("Preview");
  const data = AutomateDataComponent();
  const dropdownRef = useRef(null);
  const selectorRef = useRef(null);
  const popupRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [markRender, setMarkRender] = useState(false);
  const [selectedAutomations, setSelectedAutomations] = useState([]);
  const [pagination, setPagination] = useState(false)


  
  // console.log('esto es pagination', pagination)
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user.user.id);


  const handleToggle = (e) => {
    if (editable) {
      e.stopPropagation();
      setIsOpen((prev) => !prev);
    }
  };

  const handleOptionClick = (option,index) => {

   fnUpDateDoc && fnUpDateDoc(index) 

    if (fromHeader && option.email) {
      setSelectedOption(option);
      setIsOpen(false);

    } else {
      setSelectedOption(option);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (placeholder === t("selectOneMoreFlows")) {
      const telematel = data.find((ele) => ele.type === placeholder);
      if (telematel) {
        setMarkRender(telematel);
      }
    }
    if(options.includes("100")){setPagination(true)}
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const colorMap = {
    [t("Paid")]: "#009F7A",
    [t("pending")]: "#FF9D00",
    [t("defaulted")]: "#FF5500",
    [t("due")]: "#C5221F",
    [t("voided")]: "#8A0300",
  };
  useEffect(() => {
    if (
      configuration?.automateSelected &&
      JSON.stringify(configuration?.automateSelected) !==
        JSON.stringify(selectedAutomations)
    ) {
      setSelectedAutomations(configuration?.automateSelected);
    }
  }, [configuration?.automateSelected]);

  let content = [];

  if (customOptions) {
    content = options.map((automate, index) => {
      return data
        .filter((ele) => ele.type === automate.type)
        .map((ele) => (
          <CardAutomate
            fullContent={true}
            type={type}
            typeContent={typeContent}
            key={`${automate.id}-${ele.id}`}
            name={ele?.automateName}
            nameTitle={automate.inputValue || t("automationName")}
            image={ele.image}
            automationData={automate}
            isBorders={true}
            last={
              index === data.length - 1 &&
              ele.id ===
                data.filter((e) => e.type === automate.type).slice(-1)[0]?.id
            }
            contentTelematel={contentTelematel || "contentTelematel"}
            id={ele.id}
            prueba="elementoPrueba"
          />
        ));
    });
  }

  // const [selectedColor, setSelectedColor] = useState("#009F7A");

  /* Referencia a la automatización */
  const [popupPosition, setPopupPosition] = useState("bottom");

  const updatePopupPosition = () => {

    if(father === 'automate') setPopupPosition("top");
    if (
      isOpen &&
      selectorRef.current &&
      popupRef.current &&
      formAutomateContainerRef?.current
    ) {
      const selectorRect = selectorRef.current.getBoundingClientRect();
      const popupRect = popupRef.current.getBoundingClientRect();
      const parentRect =
        formAutomateContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calcular espacio disponible considerando los límites del padre
      const spaceBelow = Math.min(
        windowHeight - selectorRect.bottom,
        parentRect.bottom - selectorRect.bottom
      );
      const spaceAbove = Math.min(
        selectorRect.top,
        parentRect.bottom - parentRect.top
      );
      // Determinar la posición del popup
      if(father === 'automate') setPopupPosition("top");
      else if (spaceBelow >= popupRect.height) {
        setPopupPosition("bottom");
      } else if (spaceAbove >= popupRect.height) {
       setPopupPosition("top");
      } else {
        // Si no hay suficiente espacio, priorizar la parte inferior
        setPopupPosition("bottom");
      }
    }
  };
  useEffect(() => {
    if (isOpen) {
      updatePopupPosition();

      // Agregar listeners para resize y scroll
      const handleResize = () => updatePopupPosition();
      const handleScroll = () => updatePopupPosition();

      window.addEventListener("resize", handleResize);

      if (formAutomateContainerRef?.current) {
        formAutomateContainerRef.current.addEventListener(
          "scroll",
          handleScroll
        );
      }
      return () => {
        window.removeEventListener("resize", handleResize);

        if (formAutomateContainerRef?.current) {
          formAutomateContainerRef.current.removeEventListener(
            "scroll",
            handleScroll
          );
        }
      };
    }
  }, [isOpen, formAutomateContainerRef]);
  /* Fin de Referencia a la automatización */

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={ pagination ? `${styles.dropdownContainer} ` : `${styles.dropdownContainer}`}
      style={father === 'automate' ? pagination ? {width:"auto", flex:"none"}: father === 'automate' ? {width:"auto", flex:"none"}: {}: {}}
      ref={dropdownRef}
    >
      <div
        id="selectorRef"
        style={{
          height,
          borderRadius,
          background: backgroundColor || stateStripe && "transparent",
          minWidth: pagination ? "30px" : "100px",
          padding: pagination ? "0px 6px 0px 0px" : "0px 12px",
          ...customStylesOptions,
        }}
          ...generalStyleFilterSort 
        } }
        className={`${emailsDropdown ? styles.emailsFilterSort : styles.filterSort} ${!editable && styles.disabledBtn} ${customStyles}`}
        onClick={(e) => {
          e.stopPropagation();
          if (options.length === 0) return;
          handleToggle(e);
        }}
        ref={selectorRef}
        onBlur={() => setIsOpen(false)}
      >
        <div
          style={{
            ...textStyles,
            color: (stateStripe && selectedColor) || textStyles.colorHeader,
            ...generalDropdownHeader
          }}
          className={styles.dropdownHeader}
        >
          {Array.isArray(selectedOption) && selectedOption.length > 0 ? (
            selectedOption.join(", ")
          ) : Array.isArray(selectedOption) && selectedOption.length === 0 ? (
            placeholder || t("selectAnOption")
          ) : selectedOption == "es" ? (
            <>
              <img src={spanish_flag} />
              Español
            </>
          ) : selectedOption == "en" ? (
            <>
              <img src={english_flag} />
              Inglés
            </>
          ) : (
            (selectedAutomations.length > 0 &&
              selectedAutomations.map((ele, index) => {
                return (
                  <div
                    key={index}
                    style={{
                      backgroundColor: "white",
                      color: "#000000",
                      padding: "5px 10px",
                      borderRadius: "15px",
                      border: "1px solid rgb(196, 196, 196)",
                    }}
                  >
                    {ele.inputValue || t("noName")}
                  </div>
                );
              })) ||
            selectedOption ||
            (content.length <= 0 && customOptions && t("noAutomations")) ||
            (emailsDropdown && options.length <= 0 && t("notAddedYet")) ||
            placeholder ||
            t("selectAnOption")
          )}
        </div>
        {fromHeader && selectedOption ? (
          <button
            className={styles.deleteEmailFormHeader}
            onClick={() => {
              setSelectedOption(null);
              handleConfigurationChange(deleteSelectedEmail || "selectedEmailConnection", null);
            }}
          >
            X
          </button>
        ) : fromHeader && options.length === 0 ? null : (
          editable && (
            <FaChevronDown
              className={styles.chevronIcon}
              color={stateStripe ? selectedColor : generalDropdownHeader ? "black" : "#71717A"}
              style={{
                transform: isOpen ? "rotate(180deg)" : "",
                transition: "transform 0.3s ease-in-out",
                marginLeft: pagination ? "0" : "auto",
              }}
            />
          )
        )}
        {acceptButton && (
          <div className={styles.acceptButton}>{t("acept")}</div>
        )}
      </div>
      {isOpen && editable && (
        <div
          className={
            contentTelematel || customOptions
              ? styles.dropdownOptionsTelematel
              : styles.dropdownOptions
          }
          style={{
            width: biggerWidth ?"150%": pagination ?  "auto" :"",
            top: popupPosition === "bottom" ? "100%" : "auto",
            bottom: popupPosition === "top" ? "100%" : "auto",
            ...customStylesOptions
          }}
          ref={popupRef}
          id="popupRef"
        >
          {multioption
            ? options.map((category, index) => (
              
                <div key={index}>
                  {console.log('esta entrando en el map de la linea 342')}
                  {/* Título de la subcategoría */}
                  <div className={styles.subcategoryTitle}>
                    {category.title}
                  </div>
                  {/* Opciones de la subcategoría */}
                  {category.items.map((item, subIndex) => (
                    <div
                    
                      key={subIndex}
                      style={{
                        color: textStyles.color,
                        fontWeight: textStyles.fontWeight,
                      }}
                      className={`${styles.dropdownOption} `}
                      onClick={() => {
                        setSelectedOption && handleOptionClick(item.value);
                      }}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              ))
            : JSON.stringify(options) ===
                JSON.stringify(["XML", "JSON", "PDF", "PNG", "JPG", "HTML"])
              ? options.map((option, index) => (
                  <div
                    key={index}
                    style={{
                      fontWeight: textStyles.fontWeight,
                      color:
                        option !== "XML" && option !== "JSON"
                          ? "#8e8eb7"
                          : textStyles.color,
                    }}
                    className={
                      option !== "XML" && option !== "JSON"
                        ? styles.dropdownOptionHover
                        : styles.dropdownOption
                    }
                    onClick={() => {
                      if (option === "XML" || option === "JSON") {
                        setSelectedOption &&
                          handleOptionClick(hasObject ? option.value : option);
                          setSelectedColor && setSelectedColor(colorMap[option]);
                          setIcon && setIcon(index)
                      }
                    }}
                  >
                    {console.log('esta entrando en el map de la linea 370')}
                    {hasObject ? (
                      option.label
                    ) : option == "es" ? (
                      <>
                        <img src={spanish_flag} />
                        Español
                      </>
                    ) : option == "en" ? (
                      <>
                        <img src={english_flag} />
                        Inglés
                      </>
                    ) : (
                      <>
                        {option}
                        {/* {icons[index]} */}
                      </>
                    )}
                    {emailsDropdown && (
                      <Deletebutton action={() => console.log("eliminando")} />
                    )}
                  </div>
                ))
              : customOptions
                ? content.map((option, index) => {
                    /* Aqui se renderizan las opciones de la automatización */
                    console.log('esta entrando en el map de la linea 319')
                    return (
                      <div
                        key={index}
                        style={{
                          fontWeight: textStyles.fontWeight,
                          color: stateStripe
                            ? colorMap[option]
                            : textStyles.color,
                          // padding: "0px 0px",
                          backgroundColor: "#ffffff",
                        }}
                        className={styles.dropdownOption}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOption &&
                            handleOptionClick(
                              hasObject ? option.value : option
                            );
                          setSelectedColor && setSelectedColor(colorMap[option]);
                          setIcon && setIcon(index)
                        }}
                      >
                        <input
                          type="checkbox"
                          style={{ marginLeft: "10px" }}
                          checked={selectedAutomations.find(
                            (ele) => ele.id === options[index].id
                          )}
                          onChange={(e) => {
                            e.stopPropagation();
                            setSelectedAutomations((prev) => {
                              const findAutomate = selectedAutomations.find(
                                (ele) => ele.id === options[index].id
                              );
                              if (findAutomate) {
                                const newSelectedAutomations = prev.filter(
                                  (automationId) =>
                                    automationId.id !== options[index].id
                                );
                                handleConfigurationChange(
                                  "automateSelected",
                                  newSelectedAutomations
                                );
                                return newSelectedAutomations;
                              } else {
                                const newSelectedAutomations = [
                                  ...prev,
                                  options[index],
                                ];
                                handleConfigurationChange(
                                  "automateSelected",
                                  newSelectedAutomations
                                );
                                return newSelectedAutomations;
                              }
                            });
                            // if (
                            //   selectedAutomations.includes(options[index].id)
                            // ) {
                            //   setSelectedAutomations((prev) => {
                            //     if (prev.includes(options[index].id)) {
                            //       const newSelectedAutomations = prev.filter(
                            //         (automationId) =>
                            //           automationId !== options[index].id
                            //       );
                            //       handleConfigurationChange(
                            //         "automateSelected",
                            //         newSelectedAutomations
                            //       );
                            //       return newSelectedAutomations;
                            //     } else {
                            //       const newSelectedAutomations = [
                            //         ...prev,
                            //         options[index].id,
                            //       ];
                            //       handleConfigurationChange(
                            //         "automateSelected",
                            //         newSelectedAutomations
                            //       );
                            //       return newSelectedAutomations;
                            //     }
                            //   });
                            //   setAutomateName((prev) => {
                            //     if (prev.includes(options[index].inputValue)) {
                            //       const newSelectedAutomations = prev.filter(
                            //         (automationName) =>
                            //           automationName !==
                            //           options[index].inputValue
                            //       );
                            //       handleConfigurationChange(
                            //         "automateName",
                            //         newSelectedAutomations
                            //       );
                            //       return newSelectedAutomations;
                            //     } else {
                            //       const newSelectedAutomations = [
                            //         ...prev,
                            //         options[index].inputValue,
                            //       ];
                            //       handleConfigurationChange(
                            //         "automateName",
                            //         newSelectedAutomations
                            //       );
                            //       return newSelectedAutomations;
                            //     }
                            //   });
                            // } else {
                            //   setSelectedAutomations([
                            //     ...selectedAutomations,
                            //     options[index].id,
                            //   ]);
                            //   handleConfigurationChange("automateSelected", [
                            //     ...selectedAutomations,
                            //     options[index].id,
                            //   ]);
                            //   setAutomateName([
                            //     ...automateName,
                            //     options[index].inputValue,
                            //   ]);
                            //   handleConfigurationChange("automateName", [
                            //     ...automateName,
                            //     options[index].inputValue,
                            //   ]);
                            // }
                          }}
                        />
                        {option}
                        {/* {icons[index]} */}
                        {emailsDropdown && (
                          <Deletebutton
                            action={() =>
                              dispatch(
                                deleteAutomation({
                                  automationId: options[index].id,
                                  userId: userId,
                                })
                              )
                            }
                          />
                        )}
                      </div>
                    );
                  })
                : options.map((option, index) => {
                  console.log('esta entrando en el map de la linea 566',option == selectedOption )

                    return (
                      <div
                        key={index}
                        style={{
                          fontWeight: textStyles.fontWeight,
                          color: stateStripe
                            ? colorMap[option]
                            : textStyles.color,
                            backgroundColor: pagination && option == selectedOption ? "#e4fff9" :"",
                            width: pagination &&  "auto" 
                        }}
                        // ${AIModels && option !== "GPT4O-Mini" && styles.disabledOptionAI}
                        className={`${styles.dropdownOption} ${CustomDropdownOptionStyles} 
                        `}
                        onClick={() => {
                          if (!AIModels) {                            
                            setSelectedOption &&
                              handleOptionClick(
                                hasObject ? option.value : option,index
                              );
                            setSelectedColor &&
                              setSelectedColor(colorMap[option]);
                              setIcon && setIcon(index)
                              console.log('selecionando opcion',option)
                          } else {
                            setSelectedOption &&
                              AIModels &&
                              // option == "GPT4O-Mini" &&
                              handleOptionClick(
                                hasObject ? option.value : option
                              );
                            setSelectedColor && setSelectedColor(colorMap[option]);
                            setIcon && setIcon(index)
                          }
                        }}
                      >
                        {hasObject ? (
                          <>
                            {option.label}
                            {option?.value}
                          </>
                        ) : option == "es" ? (
                          <>
                            <img src={spanish_flag} />
                            Español
                          </>
                        ) : option == "en" ? (
                          <>
                            <img src={english_flag} />
                            Inglés
                          </>
                        ) : option.email && fromHeader ? (
                          option.email
                        ) : (
                          <>
                            {option}
                            {/* {icons[index]} */}
                          </>
                        )}
                        {emailsDropdown && (
                          <Deletebutton
                            action={(e) => {
                              e.stopPropagation();
                              dispatch(deleteAuth(option._id || option.id));
                              type === "Gmail" &&
                                dispatch(setDeleteAuthData(option._id));
                              type === "Google Drive" &&
                                dispatch(setDeleteAuthDrive(option.id));
                              dispatch(setSelectedEmailConnection(""));
                              handleConfigurationChange(deleteSelectedEmail || "selectedEmailConnection", null);
                              setIsOpen(false);
                              console.log("option 123", option);
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
