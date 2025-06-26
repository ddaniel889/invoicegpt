import React from "react";
import LabelParameters from "../LabelParameters";
import styles from "../CreateParameterPopup.module.css";
const Email = ({
  parameterData,
  handleChange,
  editingInput,
  setEditingInput,
}) => {
  return (
    <div>
      <LabelParameters
        value={parameterData.number}
        text={"email"}
        editingInput={editingInput}
        setEditingInput={setEditingInput}
      >
        <input
          type="text"
          value={parameterData?.email}
          name={"number"}
          onChange={handleChange}
          placeholder="@"
          className={styles.inputParameter}
        />
      </LabelParameters>
    </div>
  );
};

export default Email;
