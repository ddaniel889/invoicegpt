import React, { useState } from "react";
import styles from "./SelectCategori.module.css";
import Button from "../../Button/Button";
import HeaderCard from "../../HeaderCard/HeaderCard";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";

const SelectCategori = ({
  configuration,
  setConfiguration,
  showCategory,
  setShowCategory,
}) => {
  const [inputCategory, setInputCategory] = useState("");

  if (!showCategory) {
    return null;
  }

  return (
    <div className={styles.modalCategory}>
      <div className={styles.modalCategoryContent}>
      <HeaderCard title={"Seleccionar Catergoría"} setState={() => setShowCategory(false)}>
          <div className={styles.buttonContainer}>
            <button
              className={styles.cancelButton}
              onClick={() => {
                setInputCategory("");
                setShowCategory(false);
              }}
            >
              Cancel
            </button>
            <button
              className={styles.saveButton}
              onClick={() => {
                setConfiguration((prev) => {
                  if (prev?.categoryConcept) {
                    const newCategoryConcept = [
                      ...prev.categoryConcept,
                      {name: inputCategory},
                    ];
                    return { ...prev, categoryConcept: newCategoryConcept };
                  } else {
                    return { ...prev, categoryConcept: [{name: inputCategory}] };
                  }
                });
                setShowCategory(false);
                setInputCategory("");
              }}
            >
              Guardar
            </button>
          </div>
        </HeaderCard>
        <div className={styles.modalCategoryInput}>
          <label style={{ color: "#1e1e20" }} htmlFor="category">
            Concepto del documento
          </label>
          <input
            type="text"
            id="category"
            placeholder="Acuerdos, Contratos, Imágenes de .."
            onChange={(e) => setInputCategory(e.target.value)}
            value={inputCategory}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setConfiguration((prev) => {
                  if (prev?.categoryConcept) {
                    const newCategoryConcept = [
                      ...prev.categoryConcept,
                      {name: inputCategory},
                    ];
                    return { ...prev, categoryConcept: newCategoryConcept };
                  } else {
                    return { ...prev, categoryConcept: [{name: inputCategory}] };
                  }
                });
                setShowCategory(false);
                setInputCategory("");
              }
            }}
            className={styles.inputCategory}
          />
          {/* <CustomDropdown
            options={["Acuerdos", "Contratos", "Facturas", "Imágenes de .."]}
            selectedOption={inputCategory}
            setSelectedOption={(value) => setInputCategory(value)}
            optionsSecond={true}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default SelectCategori;
