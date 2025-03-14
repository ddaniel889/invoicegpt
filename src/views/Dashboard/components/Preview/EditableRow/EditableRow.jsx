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
  const [priceValue, setPriceValue] = useState(0); // Nuevo estado para el precio

  const handleChange = (e) => {
    const newValue = e.target.value;
    // setPercentageValue(newValue);
    // if (newValue >= 0 && newValue <= 100) {
    setPriceValue(newValue); // Ejemplo: Precio basado en el porcentaje

    if (updateValue) {
      updateValue(newValue);
    }
    // }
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
          {/* <PencilEdit onClick={() => setIsEditing(!isEditing)} /> */}
          <Button
            type="button"
            action={() => setIsEditing(!isEditing)}
            // headerStyle={{ border: "1px solid #CBCBCB", borderRadius: "12px" }}
          >
            {isEditing ? "Guardar" : "Editar"}
          </Button>
          {/* <input
            type="text"
            placeholder="0,00 €"
            disabled={!isEditing}
            value={percentageValue}
            onChange={handleChange}
          /> */}

          {/* {!isEditing && "€"} */}
        </div>
      </div>
      {/* {isEditing && ( */}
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
        <div
          className={`${styles.inputContainer} ${!isEditing && styles.disabledInputContainer}`}
        >
          {isEditing ? (
            <>
              <span>-</span>
              <input
                type="number"
                onChange={handleChange}
                value={priceValue}
                disabled={!isEditing}
              />
              <span>€</span>
            </>
          ) : (
            <span>{priceValue} €</span>
          )}
        </div>
        <div className={styles.infoEditableRow}>
          {percentShow && (
            <p>
              {" "}
              <span>{percentageValue || "0,00"}</span> <span>%</span>
            </p>
          )}
          {/* <span>{priceValue || "0.00"} €</span> */}
        </div>
      </div>
      {/* )} */}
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
