import React, { useState } from "react";
import styles from "./EditableRow.module.css";
import Button from "../../Button/Button";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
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
  const [priceValue, setPriceValue] = useState(""); // Nuevo estado para el precio

  const handleChange = (e) => {
    const newValue = e.target.value;
    // setPercentageValue(newValue);
    setPriceValue(newValue); // Ejemplo: Precio basado en el porcentaje

    if (updateValue) {
      updateValue(newValue);
    }
  };
  // const handleChange = (e) => {
  //   const newValue = e.target.value;
  //   setPercentageValue(newValue);
  //   if (updateValue) {
  //     updateValue(newValue);
  //   }
  // };
  return (
    <div
      // className={`${styles.editableRow} ${oneRow && styles.editableRowFlex}`}
      className={`${styles.editableRow} `}
    >
      <div className={styles.topRow}>
        <p>{label}</p>{" "}
        <div>
          {hasButton && (
            <Button
              type="white"
              headerStyle={{
                padding: "2px 4px",
                fontSize: "13px",
              }}
              action={action}
              disabledOption={!isEditing}
            >
              {buttonLabel}
            </Button>
          )}
          <PencilEdit onClick={() => setIsEditing(!isEditing)} />
          <Button
            type="white"
            // action={() => setIsEditing(!isEditing)}
            headerStyle={{ border: "1px solid #CBCBCB", borderRadius: "12px" }}
          >
            Guardar
          </Button>
          {/* <input
            type="text"
            placeholder="0,00 €"
            disabled={!isEditing}
            value={percentageValue}
            onChange={handleChange}
          /> */}
          <div className={styles.infoEditableRow}>
            {percentShow && (
              <p>
                {" "}
                <span>{percentageValue || "0,00"}</span> <span>%</span>
              </p>
            )}
            <span>{priceValue || "0.00"} €</span>
          </div>
          {/* {!isEditing && "€"} */}
        </div>
      </div>
      {isEditing && (
        <div className={styles.inputBottom}>
          <span>-</span>
          <input type="number" onChange={handleChange} value={priceValue} />
          <span>€</span>
        </div>
      )}
      {/* {oneRow && (
        <div>
          <Button
            type="white"
            headerStyle={{
              padding: "2px 4px",
              fontSize: "13px",
            }}
            action={action}
            disabledOption={!isEditing}
          >
            {buttonLabel}
          </Button>
          <Button type="button" action={() => setIsEditing(!isEditing)}>
            {isEditing ? "Guardar" : "Editar"}
          </Button>
          <input
            type="text"
            placeholder="0,00 €"
            disabled={!isEditing}
            value={percentageValue}
            onChange={handleChange}
          />
        </div>
      )}
      {!oneRow && (
        <div>
          {hasButton && (
            <Button
              type="white"
              headerStyle={{
                padding: "2px 4px",
                fontSize: "13px",
              }}
              action={action}
              disabledOption={!isEditing}
            >
              {buttonLabel}
            </Button>
          )}

          <Button type="button" action={() => setIsEditing(!isEditing)}>
            {isEditing ? "Guardar" : "Editar"}
          </Button>
          <input
            type="text"
            placeholder="0,00 €"
            disabled={!isEditing}
            value={percentageValue}
            onChange={handleChange}
          />
          {!isEditing && "%"}
        </div>
      )} */}
    </div>
  );
};
export default EditableRow;
