import React, { useState, useRef, useEffect } from 'react'
import styles from './SelectHourMinuteDropdown.module.css'
import {ReactComponent as ClockIcon} from '../../assets/GrayClock.svg'
import {ReactComponent as BlackCheckboxIcon} from '../../assets/blackCheckboxIcon.svg'
import { FaChevronDown } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const SelectHourMinuteDropdown = ({type="hour", value, onChange}) => {
    const [t] = useTranslation("Contacts");
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value );
    const dropdownRef = useRef(null);

    // Generar números según el tipo
    const generateNumbers = () => {
        if (type === 'hour') {
            return Array.from({length: 24}, (_, i) => i.toString().padStart(2, '0'));
        } else {
            return Array.from({length: 60}, (_, i) => i.toString().padStart(2, '0'));
        }
    };

    const numbers = generateNumbers();

    // Manejar clic fuera del dropdown para cerrarlo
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

    // Actualizar valor seleccionado cuando cambie el prop value
    useEffect(() => {
        if (value !== undefined) {
            setSelectedValue(value);
        }
    }, [value]);

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleSelect = (number) => {
        setSelectedValue(number);
        setIsOpen(false);
        if (onChange) {
            onChange(number);
        }
    };

    const displayText = selectedValue || t(type === 'hour' ? t('hour') : t('minute'));

    return (
        <div className={styles.container} ref={dropdownRef}>
            <div className={styles.mainButton} onClick={handleToggle}>
                <ClockIcon className={styles.clockIcon}/>
                {displayText ? (
                    <span className={styles.text}>{displayText}</span>
                ): (
                    <span className={styles.text}>{t(type === 'hour' ? t('hour') : t('minute'))}</span>
                )}
                <FaChevronDown style={{color: "#757575"}}/>
            </div>
            
            {isOpen && (
                <div className={styles.dropdown}>
                    {numbers.map((number) => (
                        <div
                            key={number}
                            className={`${styles.option} ${selectedValue === number ? styles.selected : ''}`}
                            onClick={() => handleSelect(number)}
                        >
                            <span className={styles.number}>{number}</span>
                            {selectedValue === number && (
                                <span className={styles.check}><BlackCheckboxIcon /></span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default SelectHourMinuteDropdown