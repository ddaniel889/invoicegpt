import React from "react";
import CustomDropdown from "../../../../../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../../../../../OptionsSwichComponent/OptionsSwitchComponent";
import { ReactComponent as WhiteClock } from "../../../../../../assets/whiteClock.svg";
import styles from "./AplicateOffsetTime.module.css";

const AplicateOffsetTime = () => {
  const [selectedOption, setSelectedOption] = useState("");
  return (
    <CustomDropdown
      options={[
        "Inmediatamente",
        "5 Minutos",
        "10 Minutos",
        "30 Minutos",
        "1 Hora",
        "3 Horas",
        "6  Horas",
        "12 Horas",
        "1 Día",
      ]}
      selectedOption={selectedOption}
      height="31px"
      textStyles={{
        fontWeight: 300,
        color: "#1E0045",
        fontSize: "13px",
        marginLeft: "6px",
        userSelect: "none",
      }}
      setSelectedOption={(selected) =>
        // handleConfigurationChange("selectedActionFrequency", selected)
        setSelectedOption(selected)
      }
    />
  );
};

export default AplicateOffsetTime;
