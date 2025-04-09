import React, { useState } from "react";
import Button from "../../Button/Button";
import styles from "./EditableRow.module.css";

// Componente funcional envuelto con React.memo
const EditableRow = ({
  name,
  value,
  onValueChange,
  isReadOnly,
  type,
  isPercentage,
  onPercentageChange,
  action,
  percentValue,
}) => {
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState(value); // Estado local para el valor del input

  const handleChange = (e) => {
    const newValue = parseFloat(e.target.value);
    setInputValue(newValue); // Actualiza el valor del input localmente
  };

  const handlePercentageChange = (e) => {
    const newPercentage = e.target.value;
    onPercentageChange(newPercentage, name);
  };

  const handleSave = () => {
    if (editing) {
    console.log('guardando',inputValue)

      onValueChange(Number(inputValue), type, false); // Llama a la función para guardar el valor
    }
    setEditing(!editing); // Cambia el estado de edición
  };

  return (
    <div className={styles.EditableRowContainer}>
      <label>
        <p>{name}:</p>
        <Button type="button" action={handleSave}>
          {editing ? "Guardar" : "Editar"}
        </Button>
      </label>

      {isPercentage && (
        <button onClick={action} className={styles.addPercent} disabled={!editing}>
          Añadir {name}
        </button>
      )}

      <div className={styles.infoTotal}>
        <input
          type="number"
          value={inputValue} // El valor ahora viene del estado local
          onChange={handleChange}
          readOnly={isReadOnly}
          disabled={!editing}
        />
        {isPercentage && !isReadOnly && (
          <>
            <span>{percentValue || "0"}%</span>
          </>
        )}
      </div>
    </div>
  );
};

// Exporta el componente memoizado
export default EditableRow;
