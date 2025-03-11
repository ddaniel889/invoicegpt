import React from "react";
import { countryFlags } from "../../../../utils/flags";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
// Importa las banderas que necesitas...
import styles from "./FlagPhoneDropdown.module.css";
const FlagPhoneDropdown = ({ setSelectedOptionProp, options }) => {
  return (
    <CustomDropdown
      editable={true}
      setSelectedOption={setSelectedOptionProp}
      customStyles={styles.FlagsDropdown}
      editing={true}
      hasObject={true}
      options={countryFlags}
      selectedOption={
        options ? (
          <>
            {
              countryFlags.find((country) => options.startsWith(country.value))
                ?.label
            }
          </>
        ) : (
          "Seleccione un país"
        )
      }
    />
  );
};

export default FlagPhoneDropdown;
