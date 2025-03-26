import { useState } from "react";
import { countryFlags, languageFlags } from "../../../../../../utils/flags";
import styles from "./DropdownFlags.module.css";

const DropdownFlags = ({ selectedCountry, setSelectedCountry, type = "country" }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Determinar qué lista usar según el tipo
  const options = type === "country" ? countryFlags : languageFlags;

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (item) => {
    
    setSelectedCountry(item); // Actualiza el estado con el país o idioma seleccionado
    setIsOpen(false); // Cierra el dropdown
  };

  return (
    <div className={styles.dropdownContainer}>
      <div className={styles.dropdownHeader} onClick={toggleDropdown}>
        {selectedCountry
          ? (
              <>
                {options.find(option => option.text === selectedCountry)?.flag || selectedCountry}
                {selectedCountry}
              </>
            )
          : `Selecciona un ${type === "country" ? "país" : "idioma"}`}
      </div>
      {isOpen && (
        <div className={styles.dropdownList}>
          {options.map((item) => (
            <div
              key={item.code || item.value} // Usa "code" para idiomas y "value" para países
              className={styles.dropdownItem}
              onClick={() => handleSelect(item)}
            >
              {item.flag}
              {item.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DropdownFlags;
