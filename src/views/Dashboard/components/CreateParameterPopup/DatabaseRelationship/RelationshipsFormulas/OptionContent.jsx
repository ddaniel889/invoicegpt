import { useTranslation } from "react-i18next";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./RelationshipsFormulas.module.css";
import { ReactComponent as KIcon } from "../../../../assets/KIcon.svg";
import Button from "../../../Button/Button";
import ConstantsView from "../../../../screens/ChatView/Meet/MeetScraping/views/Constants";
import OperatorOption from "./OperatorOption";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import ActionsView from "../../../../screens/ChatView/Meet/MeetScraping/views/actions";
import AutomateView from "../../../../screens/ChatView/Meet/MeetScraping/views/automate";
import OperatorView from "../../../../screens/ChatView/Meet/MeetScraping/views/operator";
import Value1View from "../../../../screens/ChatView/Meet/MeetScraping/views/value";
import VariableView from "../../../../screens/ChatView/Meet/MeetScraping/views/variable";
import Rules from "../../../../screens/ChatView/Meet/MeetScraping/views/Rules";
import LogicalView from "../../../../screens/ChatView/Meet/MeetScraping/views/LogicalView";
import { useFormulaJSONContext } from "./RelationshipsFormulas";

const OptionContent = React.memo(({ 
  selectedOption, 
  onClose, 
  onConfirm,
  customContent,
  position = { top: 0, left: 0 }, 
  onComparasionSelect,
  labels,
  triggerElement,
  blockScrollClasses = ['formAutomateContainer']

}) => {
  const { t } = useTranslation();
  const { addToFormulaJSON } = useFormulaJSONContext();
  const [searchOption, setSearchOption] = useState("");
  const searchInputOptionRef = useRef(null);
  const containerRef = useRef(null);
  const [calculatedPosition, setCalculatedPosition] = useState(position);
  const [useBottom, setUseBottom] = useState(false);
  const [contentHeight, setContentHeight] = useState(300);

  const handleOperatorSelect = (optionType, operatorData) => {
    // Agregar al JSON de fórmula
    const jsonItem = {
      _id: operatorData._id || `item-${Date.now()}-${Math.random()}`,
      name: operatorData.name || operatorData.displayName || "sin_nombre",
      type: optionType,
      ...(operatorData.symbol && { symbol: operatorData.symbol }),
      ...(operatorData.value && { value: operatorData.value }),
    };
    addToFormulaJSON(jsonItem);

    if (onComparasionSelect) {
      onComparasionSelect(optionType, operatorData);
    }
  };

  const handleVariableSelect = (optionType, variableData) => {
    // Agregar al JSON de fórmula
    const jsonItem = {
      _id: variableData._id || `item-${Date.now()}-${Math.random()}`,
      name: variableData.name || variableData.displayName || variableData.variableName || "sin_nombre",
      type: optionType,
      ...(variableData.tableName && { tableName: variableData.tableName }),
      ...(variableData.variableName && { variableName: variableData.variableName }),
      ...(variableData.value && { value: variableData.value }),
    };
    addToFormulaJSON(jsonItem);

    if (onComparasionSelect) {
      onComparasionSelect(optionType, variableData);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  // Función para calcular la posición basada en la altura real del contenido
  const calculatePosition = (actualHeight) => {
    if (!triggerElement) {
      setCalculatedPosition(position);
      setUseBottom(false);
      return;
    }

    const rect = triggerElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const componentWidth = 400; 
    
    let topPosition = rect.bottom + window.scrollY;
    let leftPosition = rect.left + window.scrollX;
    let shouldUseBottom = false;
    
    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;
    
    // Usar la altura real del contenido para los cálculos
    if (spaceBelow < actualHeight && spaceAbove >= actualHeight) {
      // Mostrar arriba del trigger
      topPosition = rect.top + window.scrollY - actualHeight;
      shouldUseBottom = false;
    } else if (spaceBelow < actualHeight && spaceAbove < actualHeight) {
      // Centrar en la ventana si no hay espacio suficiente arriba o abajo
      topPosition = window.scrollY + (viewportHeight - actualHeight) / 2;
      shouldUseBottom = false;
    } else {
      // Mostrar debajo del trigger (comportamiento por defecto)
      topPosition = rect.bottom + window.scrollY;
      shouldUseBottom = false;
    }
    
    // Ajustar posición horizontal
    if (leftPosition + componentWidth > viewportWidth) {
      leftPosition = viewportWidth - componentWidth - 10; 
    }
    
    if (leftPosition < 10) {
      leftPosition = 10; 
    }
    
    setCalculatedPosition({
      top: topPosition,
      left: leftPosition
    });
    setUseBottom(shouldUseBottom);
  };

  // Efecto inicial para calcular posición con altura estimada
  useEffect(() => {
    calculatePosition(contentHeight);
  }, [triggerElement, position, contentHeight]);

  // Efecto para medir la altura real del contenido y recalcular posición
  useEffect(() => {
    if (containerRef.current) {
      const componentRect = containerRef.current.getBoundingClientRect();
      const actualHeight = componentRect.height;
      
      // Solo recalcular si la altura real es significativamente diferente
      if (Math.abs(actualHeight - contentHeight) > 10) {
        setContentHeight(actualHeight);
        // Recalcular posición con la altura real
        calculatePosition(actualHeight);
      }
    }
  }, [selectedOption]); // Solo recalcular cuando cambie el contenido

  useEffect(() => {
    
    const foundContainers = [];
    const containerStates = [];
    
    for (const className of blockScrollClasses) {
            
      const exactMatch = document.querySelector(`.${className}`);
      if (exactMatch && !foundContainers.includes(exactMatch)) {
        foundContainers.push(exactMatch);
      }
      
      const partialMatches = document.querySelectorAll(`[class*="${className}"]`);
      partialMatches.forEach(container => {
        if (!foundContainers.includes(container)) {
          foundContainers.push(container);
        }
      });
    }
    
    if (foundContainers.length === 0 && triggerElement) {
      for (const className of blockScrollClasses) {
        const parentContainer = triggerElement.closest(`[class*="${className}"]`);
        if (parentContainer && !foundContainers.includes(parentContainer)) {
          foundContainers.push(parentContainer);
        }
      }
    }
    
    
    foundContainers.forEach((container, index) => {
      
      const scrollTop = container.scrollTop;
      const originalOverflowY = container.style.overflowY;
      
      containerStates.push({
        container,
        scrollTop,
        originalOverflowY
      });
      
      container.style.overflowY = 'hidden';
    });
    
    return () => {
      containerStates.forEach(({ container, scrollTop, originalOverflowY }, index) => {
        container.style.overflowY = originalOverflowY;
        container.scrollTop = scrollTop;
      });
    };
  }, [triggerElement, blockScrollClasses]);

  if (!selectedOption) return null;

  const renderCustomContent = () => {
    if (customContent && customContent[selectedOption]) {
      return customContent[selectedOption];
    }

    switch (selectedOption) {
      case 'variable':
        return (
         <VariableView   
         onComparasionSelect={handleVariableSelect}
         onClose={onClose}
         />
        );
      case 'constant':
        return (
         <ConstantsView
           onComparasionSelect={handleOperatorSelect}
           onClose={onClose}
         />
        );
      
      case 'comparasion':
        return (
         <OperatorView 
           onComparasionSelect={handleOperatorSelect}
           onClose={onClose}
         />
        );
      case 'logical':
        return (
          <LogicalView
            onComparasionSelect={handleOperatorSelect}
            onClose={onClose}
          />
        );
      case 'value':
        return (
          <Value1View
            onComparasionSelect={handleOperatorSelect}
            onClose={onClose}
          />
        );
      case 'rules':
        return (
          <Rules
            onComparasionSelect={handleOperatorSelect}
            onClose={onClose}
            rules={labels}
          />
        );
      case 'parenthesis':
        return (
          <div className={styles.optionContent}>
            <h4>📝 {t('parenthesis')}</h4>
            <p>{t('Add parentheses for grouping operations')}</p>
            <div className={styles.parenthesisOptions}>
              <Button type="white" action={() => onConfirm('parenthesis', '(')}>(</Button>
              <Button type="white" action={() => onConfirm('parenthesis', ')')}>)</Button>
            </div>
          </div>
        );
      
      case 'action':
        return (
        <ActionsView 
           onActionSelect={handleOperatorSelect}
           onClose={onClose}
        />
        );
      
      case 'automate':
        return (
          <AutomateView/>
        );
      
      default:
        return (
          <div className={styles.optionContent}>
            <p>{t('Select an option to continue')}</p>
          </div>
        );
    }
  };

  return createPortal(
    <div 
      style={{
        position: 'fixed',
        ...(useBottom 
          ? { bottom: calculatedPosition.top, left: calculatedPosition.left }
          : { top: calculatedPosition.top, left: calculatedPosition.left }
        ),
        zIndex: 9999,
        pointerEvents: 'none'
      }}
    >
      <div 
        ref={containerRef}
        className={styles.selectedOptionContainer}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          minWidth: '300px',
          maxWidth: '400px',
          pointerEvents: 'auto',
          height: 'fit-content',
          maxHeight: '400px', // Aumentamos el maxHeight para dar más espacio
          overflowY: 'auto' // Agregamos scroll si el contenido es muy alto
        }}
      >
        {renderCustomContent()}
      </div>
    </div>,
    document.body
  );
});

OptionContent.displayName = 'OptionContent';

export default OptionContent;
