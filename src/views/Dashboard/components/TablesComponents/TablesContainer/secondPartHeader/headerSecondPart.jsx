import styles from './headerSecondPart.module.css';
import Button from '../../../Button/Button';
import DeleteButton from '../../../DeleteButton/DeleteButton';
import {ReactComponent as SaveIcon} from '../../../../assets/saveIcon.svg';
import {ReactComponent as HeaderTableIcon1} from '../firstPartHeader/assets/headerTableIcon1.svg';
import { useState } from 'react';
import {ReactComponent as TableLockOpen} from '../../../../assets/tableLockOpen.svg';
import {ReactComponent as TableLockClose} from '../../../../assets/tableLockClose.svg';
import OptionsSwitchComponent from '../../../OptionsSwichComponent/OptionsSwitchComponent';
import CustomDropdown from '../../../CustomDropdown/CustomDropdown';
import { useTranslation } from 'react-i18next';
import {ReactComponent as PencilEdit} from '../../../../assets/pencilEdit.svg';

export default function HeaderSecondPart ({table, 
    handleTableAccessPermitTypeUpdate, 
    handleChangeColor, 
    tableSelectedColor, 
    setTableSelectedColor, 
    handleTableTypedUpdate, 
    handleTableTypedUpdateProps,
    optionsDropdown,
    optionSelected,
    dropdownOptions,
    typeIcons,
    editedTableName,
    setEditedTableName,
    handleSaveName,
    inputRefs,
    editingTableId,
    toggleEditTable,
    toggleEditTableProps,
    setEditingTableId,
    }) {

    const { t } = useTranslation(["Contacts", "Assets"]);

    const handleRemoveTag = (index) => {
        const newTags = currentTags.filter((_, i) => i !== index);
        setCurrentTags(newTags);
        onRemoveTag?.(index);
      };
      const [currentTags, setCurrentTags] = useState(table?.tagsSection?.length > 0 ? table.tagsSection.map(tag => tag.name) : ["Etiqueta 1", "Etiqueta 2"])
      const [currentColor, setCurrentColor] = useState(table.color)

      const typesArray = [
        "docs",
      "assets",
      "contacts",
      "blank",
      "folder",
    ]

    const typeIndex = typesArray.indexOf(table.type)
    
      const [initialTablesColorMapArray, setInitialTablesColorMapArray] = useState([
    "#0000ff",
    "#10a37f",
    "#F6851b",
    "#000000",
    "#d4af37",
  ].map((color, index) =>{
    if(index == typeIndex){
      return table.color || color
    }
    return color
  }))


  return (
    <div className={styles.headerSecondPart}>
      <div className={styles.leftContainer}>
        <div className={styles.row}>
        <div>
          <CustomDropdown
          currentColor={currentColor}
          setCurrentColor={setCurrentColor}
            typeIcons={typeIcons}
            height="25px"
            options={optionsDropdown}
            selectedOption={table.type || "cargando..."}
            setSelectedOption={(options) => handleChangeColor(options, table)}
            father={"tablesType"}
            placeholder={"Seleccione color"}
            generalStyleFilterSort={{
              background: "transparent",
              minWidth: "10px",
              color: "var(--black)",
            }}
            arrowSizeCustom={12}
            stateStripe={false}
            tableSelectedColor={tableSelectedColor}
            setTableSelectedColor={setTableSelectedColor}
            initialTablesColorMapArray={initialTablesColorMapArray} />
        </div>

        {/* <select
            value={table.type}
            onChange={(e)=>handleTableTypedUpdate(
              e,
              handleTableTypedUpdateProps.headersByType,
              handleTableTypedUpdateProps.headersTable,
              dispatch,
              table,
              handleTableTypedUpdateProps.getAllTables
            )}
          >
          { dropdownOptions.map(option => 
            <option key={option.value} value={option.value}>{t(option.label)}</option> 
          )}
          </select> */}


          <div className={styles.tableNameEditContainer}>
          {/* <div
            className={table.color
              ? styles.iconsTypeTableWhite
              : styles.iconsTypeTable}
            style={{ background: table.color }}
          >
            {typeIcons[table.type] || null}
          </div> */}
          <input style={{border: '1px solid #e6e6e6',}}
            ref={(el) => (inputRefs.current[table._id] = el)}
            className={styles.editInput}
            value={editingTableId === table._id
              ? editedTableName
              : table.name || ""}
            // value={table.name}
            // disabled={editingTableId !== table._id}
            onFocus={()=> toggleEditTable(
              editingTableId, 
              setEditingTableId, 
              table, 
              toggleEditTableProps.handleSaveName, 
              toggleEditTableProps.setEditedTableName, 
              toggleEditTableProps.inputRefs)
            }
            onChange={(e) => setEditedTableName(e.target.value)}
            onBlur={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSaveName(table);
              inputRefs.current[table._id].blur();
            }}
            placeholder={t(table.type)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSaveName(table);
                inputRefs.current[table._id].blur();
              }
            } } />

          {/* <PencilEdit
            onClick={()=>toggleEditTable(
              editingTableId, 
              setEditingTableId, 
              table, 
              toggleEditTableProps.handleSaveName, 
              toggleEditTableProps.setEditedTableName, 
              toggleEditTableProps.inputRefs)
            }
            className={styles.editButton} /> */}
        </div>


        </div>
        <div className={styles.row}>
            <input style={{width: '100%',border: 'none', background: '#f5f5f5',height: '30px'}} type="text" placeholder='Categoría' />
        </div>
        <div className={styles.row}>
        <div className={styles.privatePublicButton}>
            <div>
              { table.accessPermitType === "private" ? <TableLockOpen /> : <TableLockClose />}
              <span>{t("private")}</span>
              <OptionsSwitchComponent
                blackBg={true}
                isChecked={table.accessPermitType === "private"}
                setIsChecked={ () => handleTableAccessPermitTypeUpdate(table, "private") } />
            </div>
            <div>
              { table.accessPermitType === "public" ? <TableLockOpen /> : <TableLockClose />}
              <span>{t("public")}</span>
              <OptionsSwitchComponent
                blackBg={true}
                isChecked={table.accessPermitType === "public"}
                setIsChecked={ () =>  handleTableAccessPermitTypeUpdate(table, "public") } />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.rightContainer}>
        <div style={{justifyContent: 'end', gap: '10px'}} className={styles.row}> <Button action={()=>handleSaveName(table)}> <SaveIcon /> Guardar</Button> <DeleteButton /> </div>
        <div className={styles.row} style={{justifyContent: 'end', gap: '10px'}}>
        <div className={styles.tagsSection}>
                {currentTags.map((tag, index) => (
                  <div key={index} className={styles.tag}>
                    <div className={styles.tagText}>
                      <p>{tag}</p>
                    </div>
                    <button
                      className={styles.tagCloseButton}
                      onClick={() => handleRemoveTag(index)}
                    >
                      <div className={styles.tagCloseText}>
                        <p>×</p>
                      </div>
                    </button>
                  </div>
                ))}
                
                <button className={styles.addTagButton} 
                // onClick={onAddTag}
                >
                   <HeaderTableIcon1 />
                </button>
              </div>
        </div>
      </div>
    </div>
  );
}


