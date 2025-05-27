import React, { useEffect, useRef, useState } from "react";
import styles from "./FiltersLabelOptionsTemplate.module.css";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import CarouselSelector from "../FileInput/selectInfoToProcces/CarouselSelector";
import { FaChevronDown } from "react-icons/fa";
import { useTranslation } from "react-i18next";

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
}) => {
  const [t] = useTranslation('AutomatesComponent')
  const [content, setContent] = useState("");
  const editableRef = useRef(null);
  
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


    const handleInput = (e) => {
      const rawText = e.target.innerText;
      setContent(rawText);
    
      // Busca palabras especiales como @name
      const html = rawText.replace(/@(\w+)/g, (match, word) => {
        return `<span style="color: #4f9eed; font-weight: bold;">@${word}</span>`;
      });
    
      // Evita bucles infinitos y pérdida de posición del cursor
      const selection = window.getSelection();
      const range = selection.getRangeAt(0);
      const startOffset = range.startOffset;
    
      // Aplica el HTML enriquecido
      editableRef.current.innerHTML = html;
    
      // Restaurar posición del cursor
      const textNode = editableRef.current.firstChild;
      if (textNode) {
        const newRange = document.createRange();
        newRange.setStart(textNode, Math.min(startOffset, textNode.length));
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
    
      // Opcional: Actualiza el valor externo
      setConditionValue(rawText); // si necesitas mantener sincronización externa
    };
    

  return (
    <div className={styles.FiltersLabelOptionsTemplate}>
      <CustomDropdown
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
      />
      {optionsSecond === "carrusel" ? (
        <div className={styles.carouselContainer} ref={carouselRef}>
          <button
            onClick={() => {
              setShowCarousel(!showCarousel)
            }}
            className={styles.carouselSelector}
            ref={selectorRef}
          >
            <div className={styles.carouselButton}>
              {optionSelectedFromCarrusel}
            </div>
            <FaChevronDown
              className={styles.chevronIcon}
              style={{
                transform: showCarousel ? "rotate(180deg)" : "",
                transition: "transform 0.3s ease-in-out",
              }}
            />
          </button>
          {showCarousel && (
            <div
              className={styles.carousel}
              style={{
                top: popupPosition === "bottom" ? "110%" : "auto",
                bottom: popupPosition === "top" ? "110%" : "auto",
              }}
              ref={popupRef}
            >
              <CarouselSelector
                operatorOptions={optionsSecond}
                selectedOperator={conditionOperator}
                setSelectedOperator={setConditionOperator}
                formAutomateContainerRef={formAutomateContainerRef}
                setShowCarousel={setShowCarousel}
              />
            </div>
          )}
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

<div
  ref={editableRef}
  contentEditable
  onInput={handleInput}
  className={styles.editableDiv}
  data-placeholder="1000"
  suppressContentEditableWarning={true}
/>

    </div>
  );
};

export default FiltersLabelOptionsTemplate;
