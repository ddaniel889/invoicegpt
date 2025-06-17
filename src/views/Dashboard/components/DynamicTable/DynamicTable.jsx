import React, { useState,useEffect, useRef,forwardRef } from "react";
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

// const DynamicTable = ({
//   columns,
//   data,
//   renderRow,
//   selectedIds,
//   onSelectAll,
//   onSelect,
//   hideCheckbox = false,
//   path = "",
//   ref,
//   limit,
//   setShowStatesStripes,
//   setOrderedTable,
//   fatherOrder,
//   orderedColumnsInitial,
//   showThead,
//   fatherWidth,
// setWidthColumn}) => {
  const DynamicTable = forwardRef(({
  columns,
  data,
  renderRow,
  selectedIds,
  onSelectAll,
  onSelect,
  hideCheckbox = false,
  path = "",
  limit,
  setShowStatesStripes,
  setOrderedTable,
  fatherOrder,
  orderedColumnsInitial,
  showThead,
  fatherWidth,
  setWidthColumn,
  recient
}, forwardedRef) => {
  const [t] = useTranslation('Contacts')
  const [sortConfig, setSortConfig] = useState({
    key: null,
    isAscending: true,
    count:2
  });
  const [localLimit, setLocalLimit] = useState(limit)
  const {user, tableView} = useSelector(state => state.user)
  const [columnSave, setColumnSave] = useState(false)
  const [columnWidths, setColumnWidths] = useState(tableView?.[fatherWidth] || {});
  const dispatch = useDispatch()

    const initialOrder = tableView?.[fatherOrder]?.length
  ? tableView[fatherOrder].map((col) => col.key):
     orderedColumnsInitial?.length
  ? orderedColumnsInitial.map((col) => col.key)
  : columns?.map((c) => c.key);



const [columnOrder, setColumnOrder] = useState(initialOrder);

const sensors = useSensors(useSensor(PointerSensor));

const handleDragEnd = (event) => {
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

let orderedColumns = columnOrder.map((key) => {
  const found = columns.find((col) => col.key === key);
  let newColumn
 if(tableView?.[fatherOrder]?.length){
  newColumn = tableView?.[fatherOrder].find(col => col.key == key)
   return newColumn || { key, label: key };
 } else  return found || { key, label: key };
});

  // console.log('esto es orderedColumns', orderedColumns)

  // orderedColumns = orderedColumns.filter(col => !col.hidden)

  // console.log('esto es orderedColumns', orderedColumns)


  useEffect(() =>{
    setLocalLimit(limit)
  },[])

useEffect(() => {
  const docs = tableView?.[fatherOrder];
  if (docs?.length) {
    const newOrder = docs.map((col) => col.key);

    // Solo actualizá si el orden cambió
    if (JSON.stringify(newOrder) !== JSON.stringify(columnOrder)) {
      setColumnOrder(newOrder);
    }
  }
}, [tableView]);

  useEffect(()=> {
    if(tableView){
      setOrderedTable && setOrderedTable(orderedColumns)
    }
  },[columnOrder])

    useEffect(()=> {
    if (!tableView) return;

  const handler = setTimeout(() => {
    setWidthColumn && setWidthColumn(columnWidths);
  }, 500);

  return () => {
    clearTimeout(handler); // Limpia el timeout si columnWidths cambia antes de los 500ms
  };
  },[columnWidths])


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

 const internalRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Combinamos el ref interno con el ref externo
  const combinedRef = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === "function") {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  // ResizeObserver para detectar cambios de tamaño del contenedor
  useEffect(() => {
    if (!internalRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(internalRef.current);
    return () => observer.disconnect();
  }, []);


  return (
    <div ref={combinedRef} className={styles.clientsTable}
    style={{
      // minWidth: fatherWidth == "panelWidth" && 0,
            maxWidth: containerWidth,
            width: 'max-content',
            minWidth: '100%',
          }}>
        <div className={styles.scrollWrapper}>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
  <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
      <table className={styles.table} style={{minWidth: fatherWidth == "panelWidth" && 0,
            // maxWidth: containerWidth,
            // width: 'max-content',
            // minWidth: '100%',
          }}>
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
        {orderedColumns.filter(col => !col.hidden).map((col, index) => (
          <ColumnHeader
          recient={recient}
          columnWidths={columnWidths}
          setColumnWidths={setColumnWidths}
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
});

export default DynamicTable;
