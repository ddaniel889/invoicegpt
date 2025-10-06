import React, { useEffect, useState } from "react";
import styles from "../InfoBill.module.css";
import Button from "../../../../../components/Button/Button";
import { useTranslation } from "react-i18next";
import { ReactComponent as UpdateIcon } from "../../../../../assets/updateIcon.svg";
import { ReactComponent as SearchIcon } from "../../../../../assets/searchGray.svg";
import { ReactComponent as ContactsGreenIcon } from "../../../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as AssetsGreenIcon } from "../../../../../assets/AssetsGreenIcon.svg";
import { useDispatch } from "react-redux";
import { getTableAndDataByType, getTableVariablesByType } from "../../../../../../../actions/user";
import { FaChevronDown } from "react-icons/fa";
import DeleteButton from "../../../../../components/DeleteButton/DeleteButton";
import ContactVariables from "./ContactVariables";
import AssetVariables from "./AssetVariables";

const InfoContacts = ({ type = "contacts", stateDoc, setStateDoc }) => {
  const [t] = useTranslation("InfoBill");
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [tableData, setTableData] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  
  // Estados para el segundo searchContainer
  const [variablesSearch, setVariablesSearch] = useState("");
  const [variablesData, setVariablesData] = useState([]);
  const [isVariablesFocused, setIsVariablesFocused] = useState(false);
  
console.log('stateDoc',stateDoc)

  const handleGetTableAndDataByType = async () => {
    const response = await dispatch(
      getTableAndDataByType({ type: type, search: search })
    );
    setTableData(response?.payload?.data?.data);
  };

  const handleGetTableVariablesByType = async () => {
    // Obtener los tableIds únicos de las tablas seleccionadas en stateDoc
    const selectedTableIds = [];
    if (stateDoc && stateDoc[type]) {
      stateDoc[type].forEach(item => {
        if (item.tableId && !selectedTableIds.includes(item.tableId)) {
          selectedTableIds.push(item.tableId);
        }
      });
    }

    if (selectedTableIds.length > 0) {
      const response = await dispatch(
        getTableVariablesByType({ 
          type: type, 
          selectedTableIds: selectedTableIds, 
          search: variablesSearch 
        })
      );
      setVariablesData(response?.payload?.data?.data || []);
    } else {
      setVariablesData([]);
    }
  };

  useEffect(() => {
    handleGetTableAndDataByType();
  }, [search, type]);

  useEffect(() => {
    handleGetTableVariablesByType();
  }, [variablesSearch, type, stateDoc]);

  const handleSave = () => {
    if (type === "contacts") {
      // Lógica para guardar contacto
      console.log("Guardando contacto");
    } else if (type === "assets") {
      // Lógica para guardar asset
      console.log("Guardando asset");
    }
  };

  const getSaveButtonText = () => {
    return type === "contacts" ? t("saveInContact") : t("saveAssets");
  };


  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    // Delay para permitir clicks en el dropdown
    setTimeout(() => {
      setIsFocused(false);
    }, 200);
  };

  const handleVariablesFocus = () => {
    setIsVariablesFocused(true);
  };

  const handleVariablesBlur = () => {
    // Delay para permitir clicks en el dropdown
    setTimeout(() => {
      setIsVariablesFocused(false);
    }, 200);
  };

  const handleItemClick = (item, tableId) => {
    setSearch('');
    setIsFocused(false);
    
    // Guardar el item en setStateDoc según el tipo
    if (setStateDoc) {
      setStateDoc((prevState) => {
        const currentItems = prevState[type] || [];
        // Verificar si el item ya existe para evitar duplicados
        const exists = currentItems.some(existingItem => 
          existingItem._id === item._id
        );
        
        if (!exists) {
          // Agregar el tableId al item
          const itemWithTableId = { ...item, tableId };
          return {
            ...prevState,
            [type]: [...currentItems, itemWithTableId]
          };
        }
        return prevState;
      });
    }
    
    // NO cargar variables automáticamente - el usuario debe hacer clic en el segundo input
  };

  const handleVariableClick = (variable) => {
    setVariablesSearch('');
    setIsVariablesFocused(false);
    
    // Guardar la variable en stateDoc
    if (setStateDoc) {
      setStateDoc((prevState) => {
        const currentVariables = prevState[`${type}Variables`] || [];
        // Verificar si la variable ya existe para evitar duplicados
        const exists = currentVariables.some(existingVariable => 
          existingVariable._id === variable._id
        );
        
        if (!exists) {
          return {
            ...prevState,
            [`${type}Variables`]: [...currentVariables, variable]
          };
        }
        return prevState;
      });
    }
  };

  const handleRemoveItem = (itemToRemove) => {
    if (setStateDoc) {
      setStateDoc((prevState) => {
        const currentItems = prevState[type] || [];
        const filteredItems = currentItems.filter(item => 
          item._id !== itemToRemove._id
        );
        
        return {
          ...prevState,
          [type]: filteredItems
        };
      });
    }
  };

  const handleRemoveVariable = (variableToRemove) => {
    if (setStateDoc) {
      setStateDoc((prevState) => {
        const currentVariables = prevState[`${type}Variables`] || [];
        const filteredVariables = currentVariables.filter(variable => 
          variable._id !== variableToRemove._id
        );
        
        return {
          ...prevState,
          [`${type}Variables`]: filteredVariables
        };
      });
    }
  };

  return (
    <div className={styles.contactAssetContainer}>
      <Button headerStyle={{ width: "100%" }} action={handleSave}>
        {getSaveButtonText()}
      </Button>
      <div className={styles.contactAssetButtons}>
        <Button headerStyle={{ flex: 2, color: "#6E6E80" }} type="white">
          {t("update")} <UpdateIcon />
        </Button>
        <Button
          headerStyle={{ flex: 1, background: "#D7D7D7", color: "#6E6E80" }}
          type="border"
          //   action={handleGetTableAndDataByType}
        >
          {t("seeTable")} ({tableData.length})
        </Button>
      </div>

    {/* Renderizar todos los items guardados */}
    {stateDoc && stateDoc[type] && stateDoc[type].length > 0 && (
          
           <div className={styles.savedItemsList}>
             {stateDoc[type].map((item, index) => (
               <div key={index} className={styles.savedItem}>
                {type === "contacts" ? <ContactsGreenIcon /> : <AssetsGreenIcon />}
                 <div className={styles.savedItemName}>
                   {item.name || item.title || item.email || 'No tiene nombre'}
                 </div>
                 {item.email && (
                   <div className={styles.savedItemEmail}>{item.email}</div>
                 )}
                 {item.description && (
                   <div className={styles.savedItemDescription}>{item.description}</div>
                 )}
                 <DeleteButton action={() => handleRemoveItem(item)} customStyleAssetLine={{height: "17px", width: "17px"}}/>
               </div>
             ))}
         </div>
       )}

       <div className={styles.searchContainer}>
         <SearchIcon className={styles.searchIcon}/>
         <input
           type="text"
           value={search}
           onChange={(e) => setSearch(e.target.value)}
           onFocus={handleFocus}
           onBlur={handleBlur}
           placeholder={
             type === "contacts" ? t("searchContacts") : t("searchAssets")
           }
         />
         <FaChevronDown />
         {isFocused && tableData && tableData.length > 0 && (
           <div className={styles.dropdown}>
             {tableData.map((tableGroup, tableIndex) => (
               tableGroup.records.map((item, itemIndex) => (
                 <div 
                   key={`${tableIndex}-${itemIndex}`}
                   className={styles.dropdownItem}
                   onClick={() => handleItemClick(item, tableGroup.tableId)}
                 >
                   <div className={styles.itemName}>
                     {item.name || item.title || item.email || 'No tiene nombre'}
                   </div>
                   {item.email && (
                     <div className={styles.itemEmail}>{item.email}</div>
                   )}
                   {item.description && (
                     <div className={styles.itemDescription}>{item.description}</div>
                   )}
                 </div>
               ))
             ))}
           </div>
         )}
       </div>
       
       {/* Segundo searchContainer para variables */}
       {stateDoc && stateDoc[type] && stateDoc[type].length > 0 && (
         <div className={styles.searchContainer}>
           <SearchIcon className={styles.searchIcon}/>
           <input
             type="text"
             value={variablesSearch}
             onChange={(e) => setVariablesSearch(e.target.value)}
             onFocus={handleVariablesFocus}
             onBlur={handleVariablesBlur}
             placeholder={
               type === "contacts" ? t("searchContactVariables") : t("searchAssetVariables")
             }
           />
           <FaChevronDown />
           {isVariablesFocused && variablesData && variablesData.length > 0 && (
             <div className={styles.dropdown}>
               {variablesData.map((tableGroup, tableIndex) => (
                 tableGroup.records.map((variable, variableIndex) => (
                   <div 
                     key={`var-${tableIndex}-${variableIndex}`}
                     className={styles.dropdownItem}
                     onClick={() => handleVariableClick(variable)}
                   >
                     <div className={styles.itemName}>
                       {variable.name || variable.title || variable.email || 'No tiene nombre'}
                     </div>
                     {variable.email && (
                       <div className={styles.itemEmail}>{variable.email}</div>
                     )}
                     {variable.description && (
                       <div className={styles.itemDescription}>{variable.description}</div>
                     )}
                   </div>
                 ))
               ))}
             </div>
           )}
         </div>
       )}

      {/* Renderizar variables seleccionadas según el tipo */}
      {stateDoc && stateDoc[`${type}Variables`] && stateDoc[`${type}Variables`].length > 0 && (
        type === "contacts" ? (
          <ContactVariables
            variablesData={[{ records: stateDoc[`${type}Variables`] }]}
            onVariableClick={handleVariableClick}
            onRemoveVariable={handleRemoveVariable}
          />
        ) : (
          <AssetVariables
            variablesData={[{ records: stateDoc[`${type}Variables`] }]}
            onVariableClick={handleVariableClick}
            onRemoveVariable={handleRemoveVariable}
          />
        )
      )}
       
   
    </div>
  );
};

export default InfoContacts;
