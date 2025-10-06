import { drawButton } from "pdf-lib";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "../DynamicTable.module.css"; 
import { ReactComponent as AmountIcon } from "../../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../../assets/AssetIcon.svg";
import { ReactComponent as CategoryIcon } from "../../../assets/CategoryIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as DateIcon } from "../../../assets/DateIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../assets/DateRangesIcon.svg";
import { ReactComponent as DiscountIcon } from "../../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../../assets/EmailIconNew.svg";
import { ReactComponent as FilesMediaIcon } from "../../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../assets/FormulaIcon.svg";
import { ReactComponent as GrabIcon } from "../../../assets/grabIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../assets/LanguageIcon.svg";
import { ReactComponent as listIcon } from "../../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../../assets/LocationIcon.svg";
import { ReactComponent as NumberIcon } from "../../../assets/NumberIcon.svg";
import { ReactComponent as PercentageIcon } from "../../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../../assets/StatusIcon.svg";
import { ReactComponent as TagIcon } from "../../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../../assets/TextBoxIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../assets/VoiceRecorderIcon.svg";
import { ReactComponent as AddFilterIcon } from '../../../assets/addFilterIcon.svg';
import { createVariable } from "../../../../../actions/user";
import { setFirstTimeContacts, setFirstTimeAssets, setFirstTimeDocs, setFiltersTable } from "../../../../../slices/userSlices";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { typeVariable } from "../../NavigationPopups/ParameterNavigation/TypeVariable";
import FiltersDropdownContainer from '../../FiltersDropdownContainer/FiltersDropdownContainer'
import { getTableDataFiltered } from "../../../../../actions/user";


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
  tableId,
  setWidthColumn,

  tableType,
  hideBorder,
  documentAssociated,
  recient,
  feedBackIsOpen,
  setShowCreateParameterFromPopup,
  setCurrentTableId,
  setInitialParameterType,
  setCurrentParameter,

 }) => {

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: column.key });
  const [wait, setWait] = useState(false)
  const dispatch = useDispatch()
  const { tableView, firstTimeContact, firstTimeAssets, currentTableNew, filtersTable } = useSelector((state) => state.user);
  const [t] = useTranslation('Contacts')
  const [selectedFilters, setSelectedFilters] = useState({});

  const sortKey =
    column.key === "id" || column.key === "state"
      ? column.key
      : `${path || ""}${column.key}`;
      

  const hasLogged = useRef(false); 

  useEffect(() => {
    if (transform?.y < -40 && transform?.y > -50 && !hasLogged.current && !wait && column.key != "transactions" && column.key != "items") {
      const newOrderedColumns = orderedColumns.filter(col => {
        if (col.key != column.key) {
          if (index == 0) {
            fatherOrder == "contacts" && dispatch(setFirstTimeContacts(false))
            fatherOrder == "assets" && dispatch(setFirstTimeAssets(false))
            fatherOrder == "docs" && dispatch(setFirstTimeDocs(false))
          }
          return true
        }
      })
      setOrderedTable && setOrderedTable({activeIndex: index, overIndex: index, tableId, type: "deleted"})
      hasLogged.current = true;

      setWait(true)
      setTimeout(() => {
        setWait(false)
      }, 500)
    }
    if (transform?.y >= -50 && hasLogged.current) {
      hasLogged.current = false;
    }
  }, [transform, column.key]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const [db, setDb] = useState(null);

  useEffect(() => {
    if (db === null) return;

    const timeout = setTimeout(() => {
      setWidthColumn({id: column.id, width: db[column.id]}, tableId);
    },500);

    return () => clearTimeout(timeout); 
  }, [db]);

  useEffect(() => {
  if (Object.keys(columnWidths).length > 0 && columnWidths.currentId == column.id) {
    setDb(columnWidths);
  }
}, [columnWidths]);

const getTableWithFilter = async (tableId) => {
  console.log('entra en la función de la orden alfabética')
  console.log('selectedFilters', selectedFilters)
  console.log('column', column)
  const response = await dispatch(
       getTableDataFiltered({
         tableId,
         search: "",
         limit: 20,
         skip: 0,
         sortAlpha: selectedFilters["Orden Alfabético"],
         statusFilter: selectedFilters.Estado,
         sortDate: selectedFilters.dateFilter,
         sortQuantity: selectedFilters.Generado,
         dateOrder: selectedFilters.dateOrder,
         currentColumn: column.key,
       })
     );
   };

 useEffect(() => {  
     const fn = async () => {
     getTableWithFilter(tableId);
     };
     if (Object.keys(selectedFilters).length > 0) {
       fn();
     }
   }, [ selectedFilters]);

  const handleMouseDown = (e, key) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = e.target.parentElement.offsetWidth;

    

    const handleMouseMove = (e) => {
      let newWidth = startWidth + (e.clientX - startX);

      const currentWidth = tableView

       setColumnWidths((prev) => {
    const current = prev[key];
    if( newWidth < 100) newWidth = 100;
    if( newWidth > 400) newWidth = 400;
    const newValue = `${newWidth}px`;
    if (current === newValue) return prev;

    return {
      ...prev,
      currentId: column.id,
      [key]: newValue,
    };
  });
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const agentItems = [
                { id: "textBox", label: t('textBox'),Icon:TextBoxIcon },
                { id: "number", label: t('number'),Icon:NumberIcon },
                { id: "unitOfMeasurement", label: t('unitOfMeasurement'),Icon:UnitOfMeasurementIcon },
                { id: "amount", label: t('amount'),Icon:AmountIcon },
                { id: "discount", label: t('discount'),Icon:DiscountIcon },
                { id: "percentage", label: t('percentage'),Icon:PercentageIcon },
                { id: "date", label: t('date'),Icon:DateIcon },
                { id: "dateRanges", label: t('dateRanges'),Icon:DateRangesIcon },
                { id: "location", label: t('location'),Icon:LocationIcon },
                { id: "filesMedia", label: t('filesMedia'),Icon:FilesMediaIcon },
                { id: "list", label: t('list'),Icon:listIcon },
                { id: "category", label: t('category'),Icon:CategoryIcon },
                { id: "colorList", label: t('colorList'),Icon:ContactIdentification },
                { id: "tag", label: t('tag'),Icon:TagIcon },
                { id: "status", label: t('status'),Icon:StatusIcon },
                { id: "checklist", label: t('checklist'),Icon:ChecklistIcon },
                { id: "email", label: t('email'),Icon:EmailIcon },
                { id: "phone", label: t('phone'),Icon:PhoneIcon },
                { id: "contact", label: t('contact'),Icon:ContactIcon },
                { id: "asset", label: t('asset'),Icon:AssetIcon },
                { id: "url", label: t('Url'),Icon:UrlIcon },
                { id: "chronometer", label: t('chronometer'),Icon:ChronometerIcon },
                { id: "voiceRecorder", label: t('voiceRecorder'),Icon:VoiceRecorderIcon },
                { id: "language", label: t('language'),Icon:LanguageIcon },
                { id: "formula", label: t('formula'),Icon:FormulaIcon },
                { id: "assessment", label: t('assessment'),Icon:AssessmentIcon },
              ];
              const typeKey = column.FormulaType || column.type;
              const IconComponent = typeVariable[typeKey];
              
              const itemSelected = IconComponent ? {
                Icon: IconComponent,
                id: typeKey,
                label: typeKey
              } : agentItems.find(item => item.id === typeKey);


              const parentRef = useRef(null);
              const [parentRect, setParentRect] = useState(null);
            
              const updateParentPosition = () => {
                dispatch(setFiltersTable(!filtersTable))
                if (parentRef.current) {
                  const rect = parentRef.current.getBoundingClientRect();
                  setParentRect({
                    top: rect.top,
                    left: rect.left,
                    right: rect.right,
                    bottom: rect.bottom,
                    width: rect.width,
                    height: rect.height
                  });
                }
              };
            
              useEffect(() => {
                updateParentPosition();
                
                // Actualizar posición si cambia el scroll o redimensiona
                window.addEventListener('scroll', updateParentPosition);
                window.addEventListener('resize', updateParentPosition);
                
                return () => {
                  window.removeEventListener('scroll', updateParentPosition);
                  window.removeEventListener('resize', updateParentPosition);
                };
              }, []);

              const options = [
                {
                  name: "Orden Alfabético",
                  label: t("alphabeticOrder"),
                  subOptions: [
                    { display: "A-Z", value: "A-Z" },
                    { display: "Z-A", value: "Z-A" },
                  ],
                },
                {
                  name: "dateOrder",
                  label: t("dateOrder"),
                  subOptions: [
                    { display: t("ascendant"), value: "ascendant" },
                    { display: t("falling"), value: "falling" },
                  ],
                },
              ];


  return (
    <th className={label !== t('articles') &&
      label !== t('transactions') &&
      column.key != undefined &&
      label == "" ? styles.thWithInitial : label !== t('articles') &&
        label !== t('transactions') &&
        column.key != undefined ?
      styles.thPointer : styles.thInitial}
      key={index}

      ref={setNodeRef}
      style={{
        ...style,
        width:  (columnWidths[column.id] ? columnWidths[column.id] : column.width ? column.width : column.key == "nameOrDescription" ? "180px": documentAssociated ? "120px" : "100px"),
        position: feedBackIsOpen ? "initial" : "relative", 
        background: tableType &&  recient(column.createdAt) && currentTableNew.find(id => id == tableId ) ? "#e4fff9" :  "transparent"
      }}

      onClick={() => onClick(column.key)}
      onDoubleClick={() => {
        if (setShowCreateParameterFromPopup) {
        setShowCreateParameterFromPopup(true)
        setCurrentTableId(tableId)
        setInitialParameterType(column.type)
        setCurrentParameter({name: column.key, id: column.id, type: column.type, rowId: "newRow"})
        }
      }}
    >
      <div className={`${styles.columnTitle} ${hideBorder && styles.littleFont} ${documentAssociated && styles.documentAssociated}`}>
        <span >
          {(fatherOrder === "contacts" || fatherOrder === "assets" || fatherOrder === "docs" ||  tableId || documentAssociated) &&
            <button style={{ padding: "0px" }} {...attributes} {...listeners}>
              <GrabIcon width={documentAssociated ? 10 : 8} height={documentAssociated ? 15 : 12} className={styles.icon} {...attributes} {...listeners} />
            </button>}
            { column.type && <div className={styles.columnTypeContainer}>
          {itemSelected?.Icon ? (
            <itemSelected.Icon fill={'black'} color={'black'} className={styles.iconParameter}/>
          ) : (
            '--'
          )}
         </div>}
          
          {t(label)}{" "}
        </span>

          {setShowCreateParameterFromPopup && options && options.length > 0 && (
            <div ref={parentRef}>
        <FiltersDropdownContainer
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          options={options}
          customDropdownOptions={{position: "fixed", width: "auto",  top: parentRect?.bottom + 8,
            left: parentRect?.left, maxWidth: "200px"}}
          bottomNext={true}
          updateParentPosition={updateParentPosition}
          headerIcon={true}
          father={"tables"}
        />
        </div>
      )}
      </div>

      <div
        className={styles.resizer}
        onMouseDown={(e) => handleMouseDown(e, column.id)}
      />

      
    </th>
  );
};

export default ColumnHeader;
