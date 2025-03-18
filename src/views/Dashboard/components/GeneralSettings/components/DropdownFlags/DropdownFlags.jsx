import { useState } from "react";
import { countryFlags } from "../../../../../../utils/flags";
import styles from "./DropdownFlags.module.css";
const DropdownFlags = ({ selectedCountry, setSelectedCountry }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelectCountry = (country) => {
    setSelectedCountry(country); // Actualiza el estado con el país seleccionado
    setIsOpen(false); // Cierra el dropdown
  };

  return (
    <div className={styles.dropdownContainer}>
      <div className={styles.dropdownHeader} onClick={toggleDropdown}>
        {selectedCountry ? selectedCountry.label : "Selecciona un país"}
      </div>
      {isOpen && (
        <div className={styles.dropdownList}>
          {countryFlags.map((country) => (
            <div
              key={country.value}
              className={styles.dropdownItem}
              onClick={() => handleSelectCountry(country)}
            >
              {country.label} {/* Solo renderiza el label */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DropdownFlags;
