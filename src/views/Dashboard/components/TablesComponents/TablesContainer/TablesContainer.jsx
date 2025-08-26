import { updateTableType } from "../../../../../actions/user";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import { ReactComponent as HorizontalDots } from "../../../assets/S3/horizontalDots.svg";

import { ReactComponent as TableLockClose } from "../../../assets/tableLockClose.svg";
import { ReactComponent as TableLockOpen } from "../../../assets/tableLockOpen.svg";
import Button from "../../Button/Button";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import TypedTable from "../TypedTable/TypedTable";
import App from "./firstPartHeader/App";
import HeaderSecondPart from "./secondPartHeader/headerSecondPart";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import PaginationTables from "../../PaginationTables/PaginationTables";
import HeaderThirdPart from "./headerThirdPart/headerThirdPart";
import { useEffect, useState } from "react";
import DeleteChatAgents from "../../DeleteChatAgents/DeleteChatAgents";
import { useSelector } from "react-redux";
import NewTag from "../../NewTag/NewTag";

export default function TablesContainer({
  tables,
  styles,
  dispatch,
  optionsDropdown,
  optionSelected,
  handleChangeColor,
  tableSelectedColor,
  setTableSelectedColor,
  inputRefs,

  toggleEditTable,
  toggleEditTableProps,

  handleTableTypedUpdate,
  handleTableTypedUpdateProps,

  processTableSelection,
  processTableSelectionProps,

  deleteTableAndUpdateView,
  deleteTableAndUpdateViewProps,

  isChecked2,
  isChecked,
  setIsChecked,
  setIsChecked2,

  activeSelectIndex,
  setActiveSelectIndex,
  typeIcons,
  handleSaveName,
  editedTableName,
  setEditedTableName,
  typedTableProps,
  selectRef,
  t,
  handleTableAccessPermitTypeUpdate,
  options,
  getTableWithFilter,
  tablesFiltered,
  handleUpdateTable,
  setShowCreateParameterFromPopup,
  setCurrentTableId,
  setInitialParameterType,
  tableDataMap,
  id
}) {
  if (!tables || tables.length === 0) return null;
  const dropdownOptions = [
    { value: "", label: "Seleccione categoría" },
    { value: "contacts", label: "contacts" },
    { value: "assets", label: "assets" },
    { value: "docs", label: "docs" },
    { value: "blank", label: "undefined" },
  ]

  const { user } = useSelector((state) => state.user);
  const { editingTableId, setEditingTableId } = toggleEditTableProps;
  const [showDeleteTableModal, setShowDeleteTableModal] = useState(null);
  const [editTable, setEditTable] = useState(null);
  const [showAddRelationModal, setShowAddRelationModal] = useState(null);
  const [showAddTags, setShowAddTags] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);



  let tableDataMapArray = Object.values(tableDataMap);
  tableDataMapArray = tableDataMapArray.map(table => {
    return (table?.filter(tab => (tab?.hasOwnProperty("main"))))[0]
  }).filter(table => table?.main === true);

  if (id) {
    tableDataMapArray = tableDataMapArray.filter(table => table?.tableId === id)
  }

  useEffect(() => {
    if (editTable !== null) {
      setSelectedTags(tableDataMapArray[editTable]?.selectedTags?.length > 0 ? tableDataMapArray[editTable].selectedTags : []);
      setTags(tableDataMapArray[editTable]?.tags?.length > 0 ? tableDataMapArray[editTable].tags : []);
    }
  }, [editTable])



  return tableDataMapArray.map((table, index) => (
    <div key={index} className={styles.tableWrapper}>
      <div className={styles.tableHeader}>
        {editTable != index &&
          <div className={styles.fadeInUp} style={{ width: '100%' }}>
            <App table={table}
              processTableSelection={processTableSelection}
              processTableSelectionProps={processTableSelectionProps}
              dispatch={dispatch}
              activeSelectIndex={activeSelectIndex}
              setActiveSelectIndex={setActiveSelectIndex}
              index={index}
              deleteTableAndUpdateView={deleteTableAndUpdateView}
              deleteTableAndUpdateViewProps={deleteTableAndUpdateViewProps}
              selectRef={selectRef}
              t={t}
              setShowDeleteTableModal={setShowDeleteTableModal}
              setEditTable={setEditTable}
              setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
              setCurrentTableId={setCurrentTableId}
              setInitialParameterType={setInitialParameterType}
            />
          </div>}
        {editTable == index &&
          <HeaderSecondPart table={table}
            handleTableAccessPermitTypeUpdate={handleTableAccessPermitTypeUpdate}
            handleChangeColor={handleChangeColor}
            tableSelectedColor={tableSelectedColor}
            setTableSelectedColor={setTableSelectedColor}
            handleTableTypedUpdate={handleTableTypedUpdate}
            handleTableTypedUpdateProps={handleTableTypedUpdateProps}
            optionsDropdown={optionsDropdown}
            optionSelected={optionSelected}
            dropdownOptions={dropdownOptions}
            typeIcons={typeIcons}
            editedTableName={editedTableName}
            setEditedTableName={setEditedTableName}
            handleSaveName={handleSaveName}
            inputRefs={inputRefs}
            editingTableId={editingTableId}
            toggleEditTable={toggleEditTable}
            toggleEditTableProps={toggleEditTableProps}
            setEditingTableId={setEditingTableId}
            handleUpdateTable={handleUpdateTable}
            setShowDeleteTableModal={setShowDeleteTableModal}
            index={index}
            setEditTable={setEditTable}
            editTable={editTable}
            setShowAddRelationModal={setShowAddRelationModal}
            setShowAddTags={setShowAddTags}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
            tags={tags}
            setTags={setTags}
          />
        }
        <HeaderThirdPart options={options} getTableWithFilter={getTableWithFilter} table={table}
          readOnly={showDeleteTableModal !== null}
          {...typedTableProps} />


      </div>


      <TypedTable table={table} {...typedTableProps} styles={styles} tablesFiltered={tablesFiltered} index={index} />

      {showDeleteTableModal == index && (
        <DeleteChatAgents
          user={user}
          variant={'confirm'}
          type={'table'}
          table={table}
          deleteTableAndUpdateViewProps={deleteTableAndUpdateViewProps}
          deleteTableAndUpdateView={deleteTableAndUpdateView}
          setShowDeleteTableModal={setShowDeleteTableModal}

        />
      )}

      {showAddTags === index && (
        <NewTag
          setShowNewTagModal={() => setShowAddTags(null)}
          setSelectedTags={setSelectedTags}
          selectedTags={selectedTags}
          setTags={setTags}
          tags={tags}
        />
      )}

    </div>
  ))
};