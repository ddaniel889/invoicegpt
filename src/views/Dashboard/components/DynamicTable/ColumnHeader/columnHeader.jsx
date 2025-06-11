// ColumnHeader.jsx
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import styles from "../DynamicTable.module.css"; // Archivo de estilos
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";
import { useEffect, useRef , useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFirstTimeContacts,setFirstTimeAssets, setFirstTimeDocs} from "../../../../../slices/userSlices";

const ColumnHeader = ({ column, 
  index, 
  onClick,
   isSorted, 
   sortDirection,
   label,
   path,
   sortConfig,
   fatherOrder,
   orderedColumns,
   setColumnWidths,
   columnWidths,
  setOrderedTable,
recient }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: column.key });
    const [wait, setWait] = useState(false)
    const dispatch = useDispatch()
      const {  tableView, firstTimeContact, firstTimeAssets } = useSelector((state) => state.user);
     const [t] = useTranslation('Contacts')

    //  console.log('esto es columnWidths',columnWidths)
    // console.log('esto es column',column)

     const sortKey =
                column.key === "id" || column.key === "state"
                  ? column.key
                  : `${path || ""}${column.key}`;


      const hasLogged = useRef(false); // Para evitar múltiples logs

  useEffect(() => {
    if (transform?.y < -40 && transform?.y > -50 && !hasLogged.current && !wait && column.key != "transactions" && column.key != "items") {
      const newOrderedColumns = orderedColumns.filter(col => {
        if(col.key != column.key){
          if(index == 0) {
            fatherOrder == "contacts" && dispatch(setFirstTimeContacts(false))
            fatherOrder == "assets" && dispatch(setFirstTimeAssets(false))
            fatherOrder == "docs" && dispatch(setFirstTimeDocs(false))
          }
          return true
        }
        // col.key != column.key
      })
      setOrderedTable && setOrderedTable(newOrderedColumns)
      hasLogged.current = true;
      setWait(true)
      setTimeout(()=>{
         setWait(false)
      },500)
    }
    if (transform?.y >= -50 && hasLogged.current) {
      hasLogged.current = false;
    }
  }, [transform, column.key]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // cursor: "grab",
  };

  const handleMouseDown = (e, key) => {
  e.preventDefault();
  const startX = e.clientX;
  const startWidth = e.target.parentElement.offsetWidth;

  const handleMouseMove = (e) => {
    const newWidth = startWidth + (e.clientX - startX);
    setColumnWidths((prev) => ({ ...prev, [key]: `${newWidth}px` }));
  };

  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  document.addEventListener("mousemove", handleMouseMove);
  document.addEventListener("mouseup", handleMouseUp);
};


  return (
    <th className={ label !== t('articles') &&
                  label !== t('transactions') &&
                  column.key != undefined &&
                  label == "" ? styles.thWithInitial : label !== t('articles') &&
                  label !== t('transactions') &&
                  column.key != undefined ?
                 styles.thPointer : styles.thInitial}
                 key={index}

      ref={setNodeRef}
      // {...attributes}
      // {...listeners}
      style={{
        ...style,    
         width: columnWidths[column.key] || "100px",
    position: "relative", // Necesario para ubicar el resizer
    background:fatherOrder == "contacts" ? (recient(column.createdAt) && firstTimeContact ? "#e4fff9" : "transparent" ) : 
    fatherOrder == "assets" ? (recient(column.createdAt) && firstTimeAssets ? "#e4fff9" : "transparent") : ""
    }}
      //  onClick={() => {onClick(column.key)
      //               label !== t('articles') &&
      //                 label !== t('transactions') &&
      //                 key != undefined &&
      //                 toggleSortOrder(sortKey);
      //             }}
      onClick={() => onClick(column.key)}
    >
      <div className={styles.columnTitle}>
              <span>
          {(fatherOrder === "contacts" || fatherOrder === "assets" || fatherOrder === "docs") &&
          <button style={{padding:"0px"}} {...attributes} {...listeners}>
            <GrabIcon width={8} height={12} className={styles.icon} {...attributes} {...listeners} />
          </button>}
          {label}{" "}           
        </span>
       
                  {/* Verifica si el label es "articulos" o t('transactions') */}
                  {     label !== t('articles') &&
                    label !== t('transactions') &&
                    column.key != undefined && sortConfig.key === sortKey && sortConfig.count === 2 ?
                       <FaChevronDown size={12} className={styles.chevronIcon} style={{opacity:0}}/> :
                  label !== t('articles') &&
                    label !== t('transactions') &&
                    column.key != undefined &&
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
                    </div>
      {/* {column.label}
      {isSorted && (sortDirection === "asc" ? " 🔼" : " 🔽")} */}

        <div
    className={styles.resizer}
    onMouseDown={(e) => handleMouseDown(e, column.key)}
  />
    </th>
  );
};

export default ColumnHeader;
