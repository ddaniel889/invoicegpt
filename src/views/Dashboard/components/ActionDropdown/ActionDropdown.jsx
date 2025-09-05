import React, { useState, useRef, useEffect } from 'react'
import styles from './ActionDropdown.module.css'
import { ReactComponent as IconClock } from "../../assets/ClockTimerIcon.svg";
import { FaChevronDown } from "react-icons/fa";

const ActionDropdown = ({ options, placeholder, data, handleOptionChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options || []);
  const [selectedOption, setSelectedOption] = useState(data);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Filtrar opciones basado en el término de búsqueda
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

  // Cerrar dropdown cuando se hace clic fuera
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

  // Manejar selección de opción
  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setSearchTerm(option);
    setIsOpen(false);
    handleOptionChange(option);
  };

  // Manejar focus del input
  const handleInputFocus = () => {
    setIsOpen(true);
    setSearchTerm('');
  };

  // Manejar cambio en el input
  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
  };

  return (
    <div className={styles.relationshipDropdownContainer}>
      <div className={styles.relationshipDropdownIcon}>
        <IconClock />
      </div>
      <div className={styles.searchInputContainer} ref={dropdownRef}>
        <input
          ref={inputRef}
          type="text"
          className={styles.searchInput}
          placeholder={placeholder}
          value={searchTerm}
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
    </div>
  )
}

export default ActionDropdown