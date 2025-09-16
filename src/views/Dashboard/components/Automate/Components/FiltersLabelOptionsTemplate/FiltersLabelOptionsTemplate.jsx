import { FaChevronDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./FiltersLabelOptionsTemplate.module.css";
import { ReactComponent as SearchGray } from "../../../../assets/searchGray.svg";
import CarouselSelector from "../FileInput/selectInfoToProcces/CarouselSelector";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import MentionInput from "../MentionInput/MentionInput";
import RelationshipsFormulas from "../../../CreateParameterPopup/DatabaseRelationship/RelationshipsFormulas/RelationshipsFormulas";
import { getVariable } from "../../../../../../actions/user";
import { setShowModal } from "../../../../../../slices/userSlices";
import { ReactComponent as AmountIcon } from "../../../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../../../assets/AssetIcon.svg";
import { ReactComponent as BlackCircleChecked } from "../../../../assets/blackCircleChecked.svg";
import { ReactComponent as CategoryIcon } from "../../../../assets/CategoryIcon.svg";
import { ReactComponent as CharacterParamIcon } from "../../../../assets/CharacterParamIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as DateIcon } from "../../../../assets/DateIcon.svg";
import { ReactComponent as DateParamIcon } from "../../../../assets/DateParamIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../../assets/DateRangesIcon.svg";
import { ReactComponent as DiscountIcon } from "../../../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../../../assets/EmailIconNew.svg";
import { ReactComponent as FilesMediaIcon } from "../../../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../../assets/FormulaIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../../assets/LanguageIcon.svg";
import { ReactComponent as listIcon } from "../../../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../../../assets/LocationIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../../assets/LocationParamIcon.svg";
import { ReactComponent as NumberIcon } from "../../../../assets/NumberIcon.svg";
import { ReactComponent as PencilEditIcon } from "../../../../assets/pencilEdit.svg";
import { ReactComponent as PercentageIcon } from "../../../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../../../assets/StatusIcon.svg";
import { ReactComponent as TagIcon } from "../../../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../../../assets/TextBoxIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../../assets/VoiceRecorderIcon.svg";


const FiltersLabelOptionsTemplate = ({
  conditionOperator,
  setConditionOperator,
  optionsFirst,
  optionsSecond,
  formAutomateContainerRef,
  configuration,
  index,
  filterIndex,
  handleConfigurationChange,
  setShowVariableModal,
  setTypeVariableModal,
  selectedAutomates,
  setSelectedAutomates,
  labels
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("AutomatesComponent");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredVariables, setFilteredVariables] = useState([]);

  const inputRef = useRef(null);
  useEffect(() => {
   const getVariables = async () => {
    const res = await dispatch(getVariable({type: 'global',search: searchTerm }));
   }
   getVariables()
  }, [dispatch, searchTerm]);

  const variables = useSelector((state) => state.variables.variables);
console.log('configuration',configuration)
  const typeVariable = {
    textBox: <TextBoxIcon />,
    number: <NumberIcon />,
    unitOfMeasurement: <UnitOfMeasurementIcon />,
    amount: <AmountIcon />,
    percentage: <PercentageIcon />,
    email: <EmailIcon />,
    url: <UrlIcon />,
    phone: <PhoneIcon />,
    date: <DateIcon />,
    hour: <DateIcon />,
    dateAndHour: <DateIcon />,
    chronometer: <ChronometerIcon />,
    richTextEditor: <ChronometerIcon />,
    tag: <TagIcon />,
    html: <TagIcon />,
    array: <TagIcon />,
    object: <TagIcon />,
    filesMedia: <FilesMediaIcon />,
    voiceRecorder: <VoiceRecorderIcon />,
    checklist: <ChecklistIcon />,
    json: <ChecklistIcon />,
    xml: <ChecklistIcon />,
    currency: <ChecklistIcon />,
    uuid: <ChecklistIcon />,
    qr: <ChecklistIcon />,
    barCode: <ChecklistIcon />,
    digitalSignature: <ChecklistIcon />,
    coordinates: <ChecklistIcon />,
    location: <LocationIcon />,
    colorList: <ContactIdentification />,
    status: <StatusIcon />,
    contact: <ContactIcon />,
    asset: <AssetIcon />,
    language: <LanguageIcon />,
    audio: <LanguageIcon />,
    formula: <FormulaIcon />,
    assessment: <AssessmentIcon />,
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        !inputRef.current.contains(e.target)
      ) {
        setShowCarousel(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const customDropdownStyles = {
    colorHeader: "#FFFFFF",
    borderRadius: "8px",
    background: "#4F5660",
    display: "flex",
    padding: "3px 8px",
    alignItems: "center",
    gap: "8px",
  };

  const [conditionCurrencyArray, setConditionCurrencyArray] = useState([]);
  const [showCarousel, setShowCarousel] = useState(false);
  const carouselRef = useRef(null);
  const [optionSelectedFromCarrusel, setOptionSelectedFromCarrusel] = useState(
    t("selectAnOperator")
  );

  useEffect(() => {
    if (optionsFirst[0].title) {
      const conditionCurrencyArray = optionsFirst.map((option) => option.title);
      setConditionCurrencyArray(conditionCurrencyArray);
    }
  }, [optionsFirst]);

  useEffect(() => {
    if (conditionOperator !== "CONTAINS") {
      setOptionSelectedFromCarrusel(conditionOperator);
    }
  }, [conditionOperator]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (carouselRef.current && !carouselRef.current.contains(event.target)) {
        setShowCarousel(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectorRef = useRef(null);
  const popupRef = useRef(null);
  const [popupPosition, setPopupPosition] = useState("bottom");

  const updatePopupPosition = () => {
    if (
      showCarousel &&
      selectorRef.current &&
      popupRef.current &&
      formAutomateContainerRef?.current
    ) {
      const selectorRect = selectorRef.current.getBoundingClientRect();
      const popupRect = popupRef.current.getBoundingClientRect();
      const parentRect =
        formAutomateContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const spaceBelow = Math.min(
        windowHeight - selectorRect.bottom,
        parentRect.bottom - selectorRect.bottom
      );
      const spaceAbove = Math.min(
        selectorRect.top,
        parentRect.bottom - parentRect.top
      );

      if (spaceBelow >= popupRect.height) {
        setPopupPosition("bottom");
      } else if (spaceAbove >= popupRect.height) {
        setPopupPosition("top");
      } else {
        setPopupPosition("bottom");
      }
    }
  };
  useEffect(() => {
    if (showCarousel) {
      updatePopupPosition();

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
  }, [showCarousel, formAutomateContainerRef]);

  const combinedMentionOptions = [
    ...(configuration?.labels?.[index]?.conditions || []),

    ...(selectedAutomates || []).flatMap(automate =>
      (automate.labels || []).flatMap(filter =>
        Array.isArray(filter.conditions) ? filter.conditions : []
      )
    )
  ];
  return (
    <div className={styles.FiltersLabelOptionsTemplate}>
      {optionsSecond === "carrusel" ? (
        <div className={styles.carouselContainer} ref={carouselRef}>
          <div className={styles.inputVariablesContainer}>
            <div className={styles.inputWrapper}>
              <SearchGray />
              <input
                ref={inputRef}
                className={styles.carouselInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={async () =>{

                  setShowCarousel(true)
                   await dispatch(getVariable({ search: searchTerm }));
                }}
                placeholder={t("searchVariable")}
              />
              <FaChevronDown
                className={styles.chevronIcon}
                style={{
                  transform: showCarousel ? "rotate(180deg)" : "",
                  transition: "transform 0.3s ease-in-out",
                }}
              />
            </div>

            {showCarousel && (
              <div className={styles.variablesContainer} ref={popupRef}>
                {variables.data.length > 0 ? (
                  variables.data.map((variable) => (
                    <div
                      key={variable.id || variable.title}
                      className={styles.variablesContent}
                    >
                      <input
                        type="checkbox"
                        checked={
                          configuration?.labels?.[index]?.filters?.[
                            filterIndex
                          ]?.variables?.some((v) => v._id === variable._id) ||
                          false
                        }
                        onChange={() => {
                          handleConfigurationChange(
                            "variables",
                            variable,
                            index,
                            filterIndex
                          )
                          setShowCarousel(false)
                        }}
                      />

                        <div>
                          <p className={styles.variableName}>
                           {/* {variable?.variables?.[0]?.type} */}
                        <span className={styles.variableIcon}>
                        {typeVariable[variable?.variables?.[0]?.type]}
                        </span>
                            {variable.title} <span>{variable.type || "name"}</span>
                          </p>
                        <span>{variable.description}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div>{t("noResultsInVariableAutomates")}</div>
                )}
                   <button
            className={styles.btnNewVariable}
            onClick={() => {
              setShowVariableModal(true);
              // setTypeVariableModal("global");
            }}
          >
            {t("newVariable")}
          </button>
              </div>
            )}
          </div>

          {(
            configuration.labels?.[index]?.filters?.[filterIndex]?.variables ||
            []
          ).map((variable) => (
            <div
              key={variable.id || variable.title}
              className={styles.variablesContent}
            >
              <input
                type="checkbox"
                checked={
                  configuration?.labels?.[index]?.filters?.[
                    filterIndex
                  ]?.variables?.some((v) => v._id === variable._id) ||
                  false
                }
                onChange={() =>
                  handleConfigurationChange(
                    "variables",
                    variable,
                    index,
                    filterIndex
                  )
                }
              />

              <div>
                <p className={styles.variableName}>
                <span className={styles.variableIcon}>
                        {typeVariable[variable?.variables?.[0]?.type]}
                        </span>
                  {variable.title} <span>{variable.type || "name"}</span>
                </p>
                <span>{variable.description}</span>
              </div>
            </div>
          ))}

       
        </div>
      ) : (
        <></>
        
      )}

      <RelationshipsFormulas parameterData={configuration?.labels?.[index]?.filters?.[filterIndex]} handleChange={(changeData) =>{
        console.log('changeData', changeData)
        
        // Si el cambio es de relationships, guardamos la estructura de objetos
        if (changeData.name === 'relationships') {
          handleConfigurationChange('relationships', changeData.newValue, index, filterIndex)
        }
        // Si el cambio es de formulaString, guardamos tanto la fórmula como las relationships
        else if (changeData.name === 'formulaString') {
          handleConfigurationChange('formulaString', changeData.newValue, index, filterIndex)
          // También guardamos las relationships si están disponibles
          if (changeData.relationships) {
            handleConfigurationChange('relationships', changeData.relationships, index, filterIndex)
          }
        }
        // Para otros casos (como oneToOneSelectedOption)
        else {
          handleConfigurationChange(changeData.name, changeData.newValue, index, filterIndex)
        }
      }} maxLevels={99} labels={labels} type="automate"/>


    </div>
  );
};

export default FiltersLabelOptionsTemplate;
