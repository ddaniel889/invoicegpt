import React, { useEffect, useState } from "react";
import styles from "./FiltersLabelOptionsTemplate.module.css";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import CarouselSelector from "../FileInput/selectInfoToProcces/CarouselSelector";

const FiltersLabelOptionsTemplate = ({
  conditionCurrency,
  setConditionCurrency,
  conditionOperator,
  setConditionOperator,
  conditionValue,
  setConditionValue,
  text,
  optionsFirst,
  optionsSecond,
  formAutomateContainerRef,
  placeholder1,
}) => {
  const customDropdownStyles = {
    colorHeader: "#FFFFFF",
    borderRadius: "8px",
    background: "#4F5660",
    display: "flex",
    padding: "3px 8px",
    alignItems: "center",
    gap: "8px",
  };

  const [conditionCurrencyArray, setConditionCurrencyArray] = useState([]);
  const [showCarousel, setShowCarousel] = useState(false);
  const [optionSelectedFromCarrusel, setOptionSelectedFromCarrusel] = useState(
    "Selecciona un operador"
  );

  useEffect(() => {
    if (optionsFirst[0].title) {
      // convertir conditionCurrency a un array de title
      const conditionCurrencyArray = optionsFirst.map((option) => option.title);
      setConditionCurrencyArray(conditionCurrencyArray);
    }
  }, [optionsFirst]);

  console.log("conditionOperator", conditionOperator);

  return (
    <div className={styles.FiltersLabelOptionsTemplate}>
      <CustomDropdown
        editable={true}
        editing={true}
        options={conditionCurrencyArray}
        selectedOption={conditionCurrency}
        setSelectedOption={setConditionCurrency}
        textStyles={{ ...customDropdownStyles }}
        customStyles={styles.transparentBG}
        optionsSecond={optionsSecond}
        formAutomateContainerRef={formAutomateContainerRef}
        placeholder={placeholder1}
      />
      {optionsSecond === "carrusel" ? (
        <div className={styles.carouselContainer}>
          <div>
            <button
              onClick={() =>
                setShowCarousel(!showCarousel)
              }
            >
              {optionSelectedFromCarrusel}
            </button>
          </div>
          {showCarousel && <div className={styles.carousel}>
            <CarouselSelector
              operatorOptions={optionsSecond}
              selectedOperator={conditionOperator}
              setSelectedOperator={setConditionOperator}
              formAutomateContainerRef={formAutomateContainerRef}
            />
          </div>}
        </div>
      ) : (
        <CustomDropdown
          editable={true}
          editing={true}
          options={optionsSecond}
          selectedOption={conditionOperator}
          setSelectedOption={setConditionOperator}
          customStyles={styles.transparentBG}
          formAutomateContainerRef={formAutomateContainerRef}
        />
      )}

      <input
        type="text"
        placeholder="1000"
        value={conditionValue}
        onChange={(e) => setConditionValue(e.target.value)}
      />
    </div>
  );
};

export default FiltersLabelOptionsTemplate;
