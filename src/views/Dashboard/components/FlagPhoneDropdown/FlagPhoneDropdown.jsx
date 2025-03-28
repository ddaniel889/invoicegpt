import React from "react";
import { countryFlags } from "../../../../utils/flags";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
// Importa las banderas que necesitas...
import styles from "./FlagPhoneDropdown.module.css";
const FlagPhoneDropdown = ({ setSelectedOptionProp, options,editing }) => {
  return (
    <CustomDropdown
      editable={editing}
      setSelectedOption={setSelectedOptionProp}
      customStyles={styles.FlagsDropdown}
      editing={editing}
      hasObject={true}
      options={countryFlags}
      selectedOption={
        options ? (
          <>
            {
              countryFlags.find((country) => options.startsWith(country.value))
              ?.label
              
            }
            { countryFlags.find((country) => options.startsWith(country.value))
                  ?.value}
          </>
        ) : (
          "Seleccione un país"
        )
      }
    />
  );
};

export default FlagPhoneDropdown;
