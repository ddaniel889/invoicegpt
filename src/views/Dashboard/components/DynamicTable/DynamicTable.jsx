import React, { useState,useEffect, useRef } from "react";
import styles from "./DynamicTable.module.css"; // Archivo de estilos
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import ColumnHeader from "./ColumnHeader/columnHeader";
import { useDispatch, useSelector } from "react-redux";
import { getVariable, updateAccount } from "../../../../actions/user";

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
  setShowStatesStripes,
  setOrderedTable,
  fatherOrder,
  orderedColumnsInitial,
  showThead
}) => {
  const [t] = useTranslation('Contacts')
  const [sortConfig, setSortConfig] = useState({
    key: null,
    isAscending: true,
    count:2
  });
  const [localLimit, setLocalLimit] = useState(limit)
  const {user, tableView} = useSelector(state => state.user)
  const [columnSave, setColumnSave] = useState(false)
  const dispatch = useDispatch()


  // console.log('esto es tableView' ,tableView)

    const initialOrder = tableView?.[fatherOrder]?.length
  ? tableView[fatherOrder].map((col) => col.key):
     orderedColumnsInitial?.length
  ? orderedColumnsInitial.map((col) => col.key)
  : columns?.map((c) => c.key);

  

const [columnOrder, setColumnOrder] = useState(initialOrder);

const sensors = useSensors(useSensor(PointerSensor));

const handleDragEnd = (event) => {
  // const { active, over } = event;
  // if (active.id !== over.id) {
  //   const oldIndex = columnOrder.indexOf(active.id);
  //   const newIndex = columnOrder.indexOf(over.id);
  //   setColumnOrder((items) => arrayMove(items, oldIndex, newIndex));
  // }

    const { active, over } = event;

  if (!active || !over) return;

  const activeIndex = columnOrder.indexOf(active.id);
  const overIndex = columnOrder.indexOf(over.id);

  // Verificá que ambos estén en columnOrder
  if (activeIndex === -1 || overIndex === -1) return;

  if (active.id !== over.id) {
    setColumnOrder((items) => arrayMove(items, activeIndex, overIndex));
  }
};



// Mapeá las columnas en orden según `columnOrder`
  
// let orderedColumns = columnOrder
//   .map((key) => columns.find((col) => col.key === key))
//   .filter(Boolean);

let orderedColumns = columnOrder.map((key) => {
  const found = columns.find((col) => col.key === key);
  return found || { key, label: key };
});


  useEffect(() =>{
    setLocalLimit(limit)
  },[])

useEffect(() => {
  // console.log('esto es entra al use effect')
  const docs = tableView?.[fatherOrder];
  if (docs?.length) {
      // console.log('esto es entra docs es trufy',docs )
    const newOrder = docs.map((col) => col.key);
    
    // Solo actualizá si el orden cambió
    if (JSON.stringify(newOrder) !== JSON.stringify(columnOrder)) {
        // console.log('esto es entra al if para setear',newOrder )
      setColumnOrder(newOrder);
    }
  }
}, [tableView]);

  useEffect(()=> {
    if(tableView){
      // console.log('esto es columnOrder',columnOrder)
      // console.log('esto es orderedColumns',orderedColumns)
      setOrderedTable && setOrderedTable(orderedColumns)
    }
  },[columnOrder])

  // console.log('esto es columns', columns )
  //   console.log('esto es orderedColumns', orderedColumns )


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
  console.log('sortedData',sortedData)
  return (
    <div ref={ref} className={styles.clientsTable}>
        <div className={styles.scrollWrapper}>
<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
  <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
      <table className={styles.table}>
        <thead style={{zIndex: showThead ? "1" : "2"}}>
          <tr>
            {!hideCheckbox && (
              <th style={{ minWidth: "20px", padding:"4px 0px 4px 18px", width:"40px" }}>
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

            
        {orderedColumns.map((col, index) => (
          <ColumnHeader
          setOrderedTable={setOrderedTable}
          orderedColumns={orderedColumns}
            sortConfig={sortConfig}
            column={col}
            label={col.label}
            index={index}
            path={path}
            fatherOrder={fatherOrder}
            onClick={() => {
              const sortKey =
                col.key === "id" || col.key === "state"
                  ? col.key
                  : `${path || ""}${col.key}`;
                   col.label !== t('articles') &&
                      col.label !== t('transactions') &&
                      col.key != undefined && toggleSortOrder(sortKey);
            }}
            isSorted={sortConfig.key === col.key}
            sortDirection={sortConfig.isAscending ? "asc" : "desc"}
          />
        ))}
          </tr>
        </thead>
        <tbody>
          {localLimit ? sortedData.slice(0,localLimit).map((item, index) => renderRow(item, index, onSelect,orderedColumns)) :
          sortedData.map((item, index) => renderRow(item, index, onSelect,orderedColumns))}
        </tbody>
      </table>
          </SortableContext>
                  </DndContext>
      </div>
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
