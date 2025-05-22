import React, { useState, useEffect } from "react";
import styles from "./RulesFilterAvanced.module.css";
import { ReactComponent as GreenClock } from "../../../../../../assets/WachtGreen.svg";
import { ReactComponent as WhiteClock } from "../../../../../../assets/whiteClock.svg";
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
  const [aplicationOffsetTime, setAplicationOffsetTime] = useState("");
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);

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
      <FiltersAndVariablesOut2
        handleConfigurationChange={handleConfigurationChange}
        configuration={configuration}
        from="RulesFilterAvanced"
        setShowSelectOutputLocation={setShowSelectOutputLocation}
        formAutomateContainerRef={formAutomateContainerRef}
        type={type}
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
            {showContent.info8 && <GreenClock />}
            <div className={styles.infoContainer}>
              <div>
                {t('selectOffset')}
              </div>
              <span>
                {t('ifOptionNotChecked')}
              </span>
            </div>
          </div>
        </div>
        <div
          className={`${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
        >
          <CustomDropdown
            options={[
              t('default'),
              t('30Minutes'),
              t('1Hour'),
              t('6Hour'),
              t('12Hour'),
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
