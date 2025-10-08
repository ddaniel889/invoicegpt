import React, { useState, useRef } from "react";
import styles from "../InfoBill.module.css";
import { ReactComponent as ContactsGreenIcon } from "../../../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as Pencil } from "../../../../../assets/pencilEdit.svg";
import Button from "../../../../../components/Button/Button";
import EditableInput from "../../../../../components/EditableInput/EditableInput";
import { setShowModal, setTypeVariableOfAddDiscount } from "../../../../../../../slices/userSlices";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";

const AssetVariables = ({
  variablesData,
  onVariableClick,
  onRemoveVariable,
  stateDoc,
  setStateDoc,
  type,
}) => {
  const {t} = useTranslation("InfoBill");
  const dispatch = useDispatch();
  const [tooltip, setTooltip] = useState({
    visible: false,
    text: "",
    x: 0,
    y: 0,
  });
  const tooltipRef = useRef(null);
  const [editingAsset, setEditingAsset] = useState(false);
  const handleMouseEnter = (e, text) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      text,
      x: rect.left + rect.width / 2,
      y: rect.bottom + 5,
    });
  };

  const handleMouseLeave = () => {
    setTooltip({ visible: false, text: "", x: 0, y: 0 });
  };

  return (
    <div className={styles.variablesContainer}>
      {variablesData && variablesData.length > 0 ? (
        <div className={styles.variablesList}>
          {variablesData.map((tableGroup, tableIndex) => (
            <div key={`table-${tableIndex}`} className={styles.tableGroup}>
              {tableGroup.records.map((variable, variableIndex) => {
                // console.log('variable',variable)
                return (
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
                            {variable.name ||
                              variable.title ||
                              "No tiene nombre"}
                          </div>

                          <div className={styles.variableDescription}>
                            {variable.description || "Sin descripción"}
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.variableInfoMiddleRow} ${editingAsset && styles.variableInfoMiddleRowEditing}`}>
                        <EditableInput
                          // label={'Cant222'}
                          info={"Cant"}
                          customInfo={{
                            fontSize: "12px",
                            color: "#666666 !important",
                          }}
                          nameInput={"quantity"}
                          placeholder={"0.0"}
                         
                          value={variable?.quantity}
                          placeholderSpan={"0.00"}
                          showEditButton={false}
                          inputVisible={true}
                          type="number"
                          externalEditable={editingAsset}
                       
                          onSave={(e) => {
                            if (setStateDoc) {
                              setStateDoc((prevState) => {
                                const currentVariables =
                                  prevState[`${type}Variables`] || [];
                                const updatedVariables = currentVariables.map(
                                  (variableItem) =>
                                    variableItem._id === variable._id
                                      ? {
                                          ...variableItem,
                                          quantity: e.newValue,
                                        }
                                      : variableItem
                                );

                                return {
                                  ...prevState,
                                  [`${type}Variables`]: updatedVariables,
                                };
                              });
                            }
                          }}
                          // onClick={() =>
                          //   setInputsEditing((prev) => ({
                          //     ...prev,
                          //     quantity: !prev.quantity,
                          //   }))
                          // }
                          newFormat={true}
                        />
                        <EditableInput
                          // label={'Cant222'}
                          info={"price"}
                          customInfo={{
                            fontSize: "12px",
                            color: "#666666 !important",
                          }}
                          nameInput={"price"}
                          placeholder={"0.0"}
                          // isEditing={true}
                          value={variable?.price}
                          placeholderSpan={"0.00"}
                          // showEditButton={true}
                          showEditButton={false}
                          
                          inputVisible={true}
                          externalEditable={editingAsset}
                          type="number"
                          onSave={(e) => {
                            if (setStateDoc) {
                              setStateDoc((prevState) => {
                                const currentVariables =
                                  prevState[`${type}Variables`] || [];
                                const updatedVariables = currentVariables.map(
                                  (variableItem) =>
                                    variableItem._id === variable._id
                                      ? { ...variableItem, price: e.newValue }
                                      : variableItem
                                );

                                return {
                                  ...prevState,
                                  [`${type}Variables`]: updatedVariables,
                                };
                              });
                            }
                          }}
                          // onClick={() =>
                          //   setInputsEditing((prev) => ({
                          //     ...prev,
                          //     quantity: !prev.quantity,
                          //   }))
                          // }
                          newFormat={true}
                        />

                        <div className={styles.customLabel}>
                          <p
                            className={`${styles.titleH5} ${styles.titleH5Margin}`}
                          >
                            {t("tax")}
                          </p>
                   
                          <div className={styles.infoCustomLabel}>
                            {!editingAsset ? (
                              <span className={styles.spanGrey}>
                                {variable?.taxQuantity?.quantity || "21.00"}%
                              </span>
                            ) : (
                              <input
                                className={styles.numberInput}
                                type="number"
                                value={variable?.taxQuantity?.quantity}
                                placeholder={"21.00"}
                                 onChange={(e) => {
                                   if (
                                     e.target.value >= 0 &&
                                     e.target.value <= 100
                                   ) {
                                     if (setStateDoc) {
                                       setStateDoc((prevState) => {
                                         const currentVariables =
                                           prevState[`${type}Variables`] || [];
                                         const updatedVariables = currentVariables.map(
                                           (variableItem) =>
                                             variableItem._id === variable._id
                                               ? {
                                                   ...variableItem,
                                                   taxQuantity: { quantity: e.target.value },
                                                 }
                                               : variableItem
                                         );

                                         return {
                                           ...prevState,
                                           [`${type}Variables`]: updatedVariables,
                                         };
                                       });
                                     }
                                   }
                                 }}
                                min={0}
                                max={100}
                                disabled={!editingAsset}
                              />
                            )}

                         
                          </div>
                          {editingAsset && (
                           <Button
                           type="transparent"
                           disabledOption={!editingAsset}
                           action={() => {
                               if (editingAsset) {
                                 dispatch(
                                   setShowModal({
                                     type: "taxQuantity",
                                     father: "newAsset",
                                     taxQuantity: variable.taxQuantity,
                                   })
                                 );
                               }
                               //   setTaxState(true);
                               // }
                           }}
                           headerStyle={{
                             borderRadius: "3.2px",
                             border: " 1px solid #ced4da",
                             background: "#fafafa",
                             width: "100%",
                             justifyContent: "start",
                             padding: "4px",
                             fontSize: "12px",
                           }}
                         >
                           {t("addTax")}
                         </Button>
                       )}
                        </div>


                        <div className={styles.customLabel}>
                          <p className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("retention")}</p>
                    
                          <div className={styles.infoCustomLabel}>
                            {!editingAsset ? (
                              <span className={styles.spanGrey}>{variable?.retentionQuantity?.quantity || "15.00"}%</span>
                            ) : (
                              <input
                                className={styles.numberInput}
                                type="number"
                                value={variable?.retentionQuantity?.quantity}
                                placeholder={"15.00"}
                                 onChange={(e) => {
                                   if (
                                     e.target.value >= 0 &&
                                     e.target.value <= 100
                                   ) {
                                     if (setStateDoc) {
                                       setStateDoc((prevState) => {
                                         const currentVariables =
                                           prevState[`${type}Variables`] || [];
                                         const updatedVariables = currentVariables.map(
                                           (variableItem) =>
                                             variableItem._id === variable._id
                                               ? {
                                                   ...variableItem,
                                                   retentionQuantity: { quantity: e.target.value },
                                                 }
                                               : variableItem
                                         );

                                         return {
                                           ...prevState,
                                           [`${type}Variables`]: updatedVariables,
                                         };
                                       });
                                     }
                                   }
                                 }}

                                min={0}
                                max={100}
                                disabled={!editingAsset}
                              />
                            )}

                            
                          </div>
                          {editingAsset && (
                           <Button
                           type="transparent"
                           disabledOption={!editingAsset}
                           action={() => {
                             if (editingAsset) {
                               // if (typeContainer === "popup") {
                                 dispatch(setShowModal({type: "discountQuantity", father: "newAsset", discountQuantity: variable.retentionQuantity, typeVariable: "retention"}))
                                 dispatch(setTypeVariableOfAddDiscount("retention"))
                               // } else {
                               //   setDiscountState(true)
                               }
                             // }
                           }}
                           headerStyle={{
                             borderRadius: "3.2px",
                             border: " 1px solid #ced4da",
                             background: "#fafafa",
                             width: "100%",
                             justifyContent: "start",
                             padding: "4px",
                             fontSize: "12px"
                           }}
                         >
                           {t("addRetention")}
                         </Button> 
                        )}
                        </div>

                      </div>
                      <div className={styles.variableInfoBottomRow}>
                        <div className={styles.variableBottomLeftRow}>
                          <div
                            className={styles.tableIcon}
                            onMouseEnter={(e) => {
                              handleMouseEnter(
                                e,
                                variable.tableName || "No tiene nombre"
                              );
                            }}
                            onMouseLeave={handleMouseLeave}
                          >
                            <ContactsGreenIcon />
                          </div>
                          <div className={styles.variableBottomLeftRowButtons}>
                          <Button type="white" headerStyle={{padding:""}}>Abrir</Button>
                          <Button type="white" headerStyle={{padding:"0", width:"30px", height:"30px"}} action={() => setEditingAsset((prev) => !prev)}><Pencil/></Button>
                          </div>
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
                );
              })}
            </div>
          ))}
          <Button
            type="white"
            headerStyle={{
              width: "100%",
              borderRadius: "999px",
              marginTop: "10px",
            }}
          >
            Añadir Contacto
          </Button>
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

export default AssetVariables;
