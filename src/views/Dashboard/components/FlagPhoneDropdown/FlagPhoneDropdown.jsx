import React from "react";
import { countryFlags } from "../../../../utils/flags";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import styles from "./FlagPhoneDropdown.module.css";
import { useTranslation } from "react-i18next";
const FlagPhoneDropdown = ({ setSelectedOptionProp, options, editing }) => {
  const [t] = useTranslation("InfoContact");

  const selectedOption = countryFlags.find((country) => options == (country.value))

  return (
    <CustomDropdown
      editable={editing}
      setSelectedOption={setSelectedOptionProp}
      customStyles={styles.FlagsDropdown}
      placeholder={t("spainCountryPhone")}
      editing={editing}
      hasObject={true}
      father={"phoneCountryCode"}
      options={countryFlags}
      generalDropdownHeader={{
        color: "#676767",
      }}
      generalStyleFilterSort={{
        minWidth: "110px",
        width: "max-content",

      }}
       height="25px"
      selectedOption={ selectedOption
      }
    />
  );
};

export default FlagPhoneDropdown;
