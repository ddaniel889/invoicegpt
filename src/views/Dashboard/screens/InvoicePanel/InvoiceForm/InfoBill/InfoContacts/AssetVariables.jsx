import React from "react";
import styles from "../InfoBill.module.css";
import { ReactComponent as AssetsGreenIcon } from "../../../../../assets/AssetsGreenIcon.svg";
import DeleteButton from "../../../../../components/DeleteButton/DeleteButton";

const AssetVariables = ({ variablesData, onVariableClick, onRemoveVariable }) => {
  return (
    <div className={styles.variablesContainer}>
      <h4 className={styles.variablesTitle}>Variables de Assets</h4>
      {variablesData && variablesData.length > 0 ? (
        <div className={styles.variablesList}>
          {variablesData.map((tableGroup, tableIndex) => (
            <div key={`table-${tableIndex}`} className={styles.tableGroup}>
              <h5 className={styles.tableGroupTitle}>
                Tabla: {tableGroup.tableId}
              </h5>
              {tableGroup.records.map((variable, variableIndex) => (
                <div 
                  key={`var-${tableIndex}-${variableIndex}`}
                  className={styles.variableItem}
                  onClick={() => onVariableClick(variable)}
                >
                  <AssetsGreenIcon className={styles.variableIcon} />
                  <div className={styles.variableContent}>
                    <div className={styles.variableName}>
                      {variable.name || variable.title || 'Sin nombre'}
                    </div>
                    {variable.description && (
                      <div className={styles.variableDescription}>
                        {variable.description}
                      </div>
                    )}
                    {variable.category && (
                      <div className={styles.variableCategory}>
                        Categoría: {variable.category}
                      </div>
                    )}
                    {variable.value && (
                      <div className={styles.variableValue}>
                        Valor: {variable.value}
                      </div>
                    )}
                    {variable.serialNumber && (
                      <div className={styles.variableSerial}>
                        Serial: {variable.serialNumber}
                      </div>
                    )}
                  </div>
                  <DeleteButton 
                    action={() => onRemoveVariable(variable)} 
                    customStyleAssetLine={{height: "17px", width: "17px"}}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.noVariables}>
          No hay variables de assets disponibles
        </div>
      )}
    </div>
  );
};

export default AssetVariables;
