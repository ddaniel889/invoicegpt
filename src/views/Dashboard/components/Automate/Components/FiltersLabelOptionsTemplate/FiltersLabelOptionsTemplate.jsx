import React, { useEffect, useRef, useState } from "react";
import styles from "./FiltersLabelOptionsTemplate.module.css";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import CarouselSelector from "../FileInput/selectInfoToProcces/CarouselSelector";
import { FaChevronDown } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {ReactComponent as SearchGray} from '../../../../assets/searchGray.svg'
import MentionInput from "../MentionInput/MentionInput";
import { getVariable } from "../../../../../../actions/user";
import { useDispatch, useSelector } from "react-redux";

const FiltersLabelOptionsTemplate = ({
  conditionCurrency,
  setConditionCurrency,
  conditionOperator,
  setConditionOperator,
  conditionValue,
  setConditionValue,
  text,
  optionsFirst,
  optionsSecond,
  formAutomateContainerRef,
  placeholder1,
  configuration,
  labels,
  index,
  filterIndex,
  handleConfigurationChange,
  setShowVariableModal,
  setTypeVariableModal
}) => {
  const dispatch = useDispatch()
  console.log('configurationTEST', configuration)
  const [t] = useTranslation('AutomatesComponent')
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredVariables, setFilteredVariables] = useState([]);
  
  const inputRef = useRef(null);
  useEffect(() => {
    dispatch(getVariable({ type: "automate" }));
  }, [dispatch]);

  const variables = useSelector((state) => state.variables.variables);
    // Filtra variables según lo que escribe el usuario
    useEffect(() => {
      if (variables?.data) {
        const filtered = variables.data.filter((v) =>
          v.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredVariables(filtered);
      }
    }, [searchTerm, variables]);
  
  console.log('estas son las variables',variables)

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
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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
    t('selectAnOperator')
  );

  useEffect(() => {
    if (optionsFirst[0].title) {
      // convertir conditionCurrency a un array de title
      const conditionCurrencyArray = optionsFirst.map((option) => option.title);
      setConditionCurrencyArray(conditionCurrencyArray);
    }
  }, [optionsFirst]);

  console.log("conditionOperator", conditionOperator);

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

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  /* Referencia a la automatización */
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
        if (spaceBelow >= popupRect.height) {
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
      if (showCarousel) {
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
    }, [showCarousel, formAutomateContainerRef]);
    /* Fin de Referencia a la automatización */
console.log('testeando label',configuration?.labels?.[index]?.filters[filterIndex].labels)
  return (
    <div className={styles.FiltersLabelOptionsTemplate}>
      {/* <CustomDropdown
        editable={true}
        editing={true}
        options={conditionCurrencyArray}
        selectedOption={conditionCurrency}
        setSelectedOption={setConditionCurrency}
        textStyles={{ ...customDropdownStyles }}
        customStyles={styles.transparentBG}
        optionsSecond={optionsSecond}
        formAutomateContainerRef={formAutomateContainerRef}
        placeholder={placeholder1}
      /> */}
      {optionsSecond === "carrusel" ? (
           <div className={styles.carouselContainer} ref={carouselRef}>
           <div className={styles.inputWrapper}>
            <SearchGray/>
             <input
               ref={inputRef}
               className={styles.carouselInput}
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               onFocus={() => setShowCarousel(true)}
               placeholder={t('searchVariable')}
             />
             <FaChevronDown
               className={styles.chevronIcon}
               style={{
                 transform: showCarousel ? 'rotate(180deg)' : '',
                 transition: 'transform 0.3s ease-in-out',
               }}
             />
           </div>
     
      
     
        {showCarousel && (
             <div
               className={styles.variablesContainer}
              //  style={{
              //    top: popupPosition === 'bottom' ? '110%' : 'auto',
              //    bottom: popupPosition === 'top' ? '110%' : 'auto',
              //  }}
               ref={popupRef}
             >
               {filteredVariables.length > 0 ? (
                 filteredVariables.map((variable) => (
                   <div key={variable.id || variable.title} className={styles.variablesContent}>
                     <input type="checkbox" /> 
                     <div>
                      <p>{variable.title} <span>{variable.type || 'name'}</span></p>
                      <span>{variable.description}</span>
                     </div>
                   </div>
                 ))
               ) : (
                 <div>{t('noResultsInVariableAutomates')}</div>
               )}
             </div>
           )}
        <button
        className={styles.btnNewVariable}
             onClick={() => {
               setShowVariableModal(true);
               setTypeVariableModal('automate');
             }}
           >
             {t('newVariable')}
           </button>
         </div>
      ) : (
        <CustomDropdown
          editable={true}
          editing={true}
          options={optionsSecond}
          selectedOption={conditionOperator}
          setSelectedOption={setConditionOperator}
          customStyles={styles.transparentBG}
          formAutomateContainerRef={formAutomateContainerRef}
        />
      )}
      {/* {filterIndex} */}
<MentionInput

  mentionOptions={configuration?.labels?.[index]?.conditions || []}
  textConfiguration={configuration?.labels?.[index]?.filters[filterIndex].labels || ""}
  textPlain={configuration?.labels?.[index]?.filters?.[filterIndex].plainTextLabels || ""}
  onTextChange={(text) => handleConfigurationChange('labels', text, index,filterIndex)}
  onPlainTextChange={(text) => handleConfigurationChange('plainTextLabels', text, index,filterIndex)}
/>



    </div>
  );
};

export default FiltersLabelOptionsTemplate;
