import React from "react";
import styles from "./SkeletonScreen.module.css";
const SkeletonScreen = ({
  handleDragOver,
  handleDrop,
  handleFileChange,
  placeholder = "Selecciona un archivo o arrastra",
  labelText = "Selecciona un archivo o arrastra y suelta",
  helperText = "Gestiona todos tus documentos fácilmente.",
  inputId = "CustomFileInput",
  showInput = true,
  enableLabelClick = true,
  onLabelClick,
  file
}) => {


  return (
    <div
      className={styles.inputContainer}
      onDragOver={(e) => handleDragOver(e)}
      onDrop={(e) => handleDrop(e)}
    >
      {}
      {showInput && (
        <input
          type="file"
          onChange={handleFileChange}
          placeholder={placeholder}
          id={inputId}
        />
      )}
      <label
        onClick={() => {
          if (enableLabelClick) {
            document.querySelector(`#${inputId}`).click();
            onLabelClick();
          }
        }}
      >
         {/* {file ? (
        <div>
          <p><strong>Archivo recibido:</strong> {file.name}</p>
          {file.type.startsWith("image/") && (
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              style={{ maxWidth: "100%", maxHeight: "200px", marginTop: "10px" }}
            />
          )}
        </div>
      ) : (
       <><p>{labelText}</p> <span>{helperText}</span></>
      )} */}
        <p>{labelText}</p> <span>{helperText}</span>
      </label>
    </div>
  );
};

export default SkeletonScreen;
