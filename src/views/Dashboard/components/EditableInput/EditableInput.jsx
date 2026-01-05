import { useTranslation } from "react-i18next";
import React, { useState, useRef, useEffect } from "react";
import styles from "./EditableInput.module.css";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";

const EditableInput = ({
  label,
  initialValue = "",
  value,
  onSave,
  type = "text",
  verify = false,
  name,
  placeholder,
  placeholderSpan,
  labelOptions = false,
  options = false,
  readOnly,
  isTextarea = false, 
  typeclient = false,
  info,
  onEnter,
  oneRow=false,
  limit = 10000000000,
  showLimit,
  labelClassName,
  textareaInputClassname,
  newFormat,
  disabled,
  showEditButton,
  onClick,
  inputVisible,
  sameLine,
  customInput,
  customPlaceholder,
  customInfo,
  symbol,
  customLabel,
  customEditableInput,
  onBlur,
  externalEditable
}) => {
  const { t } = useTranslation("accountSetting");
  const [sectionSelected, setSectionSelected] = useState(0);

  const [editable, setEditable] = useState(externalEditable);
  const [newValue, setNewValue] = useState(value);
  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    setEditable(externalEditable);
    if (editable) {
      onSave({ name, newValue });
    }
  }, [externalEditable]);

  const inputRef = useRef(null);

  useEffect(() => {
    if (editable) {
      inputRef.current?.focus();
      if (isTextarea) {
        inputRef.current.style.height = "auto"; 
        inputRef.current.style.height = inputRef.current.scrollHeight + "px";
      }
    }
  }, [editable, newValue]);
  useEffect(() => {
    setNewValue(value);
  }, [value]); 

  useEffect(() => {
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailError(
        emailRegex.test(newValue) ? "" : t('emailAddressNotValid')
      );
    }
  }, [newValue]);
  const handlePasswordVerify = () => {
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+={}\-;:'",.<>?]{8,}$/;
    setPasswordError(
      passwordRegex.test(newValue)
        ? ""
        : t('8CharacterAtLeast')
    );
  };

  const handleEditClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (editable) {
      onSave({ name, newValue });
    }
    setEditable((prev) => !prev);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && onEnter) {
      e.preventDefault(); 
      onEnter(newValue); 
      setEditable(false);
    }
  };
  const handleBlur = (e) => {
    if (onBlur) {
      onBlur(newValue);
      setEditable(false);
    }
  };
  return (
    <div className={styles.editableInputContainer} style={{
      flexDirection:oneRow ? '':'column'
    }}>
      {info && (
      <div className={`${styles.editableInputHeader} ${newFormat && styles.editableInputHeaderNewFormat} ${sameLine && styles.editableInputHeaderSameLine}`} >
        <p>
          {!labelOptions && <span className={labelClassName} style={customLabel}>{label}</span>}{" "}
          {info && <span className={styles.info} style={customInfo}>{info}</span>}
        </p>
        {!oneRow && !inputVisible && showEditButton !== false && (
          <div
          className={styles.button}
            onMouseDown={handleEditClick}
            style={{ cursor: readOnly ? "not-allowed" : "pointer" }}
          >
            {newFormat ? <Pencil /> : editable ? t('save') : t('edit')}
          </div>
        )}
      </div>
      )}

      <div className={`${styles.editableInput} ${inputVisible && styles.editableInputVisible}`} style={{...customEditableInput}}>
      {!options && oneRow && showEditButton !== false && (
          <div
          className={styles.button}
            onMouseDown={handleEditClick}
            style={{ cursor: readOnly ? "not-allowed" : "pointer" }}
          >
            {newFormat ? <Pencil /> :editable ? t('save') : t('edit')}
          </div>
        )}
        {initialValue !== "" && <span>{initialValue}</span>}
        {isTextarea ? (
          <textarea
            ref={inputRef}
            placeholder={placeholderSpan && editable ? placeholderSpan : placeholder || placeholder}
            name={name}
            value={newValue}
            onKeyDown={handleKeyDown} 
            onChange={(e) => {
              const value = e.target.value;
            
              if (value?.length <= newValue?.length || value?.length <= limit) {
                setNewValue(value);
              }
            }}
            readOnly={readOnly !== undefined ? readOnly : !editable}
            className={`${styles.textarea} ${textareaInputClassname}`} 
            onBlur={handleBlur}
          />
        ) : (
          <div className={` ${symbol && styles.inputWithSymbol} ${customPlaceholder == "black" && styles.customPlaceholderBlack}`} style={{ display: "flex", gap: "20px" , width: inputVisible && editable ? "100%" : "auto" }}>
            {" "}
            <input
              ref={inputRef}
              type={type}
              placeholder={ placeholderSpan && (!editable ? placeholderSpan : placeholder )|| placeholder}
              name={name}
              value={newValue}
              onChange={(e) => {
                const value = e.target.value;
              
                if (value?.length <= newValue?.length || value?.length <= limit) {
                  setNewValue(value);
                }
              }}
              readOnly={readOnly !== undefined ? readOnly : !editable}
              className={`${styles.inputTypeClient} ${textareaInputClassname}`}
              style={customInput}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
            />
            {symbol && <span className={!editable && styles.symbol}>{symbol}</span>}
            {typeclient && (
              <div
                className={`${styles.typeClient} ${readOnly ? styles.typeClientActivate : styles.typeClientDisabled}`}
              >
                <button
                  className={sectionSelected == 0 && styles.selected}
                  onClick={() => setSectionSelected(0)}
                  type="button"
                  disabled={readOnly}
                >
                  {t('servicio')}
                </button>
                <button
                  className={sectionSelected == 1 && styles.selected}
                  onClick={() => setSectionSelected(1)}
                  type="button"
                  disabled={readOnly}
                >
                  {t('product')}
                </button>
              </div>
            )}
          </div>
        )}
        {verify && editable && (
          <span
            className={styles.verify}
            onClick={handlePasswordVerify}
            style={{ cursor: "pointer" }}
          >
            {t("verify")}
          </span>
        )}

{inputVisible && showEditButton !== false && (
          <div
          className={styles.button}
            onMouseDown={handleEditClick}
            style={{ cursor: readOnly ? "not-allowed" : "pointer" }}
          >
            { newFormat ? <Pencil /> : editable ? t('save') : t('edit')}
          </div>
        )}
      </div>
      {limit && showLimit&& (
        <span className={styles.limit}>
          {newValue?.length || 0}/{limit}
        </span>
      )}
      {emailError && <span className={styles.error}>{emailError}</span>}
      {passwordError && <span className={styles.error}>{passwordError}</span>}
    </div>
  );
};

export default EditableInput;