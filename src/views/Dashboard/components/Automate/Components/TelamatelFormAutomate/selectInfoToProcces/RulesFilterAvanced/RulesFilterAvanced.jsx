import React, { useState, useEffect } from "react";
import styles from "./RulesFilterAvanced.module.css";
import { ReactComponent as GreenClock } from "../../../../../../assets/WachtGreen.svg";
import { ReactComponent as WhiteClock } from "../../../../../../assets/whiteClock.svg";
import CustomAutomationsWrapper from "../../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import CustomDropdown from "../../../../../CustomDropdown/CustomDropdown";
import FiltersAndVariablesOut from "../../../FiltersAndVariablesOut/FiltersAndVariablesOut";

const RulesFilterAvanced = ({ handleConfigurationChange, configuration, formAutomateContainerRef }) => {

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
  const [aplicationOffsetTime, setAplicationOffsetTime] = useState("");
  const [showSelectOutputLocation, setShowSelectOutputLocation] = useState(false);

  useEffect(() => {
    if (
      configuration?.showContentRulesFilterAvanced &&
      JSON.stringify(configuration?.showContentRulesFilterAvanced) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentRulesFilterAvanced);
    }
  }, [configuration?.showContentRulesFilterAvanced]);

  useEffect(() => {
    if (
      configuration?.aplicationOffsetTime &&
      JSON.stringify(configuration?.aplicationOffsetTime) !==
        JSON.stringify(aplicationOffsetTime)
    ) {
      setAplicationOffsetTime(configuration?.aplicationOffsetTime);
    }
  }, [configuration?.aplicationOffsetTime]);

  const handleSetShowContent = (infoNumber) => {
    setShowContent({ ...showContent, [infoNumber]: !showContent[infoNumber] });
    handleConfigurationChange("showContentRulesFilterAvanced", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  return (
    <>
      {/* Filter name input */}
      <FiltersAndVariablesOut
        handleConfigurationChange={handleConfigurationChange}
        configuration={configuration}
        from="RulesFilterAvanced"
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        formAutomateContainerRef={formAutomateContainerRef}
      />

      <CustomAutomationsWrapper
        Icon={<WhiteClock />}
        showContent={showContent.info8}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() => handleSetShowContent("info8")}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {showContent.info8 && (
              <GreenClock />
            )}
            <div className={styles.infoContainer}>
              <div>
                Selecciona el offset de tiempo que se aplicará a la acción
              </div>
              <span>
                Sin no se marca esta opción se ejecutara siempre y de forma
                inmediata
              </span>
            </div>
          </div>
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
        >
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
            selectedOption={aplicationOffsetTime}
            height="31px"
            textStyles={{
              fontWeight: 300,
              color: "#1E0045",
              fontSize: "13px",
              marginLeft: "6px",
              userSelect: "none",
            }}
            setSelectedOption={(selected) => {
              setAplicationOffsetTime(selected);
              handleConfigurationChange("aplicationOffsetTime", selected);
            }}
            formAutomateContainerRef={formAutomateContainerRef}
          />
        </div>
      </CustomAutomationsWrapper>
    </>
  );
};

export default RulesFilterAvanced;
