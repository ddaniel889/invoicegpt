// ColumnHeader.jsx
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import styles from "../DynamicTable.module.css"; // Archivo de estilos
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";

const ColumnHeader = ({ column, index, onClick, isSorted, sortDirection,label,path,sortConfig,fatherOrder }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: column.key });

     const [t] = useTranslation('Contacts')

     const sortKey =
                column.key === "id" || column.key === "state"
                  ? column.key
                  : `${path || ""}${column.key}`;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // cursor: "grab",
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
      style={style}
      //  onClick={() => {onClick(column.key)
      //               label !== t('articles') &&
      //                 label !== t('transactions') &&
      //                 key != undefined &&
      //                 toggleSortOrder(sortKey);
      //             }}
      onClick={() => onClick(column.key)}
    >
      <div className={styles.columnTitle}>
        {console.log('esto es fatherOrder',fatherOrder)}
              <span>
          {(fatherOrder === "contacts" || fatherOrder === "assets" || fatherOrder === "docs") &&
          <button {...attributes} {...listeners}>
            <GrabIcon className={styles.icon} {...attributes} {...listeners} />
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
    </th>
  );
};

export default ColumnHeader;
