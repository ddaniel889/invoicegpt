import React, { useState } from "react";
import { ReactComponent as DragAndDrop } from "../../../../../../assets/dragAndDrop.svg";
import DeleteButton from "../../../../../DeleteButton/DeleteButton";
import styles from "./SelectDataToExport.module.css";
import CustomDropdown from "../../../../../CustomDropdown/CustomDropdown";

const SelectDataToExport = () => {
  // State for filter conditions
  const [conditions, setConditions] = useState([
    { field: "id", operator: "=", value: "true" },
  ]);
  const [filterName, setFilterName] = useState("Nombre del Filtro");
  const [isEditing, setIsEditing] = useState(false);

  const [conditionFirst, setConditionFirst] = useState("");
  const [operators, setOperators] = useState("");
  const [conditionValue, setConditionValue] = useState("");

  // Available filter fields
  const fields = [
    { value: "id", label: "id" },
    { value: "expiration", label: "expiration" },
    { value: "total", label: "total" },
  ];

  // Add new condition
  const addCondition = () => {
    setConditions([...conditions, { field: "id", operator: "=", value: "" }]);
  };

  // Update existing condition
  const updateCondition = (index, field, value) => {
    const newConditions = [...conditions];
    newConditions[index] = { ...newConditions[index], [field]: value };
    setConditions(newConditions);
  };

  // Remove condition
  const removeCondition = (index) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };

  // Apply filter
  const applyFilter = () => {
    console.log("Applying filter with conditions:", conditions);
  };

  // Save filter
  const saveFilter = () => {
    console.log("Saving filter:", { name: filterName, conditions });
    setIsEditing(false);
  };

  const operatorOptions = [
    "=",
    "!=",
    ">",
    "<",
    ">=",
    "<=",
    "between",
    "not between",
    "in",
    "not in",
    "contains",
    "not contains",
    "starts with",
    "ends with",
    "matches regex",
    "before",
    "after",
    "on",
    "between dates",
    "day of week",
    "is null",
    "is not null",
  ];

  const customDropdownStyles = {
    colorHeader: "#FFFFFF",
    borderRadius: "8px",
    background: "#4F5660",
    display: "flex",
    padding: "3px 8px",
    alignItems: "center",
    gap: "8px",
  };

  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterHeader}>
        <div className={styles.headerIcon}>
          <DragAndDrop />
        </div>
        <div className={styles.headerTitle}>Factura</div>
        <div className={styles.headerDate}>Fecha</div>
        <DeleteButton action={() => deleteLabel("")} />
      </div>

      <div className={styles.filterBody}>
        <div className={styles.conditionRow}>
          <div className={styles.FiltersLabelOptionsTemplate}>
            <CustomDropdown
              editable={true}
              editing={true}
              options={["id", "expiration", "total", "..."]}
              selectedOption={conditionFirst}
              setSelectedOption={(selected) => setConditionFirst(selected)}
              textStyles={{ ...customDropdownStyles }}
              customStyles={styles.transparentBG}
            />
            <CustomDropdown
              editable={true}
              editing={true}
              options={operatorOptions}
              selectedOption={operators}
              setSelectedOption={(selected) => setOperators(selected)}
              customStyles={styles.transparentBG}
            />
            <input
              type="text"
              placeholder="true"
              value={conditionValue}
              onChange={(e) => setConditionValue(e.target.value)}
            />
          </div>
        </div>

        {/* AddButton & ApplyButton */}
        <div className={styles.actionButtons}>
          <button className={styles.addButton} onClick={addCondition}>
            Añadir condicón
          </button>
          <button className={styles.applyButton} onClick={applyFilter}>
            Aplicar filtro
          </button>
        </div>
      </div>

      <div className={styles.filterFooter}>
        <div className={styles.nameContainer}>
          {isEditing ? (
            <input
              type="text"
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              className={styles.nameInput}
              autoFocus
              onBlur={() => setIsEditing(false)}
              onKeyDown={(e) => e.key === "Enter" && setIsEditing(false)}
            />
          ) : (
            <div className={styles.filterNameContainer}>
              <div className={styles.headerDate} style={{ fontSize: "12px" }}>
                {filterName}
              </div>
              <span className={styles.editIcon}>✎</span>
              <DeleteButton action={() => deleteLabel("")} />
            </div>
          )}
        </div>
        <button className={styles.saveButton} onClick={saveFilter}>
          Guardar filtro
        </button>
      </div>
    </div>
  );
};

export default SelectDataToExport;
