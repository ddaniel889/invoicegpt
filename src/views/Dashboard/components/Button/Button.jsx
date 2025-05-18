import React from "react";
import styles from "./Button.module.css";

const Button = ({
  children,
  type = "green",
  action,
  headerStyle = {},
  disabledOption = false,
  actionCategory,
  fromWhere,
  filteredUserAutomationSelected,
}) => {
  const typeClasses = {
    green: styles.buttonTemplateGreen,
    white: styles.buttonTemplateWhite,
    gray: styles.buttonTemplateGray,
    discard: styles.buttonTemplateDiscard,
    button: styles.buttonTemplateButton,
    border: styles.buttonTemplateBorder,
  };

  return (
    <button
      onClick={actionCategory ? () => actionCategory(true) : action}
      type="button"
      className={`${styles.buttonTemplate} ${typeClasses[type] || ""} ${filteredUserAutomationSelected ? styles.filteredUserAutomationSelected : ""}`}
      style={
        fromWhere
          ? { background: "white", color: "gray", border: "1px solid gray" }
          : headerStyle
      }
      disabled={disabledOption}
    >
      {children}
    </button>
  );
};

export default Button;
