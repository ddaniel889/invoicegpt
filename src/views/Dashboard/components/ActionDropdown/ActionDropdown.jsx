import { FaChevronDown } from "react-icons/fa";
import React, { useState, useRef, useEffect } from 'react'
import styles from './ActionDropdown.module.css'
import { ReactComponent as AssetIconColor } from "../../assets/assetIconColor.svg";
import { ReactComponent as ContactIconColor } from "../../assets/contactIconColor.svg";
import { ReactComponent as DocIconColor } from "../../assets/docIconColor.svg";
import { ReactComponent as IconClock } from "../../assets/ClockTimerIcon.svg";
import { ReactComponent as TableIconColor } from "../../assets/tableIconColor.svg";
import ValueView from '../../screens/ChatView/Meet/MeetScraping/views/variable';

const ActionDropdown = ({type, options, placeholder, data, handleOptionChange, onFocus, showVariableModal = false, onVariableSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options || []);
  const [selectedOption, setSelectedOption] = useState(data);
  const [showVariableModalInternal, setShowVariableModalInternal] = useState(false);
  const [selectedVariable, setSelectedVariable] = useState(null);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);
  const modalRef = useRef(null);

  const typeIcons = {
    contacts: <ContactIconColor />,
    docs: <DocIconColor />,
    assets: <AssetIconColor />,
    blank: <TableIconColor />,
};

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredOptions(options || []);
    } else {
      const filtered = (options || []).filter(option => 
        option.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredOptions(filtered);
    }
  }, [searchTerm, options]);

  // Limpiar variable seleccionada cuando showVariableModal cambia a false
  useEffect(() => {
      setSelectedVariable(null);
      setSearchTerm('');
      setSelectedOption('');
  }, [type]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleClickOutsideModal = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target) && showVariableModalInternal) {
        setShowVariableModalInternal(false);
      }
    };

    if (showVariableModalInternal) {
      document.addEventListener('mousedown', handleClickOutsideModal);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutsideModal);
    };
  }, [showVariableModalInternal]);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setSearchTerm(option);
    setIsOpen(false);
    handleOptionChange(option);
  };

  const handleInputFocus = () => {
    if (showVariableModal) {
      setShowVariableModalInternal(true);
    } else {
      setIsOpen(true);
      setSearchTerm('');
    }
    if (onFocus) {
      onFocus();
    }
  };

  const handleVariableSelect = (type, variableData) => {
    setSelectedVariable(variableData);
    setShowVariableModalInternal(false);
    
    // Crear el texto a mostrar en el ActionDropdown
    let displayText = '';
    if (variableData.tableName && variableData.variableName) {
      displayText = `${variableData.tableName}.${variableData.variableName}`;
    } else if (variableData.tableName) {
      displayText = variableData.tableName;
    }
    
    setSelectedOption(displayText);
    setSearchTerm(displayText);
    
    if (handleOptionChange) {
      handleOptionChange(displayText);
    }
    
    if (onVariableSelect) {
      onVariableSelect(type, variableData);
    }
  };

  const handleVariableModalClose = () => {
    setShowVariableModalInternal(false);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
  };

  return (
    <div className={styles.relationshipDropdownContainer}>
      <div className={styles.relationshipDropdownIcon} style={{color: selectedVariable?.color || '#fff',backgroundColor: !selectedVariable?.color && '#10a37f'}}>
        {selectedVariable?.tableIcon || <IconClock style={{fill:"#fff", height: "20px", width: "20px"}}/>}
      </div>
      <div className={styles.searchInputContainer} ref={dropdownRef}>
        <input
          ref={inputRef}
          type="text"
          className={styles.searchInput}
          placeholder={placeholder}
          value={selectedVariable ? 
            (selectedVariable.tableName && selectedVariable.variableName ? 
              `${selectedVariable.tableName}.${selectedVariable.variableName}` : 
              selectedVariable.tableName) : 
            searchTerm
          }
          onChange={handleInputChange}
          onFocus={handleInputFocus}
        />
        <FaChevronDown 
          className={`${styles.dropdownArrow} ${isOpen ? styles.rotated : ''}`}
        />
        
        {isOpen && (
          <div className={styles.dropdownOptions}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <div
                  key={index}
                  className={styles.optionItem}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option}
                </div>
              ))
            ) : (
              <div className={styles.noOptions}>
                No se encontraron opciones
              </div>
            )}
          </div>
        )}
      </div>
      
      {showVariableModalInternal && (
        <div className={styles.variableModalOverlay} ref={modalRef}>
          <div className={styles.variableModal}>
            <ValueView
              onOperatorSelect={handleVariableSelect}
              onClose={handleVariableModalClose}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default ActionDropdown