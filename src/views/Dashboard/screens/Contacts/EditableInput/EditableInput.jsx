import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "./EditableInput.module.css";
import { ReactComponent as Minus } from "../../../assets/minus.svg";
import { ReactComponent as Pencil } from "../../../assets/pencilEdit.svg";
import CustomDropdown from "../../../components/CustomDropdown/CustomDropdown";
import { incomeTypeOptions, expenseTypeOptions } from "../../../../../utils/purchaseAndSale";

const PhoneNumberInput = ({ isEditing, onDelete, onChange }) => {
  return (
    <div className={styles.phoneContainer}>
      <select disabled={!isEditing}>
        <option value="34">España, (+34)</option>
        <option value="1">Estados Unidos, (+1)</option>
        <option value="52">México, (+52)</option>
        <option value="54">Argentina, (+54)</option>
        <option value="55">Brasil, (+55)</option>
        <option value="44">Reino Unido, (+44)</option>
        <option value="33">Francia, (+33)</option>
        <option value="49">Alemania, (+49)</option>
      </select>
      <input type="text" placeholder="000 000 000" disabled={!isEditing} />
      <div
        className={styles.delete}
        onClick={onDelete}
        style={{ background: !isEditing && "#dd7a84" }}
      >
        <Minus className={styles.icon} />
      </div>
    </div>
  );
};
const Categories = ({ onChange, isEditing }) => {
  return (
    <div>
      <select onChange={onChange} disabled={!isEditing}>
        <option value="34">España, (+34)</option>
        <option value="1">Estados Unidos, (+1)</option>
        <option value="52">México, (+52)</option>
        <option value="54">Argentina, (+54)</option>
        <option value="55">Brasil, (+55)</option>
        <option value="44">Reino Unido, (+44)</option>
        <option value="33">Francia, (+33)</option>
        <option value="49">Alemania, (+49)</option>
      </select>
    </div>
  );
};

