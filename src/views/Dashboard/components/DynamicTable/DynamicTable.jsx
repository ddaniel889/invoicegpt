import React, { useState,useEffect, useRef } from "react";
import styles from "./DynamicTable.module.css"; // Archivo de estilos
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const DynamicTable = ({
  columns,
  data,
  renderRow,
  selectedIds,
  onSelectAll,
  onSelect,
  hideCheckbox = false,
  path = "",
  ref,
  limit,
  setShowStatesStripes
}) => {
  const [t] = useTranslation('Contacts')
  const [sortConfig, setSortConfig] = useState({
    key: null,
    isAscending: true,
    count:2
  });
  const [localLimit, setLocalLimit] = useState(limit)

  useEffect(() =>{
    setLocalLimit(limit)
  },[])


  // Función para obtener el valor correcto basado en la clave
  const getValue = (item, key) => {
    if (!key) return "";

    if (key === "id") return item.id; // Si es ID, lo obtenemos directamente
    if (key === "state") return item.state?.[0] || ""; // Si es state, tomamos el primer estado

    // Si la clave pertenece a doc.totalData
    return key.split(".").reduce((acc, part) => acc?.[part], item) || "";
  };
  
//  const [sortConfigCount,setSortConfigCount] = useState(0)

  // Función para alternar el orden de clasificación según la columna seleccionada


  const toggleSortOrder = (key) => {
      setSortConfig((prev) => ({
        key,
        isAscending: prev.key === key ? !prev.isAscending : prev.count === 2 ? true: true , // Si es la misma columna, invierte el orden; si no, inicia ascendente
        count: prev.key === key ? prev.count === 2 ? -1 : prev.count +1 :0
      }));
    // };
    }
// console.log('test',selectedIds.length )
// console.log('test sin length',selectedIds )
// console.log('test222', data.length)
//   console.log('esto es sortConfig de dynamic table', sortConfig)

  // Ordenar los datos según la columna seleccionada y el orden actual
  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0; // Si no hay clave seleccionada, no se ordena

    let valueA = getValue(a, sortConfig.key);
    let valueB = getValue(b, sortConfig.key);

    // Si ambos valores son números, ordenarlos como números
    if (typeof valueA === "number" && typeof valueB === "number") {
      return sortConfig.isAscending ? valueA - valueB : valueB - valueA;
    }

    // Si uno de los valores es null/undefined, tratarlo como una cadena vacía
    valueA = valueA ?? "";
    valueB = valueB ?? "";

    return sortConfig.isAscending
      ? valueA.toString().localeCompare(valueB.toString())
      : valueB.toString().localeCompare(valueA.toString());
  });
  const inputRef = useRef(null);

  const handleDivClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };
  return (
    <div ref={ref} className={styles.clientsTable}>
      <table className={styles.table}>
        <thead>
          <tr>
            {!hideCheckbox && (
              <th style={{ minWidth: "20px", padding:"4px 0px 4px 18px" }}>
                <div className={styles.inputWrapperHover}>
                  <input
                    ref={inputRef}
                    type="checkbox"
                    checked={selectedIds && selectedIds.length === data.length}
                    onChange={onSelectAll}
                  />
              <div className={styles.inputContainer} onClick={(e) => {
              e.stopPropagation();
              handleDivClick()
            }}></div>
                </div>
              </th>
            )}

            {columns.map(({ label, key }, index) => {
              const sortKey =
                key === "id" || key === "state" ? key : `${path || ""}${key}`;
              // console.log(key);
              return (
                <th  className={ label !== t('articles') &&
                  label !== t('transactions') &&
                  key != undefined &&
                  label == "" ? styles.thWithInitial : label !== t('articles') &&
                  label !== t('transactions') &&
                  key != undefined ?
                 styles.thPointer : styles.thInitial}


                  key={index}
                  onClick={() => {
                    label !== t('articles') &&
                      label !== t('transactions') &&
                      key != undefined &&
                      toggleSortOrder(sortKey);
                  }}
                  // style={{
                  //   cursor:
                  //     label !== t('articles') &&
                  //     label !== t('transactions') &&
                  //     key != undefined &&
                  //     "pointer",
                  //     position:label =='' && 'initial',

                  // }}
                >
                  {label}{" "}
                  {/* Verifica si el label es "articulos" o t('transactions') */}
                  {     label !== t('articles') &&
                    label !== t('transactions') &&
                    key != undefined && sortConfig.key === sortKey && sortConfig.count === 2 ?
                       <FaChevronDown size={12} className={styles.chevronIcon} style={{opacity:0}}/> :
                  label !== t('articles') &&
                    label !== t('transactions') &&
                    key != undefined &&
                    (sortConfig.key === sortKey ? 
                      (
                      sortConfig.isAscending ? (
                        <FaChevronUp size={12} className={styles.chevronIcon} style={{opacity:1}}/>
                      ) : (
                        <FaChevronDown size={12} className={styles.chevronIcon} style={{opacity:1}}/>
                      )
                    ) : (
                      <FaChevronDown size={12} className={styles.chevronIcon} />
                    ))}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {localLimit ? sortedData.slice(0,localLimit).map((item, index) => renderRow(item, index, onSelect)) :
          sortedData.map((item, index) => renderRow(item, index, onSelect))}
        </tbody>
      </table>
          {localLimit === 2 && <div className={styles.seeMoreContainer}>
            <span onClick={() => setLocalLimit(5)}>{t('seeMore')}</span>
            </div>}
            {localLimit === 5 && <div className={styles.seeMoreContainer}>
            <span onClick={() => setLocalLimit(2)}>{t('seeLess')}</span>
            </div>}
             {localLimit === 5 && <div className={styles.seeMoreContainer}>
            <span onClick={() => setShowStatesStripes(true)}>{t('seeMore')}</span>
            </div>}
    </div>
  );
};

export default DynamicTable;
