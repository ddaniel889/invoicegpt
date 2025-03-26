import React, { useRef, useState, useEffect } from "react";
import styles from "./CustomDropdown.module.css";
import { useTranslation } from "react-i18next";
import { FaChevronDown } from "react-icons/fa";
import Deletebutton from "../DeleteButton/DeleteButton";
import spanish_flag from "../../assets/spain_flag.svg";
import english_flag from "../../assets/english_flag.svg";
// import { data } from "../../../utils/automatesJson";
import { data } from "../../../Dashboard/components/Automate/utils/automatesJson";
import CardAutomate from "../Automate/Components/CardAutomate/CardAutomate";
import { useDispatch, useSelector } from "react-redux";
import { deleteAutomation } from "../../../../actions/automate";

const CustomDropdown = ({
  editing,
  editable = true,
  options = [],
  optionsLabel = {},
  selectedOption,
  setSelectedOption,
  hasObject,
  emailsDropdown,
  height = "35px",
  borderRadius = "4px",
  placeholder = "Selecciona una opcion",
  textStyles = {
    fontWeight: 500,
    color: "#3d3c42",
    marginLeft: "6px",
    userSelect: "none",
  },
  multioption,
  customStyles = {},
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
}) => {
  const { t } = useTranslation("dashboard");
  const dropdownRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [markRender, setMarkRender] = useState(false);
  const [selectedAutomations, setSelectedAutomations] = useState([]);

  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user.user.id);

  const handleToggle = (e) => {
    if (editable) {
      e.stopPropagation();
      setIsOpen((prev) => !prev);
    }
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  useEffect(() => {
    if (placeholder === "Telematel") {
      const telematel = data.find((ele) => ele.type === placeholder);
      if (telematel) {
        setMarkRender(telematel);
      }
    }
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
    Pagado: "#009F7A",
    Pendiente: "#FF9D00",
    Incumplido: "#FF5500",
    Vencido: "#C5221F",
    Anulado: "#8A0300",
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
    console.log("options bbb", options);
    console.log("typeContent bbb", typeContent);
    console.log("type bbb", type);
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
            nameTitle={automate.inputValue || "Nombre de la automatización"}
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

  const [selectedColor, setSelectedColor] = useState("#009F7A");
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={styles.dropdownContainer}
      ref={dropdownRef}
    >
      <div
        style={{
          height,
          borderRadius,
          background: stateStripe && "transparent",
        }}
        className={`${emailsDropdown ? styles.emailsFilterSort : styles.filterSort} ${!editable && styles.disabledBtn} ${customStyles}`}
        onClick={(e) => {
          e.stopPropagation();
          if (options.length === 0) return;
          handleToggle(e);
        }}
      >
        {markRender ? (
          <CardAutomate
            // fullContent={true}
            type={markRender.type}
            typeContent={() => console.log("text 123 ==>")}
            key={markRender.id}
            name={"Actualiza tu automatización"}
            nameTitle={markRender.inputValue || "Nombre de la automatización"}
            image={markRender.image}
            contactType={markRender.contactType}
            automationData={""}
            isBorders={true}
            last={markRender === data.length - 1}
            fromPanel="contentTelematel"
          />
        ) : (
          <div
            style={{
              ...textStyles,
              color: (stateStripe && selectedColor) || textStyles.colorHeader,
            }}
            className={styles.dropdownHeader}
          >
            {Array.isArray(selectedOption) && selectedOption.length > 0 ? (
              selectedOption.join(", ")
            ) : Array.isArray(selectedOption) && selectedOption.length === 0 ? (
              placeholder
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
              selectedOption || placeholder
            )}
          </div>
        )}
        {editable && (
          <FaChevronDown
            className={styles.chevronIcon}
            color={stateStripe ? selectedColor : "#71717A"}
            style={{
              transform: isOpen ? "rotate(180deg)" : "",
              transition: "transform 0.3s ease-in-out",
            }}
          />
        )}
        {acceptButton && <div className={styles.acceptButton}>Aceptar</div>}
      </div>
      {isOpen && (
        <div
          className={
            contentTelematel || customOptions
              ? styles.dropdownOptionsTelematel
              : styles.dropdownOptions
          }
          style={{ width: biggerWidth && "150%" }}
        >
          {multioption
            ? options.map((category, index) => (
                <div key={index}>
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
                JSON.stringify(["XML", "FacturaE", "UBL", "PEPPOL"])
              ? options.map((option, index) => (
                  <div
                    key={index}
                    style={{
                      fontWeight: textStyles.fontWeight,
                      color: option !== "XML" ? "#8e8eb7" : textStyles.color,
                    }}
                    className={
                      option !== "XML"
                        ? styles.dropdownOptionHover
                        : styles.dropdownOption
                    }
                    onClick={() => {
                      if (option === "XML") {
                        setSelectedOption &&
                          handleOptionClick(hasObject ? option.value : option);
                        setSelectedColor(colorMap[option]);
                      }
                    }}
                  >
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
                      option
                    )}
                    {emailsDropdown && (
                      <Deletebutton action={() => console.log("eliminando")} />
                    )}
                  </div>
                ))
              : customOptions
                ? content.map((option, index) => {
                    /* Aqui se renderizan las opciones de la automatización */
                    return (
                      <div
                        key={index}
                        style={{
                          fontWeight: textStyles.fontWeight,
                          color: stateStripe
                            ? colorMap[option]
                            : textStyles.color,
                          padding: "0px 0px",
                          backgroundColor: "#ffffff",
                        }}
                        className={styles.dropdownOption}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOption &&
                            handleOptionClick(
                              hasObject ? option.value : option
                            );
                          setSelectedColor(colorMap[option]);
                        }}
                      >
                        <input
                          type="checkbox"
                          style={{ marginLeft: "10px" }}
                          checked={selectedAutomations.includes(
                            options[index].id
                          )}
                          onChange={(e) => {
                            e.stopPropagation();
                            console.log("option index ==>", options[index].id);
                            console.log(
                              "selectedAutomations ==>",
                              selectedAutomations
                            );
                            if (
                              selectedAutomations.includes(options[index].id)
                            ) {
                              setSelectedAutomations((prev) => {
                                if (prev.includes(options[index].id)) {
                                  const newSelectedAutomations = prev.filter(
                                    (automationId) =>
                                      automationId !== options[index].id
                                  );
                                  handleConfigurationChange(
                                    "automateSelected",
                                    newSelectedAutomations
                                  );
                                  return newSelectedAutomations;
                                } else {
                                  const newSelectedAutomations =  [
                                    ...prev,
                                    options[index].id,
                                  ];
                                  handleConfigurationChange(
                                    "automateSelected",
                                    newSelectedAutomations
                                  );
                                  return newSelectedAutomations;
                                }
                              });
                            } else {
                              setSelectedAutomations([
                                ...selectedAutomations,
                                options[index].id,
                              ]);
                              handleConfigurationChange(
                                "automateSelected",
                                [
                                  ...selectedAutomations,
                                  options[index].id,
                                ]
                              );
                            }
                          }}
                        />
                        {option}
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
                    return (
                      <div
                        key={index}
                        style={{
                          fontWeight: textStyles.fontWeight,
                          color: stateStripe
                            ? colorMap[option]
                            : textStyles.color,
                        }}
                        className={`${styles.dropdownOption} ${CustomDropdownOptionStyles} ${AIModels && option !== "GPT4O-Mini" && styles.disabledOptionAI}`}
                        onClick={() => {
                          if (optionsSecond) {
                            setSelectedOption &&
                              handleOptionClick(
                                hasObject ? option.value : option
                              );
                            setSelectedColor(colorMap[option]);
                          } else {
                            setSelectedOption &&
                              setSelectedOption &&
                              AIModels &&
                              option == "GPT4O-Mini" &&
                              handleOptionClick(
                                hasObject ? option.value : option
                              );
                            setSelectedColor(colorMap[option]);
                          }
                        }}
                      >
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
                          option
                        )}
                        {emailsDropdown && (
                          <Deletebutton
                            action={() => console.log("eliminando")}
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
