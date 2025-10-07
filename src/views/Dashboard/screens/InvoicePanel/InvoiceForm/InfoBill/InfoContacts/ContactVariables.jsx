import React, { useState, useRef, useEffect } from "react";
import styles from "../InfoBill.module.css";
import { ReactComponent as ContactsGreenIcon } from "../../../../../assets/ContactsGreenIcon.svg";
import DeleteButton from "../../../../../components/DeleteButton/DeleteButton";
import Button from "../../../../../components/Button/Button";

const ContactVariables = ({
  variablesData,
  onVariableClick,
  onRemoveVariable,
}) => {
  const [tooltip, setTooltip] = useState({ visible: false, text: '', x: 0, y: 0 });
  const tooltipRef = useRef(null);

  const handleMouseEnter = (e, text) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      text,
      x: rect.left + rect.width / 2,
      y: rect.bottom + 5
    });
  };

  const handleMouseLeave = () => {
    setTooltip({ visible: false, text: '', x: 0, y: 0 });
  };

  // console.log('variablesData',variablesData)
  return (
    <div className={styles.variablesContainer}>
      {variablesData && variablesData.length > 0 ? (
        <div className={styles.variablesList}>
          {variablesData.map((tableGroup, tableIndex) => (
            <div key={`table-${tableIndex}`} className={styles.tableGroup}>
              {tableGroup.records.map((variable, variableIndex) => {
                // console.log('variable',variable)
                return(
                  <div
                  key={`var-${tableIndex}-${variableIndex}`}
                  className={styles.variableItem}
                  onClick={() => onVariableClick(variable)}
                >
                  {/* <ContactsGreenIcon className={styles.variableIcon} /> */}
                  <div className={styles.variableContent}>
                    <div className={styles.variableInfoTopRow}>
                      <div className={styles.variableIconContainer}>
                        {variable.image ? (
                          <img src={variable.image} alt={variable.name} />
                        ) : (
                          <div className={styles.variableIconDefault}></div>
                        )}
                      </div>
                      <div className={styles.variableNameDescriptionRow}>
                        <div className={styles.variableName}>
                          {variable.name || variable.title || "No tiene nombre"}
                        </div>
  
                        <div className={styles.variableDescription}>
                          {variable.description || "Sin descripción"}
                        </div>
                      </div>
                    </div>
  
                    <div className={styles.variableInfoBottomRow}>
                      <div className={styles.variableBottomLeftRow}>
                        <div 
                          className={styles.tableIcon}
                          onMouseEnter={(e) =>{
                            handleMouseEnter(e, variable.tableName || 'No tiene nombre')
                          }}
                          onMouseLeave={handleMouseLeave}
                        >
                          <ContactsGreenIcon />
                        </div>
                        <Button type="white">Abrir</Button>
                      </div>
                      <div className={styles.variableBottomRightRow}>
                        <Button type="white">...</Button>
                        <Button>Guardar</Button>
                      </div>
                    </div>
                  </div>
                  {/* <DeleteButton 
                    action={() => onRemoveVariable(variable)} 
                    customStyleAssetLine={{height: "17px", width: "17px"}}
                  /> */}
                </div>
                )
              })}
            </div>
          ))}
          <Button type="white" headerStyle={{width: "100%", borderRadius: "999px", marginTop: "10px"}}>Añadir Contacto</Button>
        </div>
      ) : (
        <div className={styles.noVariables}>
          No hay variables de contacto disponibles
        </div>
      )}
      
      {/* Tooltip personalizado */}
      {tooltip.visible && (
        <div
          ref={tooltipRef}
          className={styles.tooltip}
          style={{
            left: tooltip.x,
            top: tooltip.y,
          }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
};

export default ContactVariables;
