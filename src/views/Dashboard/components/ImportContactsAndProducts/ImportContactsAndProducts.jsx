import React, { useRef, useState } from "react";
import styles from "./ImportContactsAndProducts.module.css";
import { ReactComponent as DownloadIcon } from "../../assets/uploadIconGreen.svg";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import * as XLSX from "xlsx";
import DeleteButton from "../DeleteButton/DeleteButton";

const formatFileSize = (size) => {
  if (size < 1024) {
    return `${size} bytes`;
  } else if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} KB`; // Convertir a KB
  } else {
    return `${(size / (1024 * 1024)).toFixed(2)} MB`; // Convertir a MB
  }
};

const ImportContactsAndProducts = ({
  state,
  text, // 'contactos', 'assets' o 'transacciones'
  isAnimating,
  quantity,
  data,
  selectedOption,
  selectedData,
}) => {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dataFile, setDataFile] = useState([]);
  const [messageInput, setMessageInput] = useState(
    "Selecciona o arrastra tu archivo"
  );
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDataRow, setSelectedDataRow] = useState([]);
  const [fileInfo, setFileInfo] = useState("");
  console.log(selectedDataRow);
  const handleButtonClick = () => {
    if (uploadedFile) {
      setUploadedFile(null);
      setFileInfo(null);
      setMessageInput("Selecciona o arrastra tu archivo"); // Cancelar subida
      setDataFile([]);
      setSelectedRows([]);
    } else {
      console.log(uploadedFile);
      fileInputRef.current.click(); // Subir archivo
    }
  };
  const validateFirstRow = (firstRow, text) => {
    console.log("campos de contacto:", firstRow);
    if (text === "contactos") {
      const requiredContactFields = [
        "ID",
        "contact Name",
        "company Phone Number",
      ];
      const hasRequiredFields = requiredContactFields.every((field) => {
        console.log(field);
        return firstRow.includes(field);
      });

      if (!hasRequiredFields) {
        alert("El archivo debe contener las columnas: Nombre, ID y Teléfono.");
        return false;
      }
    } else if (text === "assets") {
      const requiredAssetFields = [
        "Código",
        "Nombre o Descripción",
        "Cantidad",
      ];
      const hasRequiredFields = requiredAssetFields.every((field) => {
        return firstRow.includes(field);
      });
      if (!hasRequiredFields) {
        alert(
          "El archivo debe contener las columnas: Código, Nombre o Descripción y Cantidad."
        );
        return false;
      }
    } else if (text === "transacciones") {
      const requiredTransactionFields = [
        "ID",
        "date",
      ];
      const hasRequiredFields = requiredTransactionFields.every((field) =>
      {
        return firstRow.includes(field)
      }
      );
      if (!hasRequiredFields) {
        alert(
          "El archivo debe contener las columnas: ID, Fecha y Vencimiento."
        );
        return false;
      }
    }
    return true;
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    console.log("chao");
    if (file) {
      const validExtension =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      console.log("hola");
      if (file.type !== validExtension) {
        alert("Por favor, selecciona un archivo con extensión .xlsx");
        event.target.value = ""; // Resetea el input para evitar que suba archivos inválidos
        return;
      }

      // Leer el archivo y contar filas con información
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0]; // Primera hoja
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        // Validaciones de la primera fila
        const firstRow = jsonData[0];
        if (!validateFirstRow(firstRow, text)) {
          event.target.value = ""; // Resetea el input
          return;
        }

        // Filtrar filas vacías
        const nonEmptyRows = jsonData.filter((row) =>
          row.some((cell) => cell !== null && cell !== undefined && cell !== "")
        );
        setDataFile(nonEmptyRows);
        if (nonEmptyRows.length === 0) {
          setFileInfo("El archivo no contiene información.");
          event.target.value = ""; // Resetea el input
          return;
        }
        setDataFile(nonEmptyRows);

        // Actualizar el estado de uploadedFile con el nombre y tamaño del archivo
        setUploadedFile({ name: file.name, size: file.size });
        setFileInfo(
          `${file.name}, Se han encontrado ${nonEmptyRows.length} ${text}`
        );
      };

      reader.readAsArrayBuffer(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };
  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    const file = event.dataTransfer.files[0];
    if (file) {
      const validExtension =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      if (file.type !== validExtension) {
        alert("Por favor, arrastra un archivo con extensión .xlsx");
        return;
      }

      // Leer el archivo y contar filas con información
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0]; // Primera hoja
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        // Validaciones de la primera fila
        const firstRow = jsonData[0];
        if (!validateFirstRow(firstRow, text)) {
          return;
        }

        // Filtrar filas vacías
        const nonEmptyRows = jsonData.filter((row) =>
          row.some((cell) => cell !== null && cell !== undefined && cell !== "")
        );

        if (nonEmptyRows.length === 0) {
          setFileInfo("El archivo no contiene información.");
          return;
        }
        setDataFile(nonEmptyRows);
        // Actualizar el estado de uploadedFile con el nombre y tamaño del archivo
        setUploadedFile({ name: file.name, size: file.size });
        setFileInfo(
          `${file.name}, Se han encontrado ${nonEmptyRows.length} ${text}`
        );
      };

      reader.readAsArrayBuffer(file);
    }
  };
  const getFilePath = (text) => {
    switch (text) {
      case "assets":
        return require("../../assets/Plantillas/TemplateProductos.xlsx");
      case "contactos":
        return require("../../assets/Plantillas/TemplateContactos.xlsx");
      default:
        return null;
    }
  };

  const filePath = getFilePath(text);

  const handleDownload = () => {
    if (filePath) {
      const link = document.createElement("a");
      link.href = filePath;
      link.download = `muestra-${text}.xlsx`;
      link.click();
    } else {
      alert("No hay archivo de muestra disponible para esta opción.");
    }
  };
  // Función para aplicar los filtros
  const applyFilters = (data) => {
    return data.filter((item) => {
      console.log("Evaluando item:", item);

      // Filtro por Estado (solo para clientes o assets, ajustado según 'text')
      if (selectedOption.Estado !== "Todos") {
        if (!item.state || !item.state.includes(selectedOption.Estado)) {
          console.log("eliminado");
          return false; // Si no existe el estado o no contiene el valor, se filtra
        }
      }

      // Filtro por Generado (si el valor es distinto de "2")

      console.log(item);
      // Filtro por Moneda Preferida (solo para clientes y assets)
      if (
        selectedOption["Moneda Preferida"] &&
        item.preferredCurrency && // Verificar que preferredCurrency no esté vacío
        item.preferredCurrency !== selectedOption["Moneda Preferida"]
      ) {
        console.log("eliminado moneda");
        console.log(item.preferredCurrency);
        console.log(selectedOption["Moneda Preferida"]);
        return false;
      }

      // Filtro por Categoría (solo para transacciones)
      if (
        selectedOption.Categoria !== "Todos" &&
        item.doc?.totalData?.description[1] !== selectedOption.Categoria
      ) {
        console.log("eliminado categoria");
        return false;
      }

      // Filtro por Fecha (compara invoiceIssueDate con la fecha seleccionada en selectedOption)
      if (
        selectedOption.Fecha !== "Todos" &&
        item.doc?.totalData?.invoiceIssueDate !== selectedOption.Fecha
      ) {
        console.log("eliminado fecha");
        return false;
      }

      // Filtro por Fecha de Vencimiento (compara expirationDate con la fecha de vencimiento seleccionada en selectedOption)
      if (
        selectedOption["Fecha de Vencimiento"] !== "Todos" &&
        item.doc?.totalData?.expirationDate !==
          selectedOption["Fecha de Vencimiento"]
      ) {
        console.log("eliminado fecha vencimiento");
        return false;
      }

      return true;
    });
  };
  // Función para aplicar el orden alfabético (generalizado)
  const sortData = (data) => {
    const sortedData = [...data];

    // Determina qué propiedad usar para el orden alfabético
    sortedData.sort((a, b) => {
      let aValue, bValue;

      // Para clientes, usa `clientName`
      if (a.clientName) {
        aValue = a.clientName;
        bValue = b.clientName;
      }
      // Para assets, usa `productDescription[0]`
      else if (a.productDescription) {
        aValue = a.productDescription[0];
        bValue = b.productDescription[0];
      }
      // Para transacciones, usa `desc[0]`
      else if (a.doc && a.doc.totalData && a.doc.totalData.description) {
        aValue = a.doc.totalData.description[0];
        bValue = b.doc.totalData.description[0];
      }

      // Realiza la comparación alfabética
      if (selectedOption["Orden Alfabético"] === "A-Z") {
        return aValue?.localeCompare(bValue);
      } else if (selectedOption["Orden Alfabético"] === "Z-A") {
        return bValue?.localeCompare(aValue);
      }

      return 0; // Si no hay opción de ordenamiento, no se cambia el orden
    });

    return sortedData;
  };

  console.log(selectedOption);
  const handleDownloadExcel = () => {
    const dataNew = selectedData?.length >= 1 ? selectedData : data;
    console.log(dataNew);
    // Filtramos los datos según los filtros seleccionados
    // let filteredData = applyFilters(dataNew);
    let filteredData = dataNew;
    console.log(filteredData);

    // Aplicamos el orden alfabético
    filteredData = sortData(filteredData);
    console.log(filteredData);
    // Transformar `filteredData` a un formato adecuado para Excel (array de objetos)
    const formattedData = filteredData.map((item) => {
      console.log("itemitemitem", item);
      if (text === "contactos") {
        // Clientes
        return {
          ID: item._id,
          "contact Name": item.contactName,
          Email: Array.isArray(item.email) ? item.email.join(", ") : item.email,
          "company Phone Number": item.companyPhoneNumber,
          "Company Address": item.companyAddress,
          "Tax Number": item.contactCif,
          "Card Number": item.cardNumber,
          "Preferred Currency": item.preferredCurrency,
          State: item.state,
        };
      } else if (text === "assets") {
        // Productos
        return {
          ID: item._id,
          "Nombre o Descripción": item.name,
          "Product Description": item.description,
          Supplier: item?.supplier_name,
          Código: item?.code,
          Category: item?.category,
          Cantidad: item.quantity,
          Generated: item.generated,
          "Max Price": item.maxPrice,
          "Min Price": item.minPrice,
          "Average Price": item.averagePrice,
        };
      } else if (text === "transacciones") {
        // Transacciones
        return {
          ID: item._id,
          date: item.date,
          year: item.year,
          month: item.month,
          day: item.day,
          number: item.number,
          total: item.total,
          discount: item.discount,
          partial: item.partial,
          discount: item.discount,
          tax: item.tax,
          // "Total Amount": item.doc.totalData.totalAmount,
          // "Invoice Issue Date": item.doc.totalData.invoiceIssueDate,
          // "Expiration Date": item.doc.totalData.expirationDate,
          // "Payment Method": item.doc.totalData.payMethod,
          // Status: item.doc.totalData.status,
          // Tag: item.doc.totalData.tag,
        };
      }
      return {}; // Fallback
    });

    // Crear una nueva hoja de cálculo con los datos filtrados y ordenados
    const ws = XLSX.utils.json_to_sheet(formattedData);

    // Crear un libro de trabajo con la hoja
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, text); // Usamos 'text' para el nombre de la hoja

    // Descargar el archivo como .xlsx
    XLSX.writeFile(wb, `${text}_data.xlsx`);
  };

  const handleRowSelect = (rowIndex) => {
    setSelectedRows((prevSelected) => {
      const newSelected = prevSelected.includes(rowIndex)
        ? prevSelected.filter((index) => index !== rowIndex)
        : [...prevSelected, rowIndex];

      // Actualizar el estado de selectedData basado en selectedRows
      const newData = newSelected.map((index) => dataFile[index + 1]); // +1 para omitir el encabezado
      setSelectedDataRow(newData);
      return newSelected;
    });
  };

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      const allSelected = dataFile.slice(1).map((_, index) => index);
      setSelectedRows(allSelected);
      setSelectedDataRow(dataFile.slice(1)); // Almacenar toda la información de las filas seleccionadas
    } else {
      setSelectedRows([]);
      setSelectedDataRow([]); // Limpiar el estado de selectedData
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.bg} onClick={() => state(false)}></div>

      <div
        className={`${styles.importContainer}  ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
      >
        <HeaderCard title={`Importar ${text}`} setState={state}>
          <Button type="white" action={() => setShowDiscardChange(true)}>
            Cancelar
          </Button>
          {uploadedFile ? (
            <Button>Importar</Button>
          ) : (
            <Button action={handleDownloadExcel}>
              Exportar (
              {selectedData?.length >= 1 ? selectedData?.length : quantity})
            </Button>
          )}
        </HeaderCard>
        <div className={styles.importContent}>
          <div className={styles.dropZoneContainer}>
            <div
              className={`${styles.dropZone} ${dragging ? styles.dragging : ""}`}
              onClick={handleButtonClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <DownloadIcon />
              <button type="button" className={styles.uploadButton}>
                {uploadedFile ? "Cancelar" : "Subir archivo"}
              </button>
              <p>{messageInput}</p>
              <input
                type="file"
                ref={fileInputRef}
                className={styles.hiddenInput}
                accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={handleFileChange}
              />
            </div>
            <div className={styles.infoFile}>
              {fileInfo && <span>{fileInfo}</span>}
              {uploadedFile && (
                <div className={styles.fileInfoName}>
                  <p>{uploadedFile.name} </p>
                  <div>
                    {formatFileSize(uploadedFile.size)}
                    <DeleteButton
                      action={(e) => {
                        e.stopPropagation();
                        handleButtonClick();
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
            <div className={styles.tableDataFiles}>
              {dataFile && dataFile?.length > 0 && (
                <table>
                  <thead>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          onChange={handleSelectAll}
                          checked={
                            selectedRows?.length === dataFile.slice(1)?.length
                          }
                        />
                      </th>
                      {dataFile[0].map((header, index) => (
                        <th key={index}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dataFile.slice(1).map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(rowIndex)}
                            onChange={() => handleRowSelect(rowIndex)}
                          />
                        </td>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
          <p className={styles.descText} onClick={handleDownload}>
            Descarga una muestra del archivo XLSX para ver el formato de
            importación
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImportContactsAndProducts;
