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

const OptionContent = React.memo(({ 
  selectedOption, 
  onClose, 
  onConfirm,
  customContent,
  position = { top: 0, left: 0 }, 
  onOperatorSelect,
  labels,
  triggerElement

}) => {
  const { t } = useTranslation();
  const [searchOption, setSearchOption] = useState("");
  const searchInputOptionRef = useRef(null);
  const containerRef = useRef(null);
  const [calculatedPosition, setCalculatedPosition] = useState(position);
  const [useBottom, setUseBottom] = useState(false);

  if (!selectedOption) return null;

  const handleOperatorSelect = (optionType, operatorData) => {
    if (onOperatorSelect) {
      onOperatorSelect(optionType, operatorData);
    }
  };

  const handleVariableSelect = (optionType, variableData) => {
    if (onOperatorSelect) {
      onOperatorSelect(optionType, variableData);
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

  // Calcular posición correcta para Portal
  useEffect(() => {
    if (triggerElement) {
      const rect = triggerElement.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const componentHeight = 300; // Altura estimada del componente
      const componentWidth = 400; // Ancho máximo del componente
      
      // Calcular posición inicial (abajo del trigger)
      let topPosition = rect.bottom + window.scrollY;
      let leftPosition = rect.left + window.scrollX;
      let shouldUseBottom = false;
      
      // Verificar si el componente se saldría por abajo de la pantalla
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;
      
      // Si no hay suficiente espacio abajo pero sí arriba, posicionar arriba
      if (spaceBelow < componentHeight && spaceAbove >= componentHeight) {
        // Calcular bottom: distancia desde el bottom del viewport
        // El componente debe estar justo arriba del trigger
        // Necesitamos sumar la altura del componente para que esté correctamente posicionado
        const bottomPosition = viewportHeight - rect.top + componentHeight;
        topPosition = bottomPosition;
        shouldUseBottom = true;
      }
      // Si no hay suficiente espacio arriba ni abajo, centrar verticalmente
      else if (spaceBelow < componentHeight && spaceAbove < componentHeight) {
        topPosition = window.scrollY + (viewportHeight - componentHeight) / 2;
        shouldUseBottom = false;
      }
      
      // Verificar si se sale por la derecha y ajustar
      if (leftPosition + componentWidth > viewportWidth) {
        leftPosition = viewportWidth - componentWidth - 10; // 10px de margen
      }
      
      // Verificar si se sale por la izquierda y ajustar
      if (leftPosition < 10) {
        leftPosition = 10; // 10px de margen
      }
      
      setCalculatedPosition({
        top: topPosition,
        left: leftPosition
      });
      setUseBottom(shouldUseBottom);
    } else {
      setCalculatedPosition(position);
      setUseBottom(false);
    }
  }, [triggerElement, position]);

  // Ajustar posición después de que el componente se renderice (para usar altura real)
  useEffect(() => {
    if (containerRef.current && triggerElement) {
      const rect = triggerElement.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const componentRect = containerRef.current.getBoundingClientRect();
      const actualHeight = componentRect.height;
      
      // Solo ajustar si la altura real es significativamente diferente
      if (Math.abs(actualHeight - 300) > 50) {
        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;
        
        let topPosition = calculatedPosition.top;
        let shouldUseBottom = useBottom;
        
        // Si no hay suficiente espacio abajo pero sí arriba, posicionar arriba
        if (spaceBelow < actualHeight && spaceAbove >= actualHeight) {
          // Calcular bottom: distancia desde el bottom del viewport
          // Usar la altura real del componente para posicionamiento correcto
          const bottomPosition = viewportHeight - rect.top + actualHeight;
          topPosition = bottomPosition;
          shouldUseBottom = true;
        }
        // Si no hay suficiente espacio arriba ni abajo, centrar verticalmente
        else if (spaceBelow < actualHeight && spaceAbove < actualHeight) {
          topPosition = window.scrollY + (viewportHeight - actualHeight) / 2;
          shouldUseBottom = false;
        }
        
        if (topPosition !== calculatedPosition.top || shouldUseBottom !== useBottom) {
          setCalculatedPosition(prev => ({
            ...prev,
            top: topPosition
          }));
          setUseBottom(shouldUseBottom);
        }
      }
    }
  }, [triggerElement, calculatedPosition, useBottom]);

  // Deshabilitar scroll del contenedor específico cuando el componente está montado
  useEffect(() => {
    // Buscar el contenedor formAutomateContainer usando múltiples selectores
    let formAutomateContainer = document.querySelector('[class*="formAutomateContainer"]') || 
                               document.querySelector('.formAutomateContainer');
    
    // Si no se encuentra, buscar en el árbol de elementos padre del trigger
    if (!formAutomateContainer && triggerElement) {
      formAutomateContainer = triggerElement.closest('[class*="formAutomateContainer"]');
    }
    
    if (formAutomateContainer) {
      console.log('formAutomateContainer encontrado:', formAutomateContainer);
      console.log('overflowY actual:', formAutomateContainer.style.overflowY);
      
      // Guardar el scroll actual del contenedor
      const scrollTop = formAutomateContainer.scrollTop;
      const originalOverflowY = formAutomateContainer.style.overflowY;
      
      // Deshabilitar scroll del contenedor
      formAutomateContainer.style.overflowY = 'hidden';
      console.log('overflowY después del cambio:', formAutomateContainer.style.overflowY);
      
      return () => {
        // Restaurar scroll del contenedor
        formAutomateContainer.style.overflowY = originalOverflowY;
        formAutomateContainer.scrollTop = scrollTop;
        console.log('Scroll restaurado');
      };
    } else {
      console.log('formAutomateContainer NO encontrado');
    }
  }, [triggerElement]);

  const renderCustomContent = () => {
    if (customContent && customContent[selectedOption]) {
      return customContent[selectedOption];
    }

    switch (selectedOption) {
      case 'variable':
        return (
         <VariableView   
         onOperatorSelect={handleVariableSelect}
         onClose={onClose}
         />
        );
      case 'constant':
        return (
         <ConstantsView
           onOperatorSelect={handleOperatorSelect}
           onClose={onClose}
         />
        );
      
      case 'operator':
        return (
         <OperatorView 
           onOperatorSelect={handleOperatorSelect}
           onClose={onClose}
         />
        );
      
      case 'value':
        return (
          <Value1View
            onOperatorSelect={handleOperatorSelect}
            onClose={onClose}
          />
        );
      case 'rules':
        return (
          <Rules
            onOperatorSelect={handleOperatorSelect}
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
          pointerEvents: 'auto'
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
