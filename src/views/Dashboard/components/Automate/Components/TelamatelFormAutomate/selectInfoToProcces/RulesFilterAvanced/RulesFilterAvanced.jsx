import React, { useState, useEffect } from "react";
import styles from "./RulesFilterAvanced.module.css";
import { ReactComponent as WindMagic } from "../../../../../../assets/WindMagic.svg";
import { ReactComponent as SelectMultiple } from "../../../../../../assets/SelectMultiple.svg";
import { ReactComponent as Retry } from "../../../../../../assets/retry.svg";
import { ReactComponent as WhiteClock } from "../../../../../../assets/whiteClock.svg";
import DeleteButton from "../../../../../DeleteButton/DeleteButton";
import Button from "../../../../../Button/Button";
import CustomAutomationsWrapper from "../../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import SelectDataToExport from "../SelectDataToExport/SelectDataToExport";
import CustomDropdown from "../../../../../CustomDropdown/CustomDropdown";
import FiltersLabelOptionsTemplate from "../../../FiltersLabelOptionsTemplate/FiltersLabelOptionsTemplate";
import SelectInfoToProcess from "../../../FileInput/selectInfoToProcces/SelectInfoToProcess";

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

  console.log("configuration entraaaa", configuration);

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
      <SelectInfoToProcess
        handleConfigurationChange={handleConfigurationChange}
        configuration={configuration}
        from="RulesFilterAvanced"
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        formAutomateContainerRef={formAutomateContainerRef}
      />
      {/* <CustomAutomationsWrapper
        Icon={<SelectMultiple />}
        showContent={showContent.info9}
        minWidth={39}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() => handleSetShowContent("info9")}
        >
          <div className={styles.infoContainer}>
            <div>Selección de datos a exportar</div>
            <span>Selecciona las variables identificadas</span>
          </div>
        </div>
        <div
          className={`${styles.contentContainer} ${
            showContent.info9 ? styles.active : styles.disabled
          }`}
        >
          <SelectDataToExport />
        </div>
      </CustomAutomationsWrapper> */}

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
              <WhiteClock stroke="#10A37F" style={{ color: "#10A37F" }} />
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
