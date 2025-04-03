import React, { useState } from "react";
import styles from "./EditableRow.module.css";
import Button from "../../Button/Button";

const EditableRow = ({
  label,
  buttonLabel,
  hasPercentage,
  hasButton,
  action,
  percentShow = false,
  updateValue,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [percentageValue, setPercentageValue] = useState(hasPercentage || "");
  const [priceValue, setPriceValue] = useState(0);
  const [formattedValue, setFormattedValue] = useState("0,00 €"); // Inicializado en formato correcto

  const handleChange = (e) => {
    setPriceValue(e.target.value);
    if (updateValue) {
      updateValue(e.target.value);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    const formatted = Number(priceValue).toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    setFormattedValue(`${formatted} €`);
  };

  return (
    <div className={`${styles.editableRow}`}>
      <div className={styles.topRow}>
        <p>{label}</p>
        <div>
          <Button type="button" action={() => (isEditing ? handleSave() : setIsEditing(true))}>
            {isEditing ? "Guardar" : "Editar"}
          </Button>
        </div>
      </div>

      {hasButton && (
        <Button
          type="white"
          headerStyle={{
            padding: "4px",
            fontSize: "13px",
            width: "100%",
          }}
          action={action}
          disabledOption={!isEditing}
        >
          {buttonLabel}
        </Button>
      )}

      <div className={styles.inputBottom}>
        <div className={`${styles.inputContainer} ${!isEditing && styles.disabledInputContainer}`}>
          {isEditing ? (
            <>
              <span>-</span>
              <input type="number" onChange={handleChange} value={priceValue} />
              <span>€</span>
            </>
          ) : (
            <span>{formattedValue}</span>
          )}
        </div>
        <div className={styles.infoEditableRow}>
          {percentShow && (
            <p>
              <span>{percentageValue || "0,00"}</span> <span>%</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditableRow;
