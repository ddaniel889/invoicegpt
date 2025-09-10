import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../Button/Button";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import { ReactComponent as KIcon } from "../../../../assets/KIcon.svg";
import styles from "./RelationshipsFormulas.module.css";
import OperatorOption from "./OperatorOption";
import OperatorView from "../../../../screens/ChatView/Meet/MeetScraping/views/operator";
import ActionsView from "../../../../screens/ChatView/Meet/MeetScraping/views/actions";
import AutomateView from "../../../../screens/ChatView/Meet/MeetScraping/views/automate";
import Value1View from "../../../../screens/ChatView/Meet/MeetScraping/views/value";
import ValueView from "../../../../screens/ChatView/Meet/MeetScraping/views/variable";
import ConstantsView from "../../../../screens/ChatView/Meet/MeetScraping/views/Constants";


const OptionContent = React.memo(({ 
  selectedOption, 
  onClose, 
  onConfirm,
  customContent,
  position = { top: 0, left: 0 }, 
  onOperatorSelect 

}) => {
  const { t } = useTranslation();
  const [searchOption, setSearchOption] = useState("");
  const searchInputOptionRef = useRef(null);
  const containerRef = useRef(null);

  if (!selectedOption) return null;

  const handleOperatorSelect = (optionType, operatorData) => {
    console.log('operatorData', operatorData)
    console.log('optionType', optionType)
    if (onOperatorSelect) {
      onOperatorSelect(optionType, operatorData);
    }
  };

  const handleVariableSelect = (optionType, variableData) => {
    console.log('variableData', variableData)
    console.log('optionType', optionType)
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

  const renderCustomContent = () => {
    if (customContent && customContent[selectedOption]) {
      return customContent[selectedOption];
    }

    switch (selectedOption) {
      case 'variable':
        return (
         <ValueView   
         onOperatorSelect={handleVariableSelect}
         onClose={onClose}
         />
        );
      case 'constants':
        return (
         <ConstantsView/>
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
          <Value1View/>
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

  return (
    <div 
      ref={containerRef}
      className={styles.selectedOptionContainer}
      style={{
        position: 'absolute',
        top: position.top,
        left: position.left,
        zIndex: 1000,
        minWidth: '300px',
        maxWidth: '400px'
      }}
    >
     
      
      {renderCustomContent()}
      
    
    </div>
  );
});

OptionContent.displayName = 'OptionContent';

export default OptionContent;