const EditableInput = ({
  label,
  nameInput,
  placeholderInput,
  children,
  type = "text",
  onClick,
  isEditing,
  value,
  onChange,
  options = true,
  phone = false,
  rigthText,
  newFormat,
  optionsDropdown,
  containerType,
  inputVisible,
  placeholderSpan,
  pencilPetit,
  showEditButton = true,
  onBlur,
  onKeyDown,
  placeholderCustom,
  purchaseOrder,
  customSpan,
  customInput,
  placeholderColor,
  customLabelEditableInput,
  doubleInput,
  customInputTextareaContainer,
  placeholderInput2,
  spanInput2,
  customSpan2,
  onChange2,
  value2,
  father,
  customSelectedOption,
  typeOfOptions,
  disabled
}) => {
  const [phoneInputs, setPhoneInputs] = useState([]);
  const [t] = useTranslation("InfoContact");

  const toggleEditing = () => {
    onClick();
  };

  const addPhoneNumberInput = () => {
    setPhoneInputs((prevInputs) => [
      ...prevInputs,
      <PhoneNumberInput
        onChange={onChange}
        key={prevInputs.length}
        isEditing={isEditing}
        onDelete={() => removePhoneNumberInput(prevInputs.length)}
      />,
    ]);
  };

  const removePhoneNumberInput = (index) => {
    if (isEditing)
      setPhoneInputs((prevInputs) => prevInputs.filter((_, i) => i !== index));
  };

  return (
    <label className={`${styles.labelEditableInput} ${purchaseOrder && styles.purchaseOrder}`} style={customLabelEditableInput} >
      <div className={styles.row}>
        <p style={{ fontSize: containerType === 'popup' &&  "12px" }}>
          <strong>{label} </strong>
          {rigthText && <span className={styles.rigthText}>{rigthText}</span>}
        </p>
        <div style={{ display: "flex", gap: "10px" }}>
          {options && !newFormat && (
            <div className={styles.button} onClick={!disabled ? toggleEditing : undefined}>
              {isEditing ? t("save") : t("edit")}
            </div>
          )}
          {phone && (
            <div className={styles.button} onClick={addPhoneNumberInput}>
              {t("addNew")}
            </div>
          )}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexDirection: phone && "column",
          width: inputVisible && "100%",
        }}
      >
        {type === "categories" ? (
          <Categories onChange={onChange} isEditing={isEditing} />
        ) : phone === true ? (
          <>
            {phoneInputs.map((input, index) => (
              <PhoneNumberInput
                key={index}
                isEditing={isEditing}
                onDelete={() => removePhoneNumberInput(index)}
              />
            ))}
            <PhoneNumberInput
              isEditing={isEditing}
              onDelete={() => removePhoneNumberInput(phoneInputs.length)}
            />
          </>
        ) : type == "dropdown" ? (

          father === "purchaseAndSale" ? (
            <div className={styles.spanAndInput}>
            <div className={styles.spanAndPencil}>
          <span>{t(value) || placeholderInput}</span>
          {newFormat && showEditButton && (
          <div className={styles.buttonEdit} onClick={ !disabled ? toggleEditing : undefined}>
            <Pencil />
          </div>
        )}
        </div>
        {isEditing && (
            <CustomDropdown
                        options={typeOfOptions === "income" ? incomeTypeOptions : typeOfOptions === "expense" ? expenseTypeOptions : []}
                        selectedOption={customSelectedOption}
            setSelectedOption={(option) =>
              onChange(option)
            }
                        height="31px"
                        father="typeIncome"
                        placeholder={typeOfOptions === "" ? t("chooseType") :  t("unclassified") }
                        customdropdownContainerStyles={{ width: "100%" }}
                        customStylesOptions={{background: "white", height: "230px",
                          overflowY: "scroll", scrollbarWidth: "none", // Firefox
                          msOverflowStyle: "none", // IE and Edge
                          WebkitScrollbar: "none" // Chrome, Safari, Opera}}
                        }}
                        generalStyleFilterSort={{
                          width: "auto",
                          color: "#757575",
                        }}
                        textStyles={{
                          color: "#757575",
                          fontSize: "14px",
                          userSelect: "none",
                        }}
                        arrowColorCustom={"#757575"}
                      />)}
                      </div>
          ) : 
          inputVisible && containerType !== 'popup' ? (
            <div className={styles.spanAndInput}>
              <div className={styles.spanAndPencil}>
            <span>{value || placeholderInput}</span>
            {newFormat && showEditButton && (
            <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
              <Pencil />
            </div>
          )}
          </div>
            {isEditing && (
            <CustomDropdown
             height="25px"
             customSelectedOption={{
              color:"#676767",
            }}
            textStyles={{
              fontSize:"12px",
              color:"#676767",
              colorHeader:"#676767",
            }}
            arrowSizeCustom={12}
            customdropdownContainerStyles={{width: "90%"}}
              arrowColorCustom={"#676767"}
            options={optionsDropdown}
            customStyles={styles.noPadding}
            selectedOption={value }
            setSelectedOption={(option) =>
              onChange(option)
            }
          />
          )}
       
        </div>
        ) : (
          <>
          {!isEditing ? (
            <span>{value || placeholderInput}</span>
          ) : (
            <CustomDropdown
            options={optionsDropdown}
            customStyles={styles.noPadding}
            selectedOption={value }
            setSelectedOption={(option) =>
              onChange(option)
            }
          />
          )}
          {newFormat && showEditButton && (
            <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
              <Pencil />
            </div>
          )}
        </>
        )
        ) : type == "textarea" ? (

          inputVisible && containerType !== 'popup' ? (

            <div className={styles.spanAndInput}>
           <div className={styles.spanAndPencil}>
  <span>{value || placeholderSpan}</span>
  {showEditButton && (
  <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
                <Pencil />
              </div>
              )}
              </div>

              {  isEditing && (
              <textarea
                type={type}
                placeholder={placeholderInput}
                value={value}
                name={nameInput}
                onChange={onChange}
                className={`${newFormat && styles.newFormatInputTextarea} ${styles.textarea}`}
              ></textarea>
        ) }
          
           
          </div>
            
          ) : (
            <>
            {!isEditing ? (
              <span>{value || placeholderInput}</span>
            ) : (
              <textarea
                type={type}
                placeholder={placeholderInput}
                value={value}
                disabled={!isEditing}
                name={nameInput}
                onChange={onChange}
                className={newFormat && styles.newFormatInputTextarea}
              ></textarea>
            )}
            {newFormat && showEditButton && (
              <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
                <Pencil />
              </div>
            )}
          </>
          )
         
        ) : (
          <div
            className={`${newFormat && styles.inputTextareaContainer} ${inputVisible && styles.inputTextareaContainerVisible}`}
            style={{
              width: isEditing && "100%", ...customInputTextareaContainer
            }}
          >
           { containerType === 'popup' && (!isEditing ? (
            <div className={styles.textPopupContainer}>
              <span>{value || placeholderInput}</span>
            {showEditButton && (
            <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
                <Pencil />
              </div>
            )}
            </div>
            ) : (
        
              <div className={styles.inputPopupContainer} >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'start' }}>
               <span style={{width:"auto"}}>{value || placeholderInput}</span>
               {showEditButton && (
               <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
                <Pencil />
              </div>
              )}
                  </div>
              <input style={{ ...customInput, '--placeholder-color': placeholderColor }}
                type={type}
                placeholder={placeholderInput}
                value={value}
                disabled={!isEditing}
                name={nameInput}
                onChange={onChange}
                className={newFormat && styles.newFormatInputTextarea}
              />
              </div>
            )) }
            { containerType !== 'popup' && inputVisible ? (
              <div className={styles.spanAndInput}>
               <div className={styles.spanAndPencil}>
  <span style={customSpan}>{value || placeholderSpan}{nameInput === "baseImport" && " EUR"} {nameInput === "currency" && " €"} </span>
  {showEditButton && (
  <div className={styles.buttonEdit} onClick={!disabled ? toggleEditing : undefined}>
                <Pencil />
              </div>
              )}
              </div>
              {isEditing && (
                <input style={{ ...customInput, '--placeholder-color': placeholderColor }}
                type={type}
                placeholder={placeholderInput}
                value={value}
                name={nameInput}
                onChange={onChange}
                className={`${newFormat && styles.newFormatInputTextarea} ${type === "number" && styles.numberInput}`}
              />
              )}
              </div>

            ): doubleInput ? (containerType !== 'popup' && (!isEditing ? (
              <div className={styles.doubleSpanContainer}>
              <span style={customSpan} className={placeholderCustom && styles.placeholderCustom}>{value || placeholderInput} {nameInput === "percentage" && "%"} </span>
              <span style={customSpan2} className={placeholderCustom && styles.placeholderCustom}>{nameInput === "currency" && "-"} {value2 || spanInput2} {nameInput === "currency" && " €"} </span>
              </div>
            ) : (
              <div className={styles.doubleInputContainer}>
              <input style={{ ...customInput, '--placeholder-color': placeholderColor }}
                type={type}
                placeholder={placeholderInput}
                value={value}
                disabled={!isEditing}
                name={nameInput}
                onChange={onChange}
                className={`${newFormat && styles.newFormatInputTextarea} ${placeholderCustom && styles.placeholderCustom}`}
                onBlur={onBlur}
                onKeyDown={onKeyDown}
              />
              <input style={{ ...customInput, '--placeholder-color': placeholderColor }}
                type={type}
                placeholder={placeholderInput2}
                value={value2}
                disabled={!isEditing}
                name={nameInput}
                onChange={onChange2}
                className={`${newFormat && styles.newFormatInputTextarea} ${placeholderCustom && styles.placeholderCustom}`}
                onBlur={onBlur}
                onKeyDown={onKeyDown}
              />
                 <span className={styles.percentageSpanInput}>€</span>
              </div>
            ))) : 
              (containerType !== 'popup' && (!isEditing ? (
              <span style={customSpan} className={placeholderCustom && styles.placeholderCustom}>{value || placeholderInput} {nameInput === "percentage" && "%"} </span>
            ) : (
              <>
              <input style={{ ...customInput, '--placeholder-color': placeholderColor }}
                type={type}
                placeholder={placeholderInput}
                value={value}
                disabled={!isEditing}
                name={nameInput}
                onChange={onChange}
                className={`${newFormat && styles.newFormatInputTextarea} ${placeholderCustom && styles.placeholderCustom}`}
                onBlur={onBlur}
                onKeyDown={onKeyDown}
              />
              {nameInput === "percentage" && <span className={styles.percentageSpanInput}>%</span>}
              </>
            )))}

            {newFormat && !inputVisible && showEditButton && (
              containerType !== 'popup' &&(
              <div className={`${styles.buttonEdit} ${pencilPetit && styles.pencilPetit}`} onClick={!disabled ? toggleEditing : undefined}>
                <Pencil />
              </div>)
            )}
          </div>
        )}
        {children}
      </div>
    </label>
  );
};

export default EditableInput;
