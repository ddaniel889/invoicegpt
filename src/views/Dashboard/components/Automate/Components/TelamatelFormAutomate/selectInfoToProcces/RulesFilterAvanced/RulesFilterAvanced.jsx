import React, { useState, useEffect } from "react";
import styles from "./RulesFilterAvanced.module.css";
import CustomAutomationsWrapper from "../../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import CustomDropdown from "../../../../../CustomDropdown/CustomDropdown";
import FiltersAndVariablesOut from "../../../FiltersAndVariablesOut/FiltersAndVariablesOut";
import { useTranslation } from "react-i18next";
import FiltersAndVariablesOut2 from "../../../FiltersAndVariablesOut/FiltersAndVariablesOut2";

const RulesFilterAvanced = ({
  handleConfigurationChange,
  configuration,
  formAutomateContainerRef,
  type
}) => {
  const [t] = useTranslation('AutomatesComponent')

  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
    info8: false,
    info9: false,
  });
 
  useEffect(() => {
    if (
      configuration?.showContentRulesFilterAvanced &&
      JSON.stringify(configuration?.showContentRulesFilterAvanced) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentRulesFilterAvanced);
    }
  }, [configuration?.showContentRulesFilterAvanced]);

  // const [aplicationOffsetTime, setAplicationOffsetTime] = useState("");
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);

  // useEffect(() => {
  //   if (
  //     configuration?.aplicationOffsetTime &&
  //     JSON.stringify(configuration?.aplicationOffsetTime) !==
  //       JSON.stringify(aplicationOffsetTime)
  //   ) {
  //     setAplicationOffsetTime(configuration?.aplicationOffsetTime);
  //   }
  // }, [configuration?.aplicationOffsetTime]);

  const handleSetShowContent = (infoNumber) => {
    // setShowContent({ ...showContent, [infoNumber]: !showContent[infoNumber] });
    handleConfigurationChange("showContentRulesFilterAvanced", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  return (
    <>
      {/* Filter name input */}
      <FiltersAndVariablesOut2
        handleConfigurationChange={handleConfigurationChange}
        configuration={configuration}
        from="RulesFilterAvanced"
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        formAutomateContainerRef={formAutomateContainerRef}
        type={type}
      />

     
    </>
  );
};

export default RulesFilterAvanced;
