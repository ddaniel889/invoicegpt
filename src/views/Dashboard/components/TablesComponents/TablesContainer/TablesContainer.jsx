import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { ReactComponent as HorizontalDots } from "../../../assets/S3/horizontalDots.svg";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import { ReactComponent as TableLockClose } from "../../../assets/tableLockClose.svg";
import { ReactComponent as TableLockOpen } from "../../../assets/tableLockOpen.svg";
import App from "./firstPartHeader/App";
import Button from "../../Button/Button";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import DeleteChatAgents from "../../DeleteChatAgents/DeleteChatAgents";
import NewTag from "../../NewTag/NewTag";
// import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import PaginationTables from "../../PaginationTables/PaginationTables";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import TypedTable from "../TypedTable/TypedTable";
import { updateTableType } from "../../../../../actions/user";
import HeaderSecondPart from "./secondPartHeader/headerSecondPart";
import HeaderThirdPart from "./headerThirdPart/headerThirdPart";
import { getTableDataMain } from "../../../../../actions/user";
import { getTableDataFiltered } from "../../../../../actions/user";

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
  id,
  tablesSidebar,
  feedBackIsOpen,
  setFeedBackIsOpen,
  tableDataMain,
  tablesContainerRef,
  setCurrentParameter,
  talkToAi,
  setShowSelectAgent,
  talkToAIAssetInfo,
  setTalkToAIAssetInfo,
}) {
  const dropdownOptions = [
    { value: "", label: "Seleccione categoría" },
    { value: "contacts", label: "contacts" },
    { value: "assets", label: "assets" },
    { value: "docs", label: "docs" },
    { value: "blank", label: "undefined" },
  ]
  console.log(typedTableProps,"typedTableProps")
  // console.log(`\n tables ${JSON.stringify(tableDataMap)}`);
  const location = useLocation();
  const { user } = useSelector((state) => state.user);
  const { filtersTable, globalSearch } = useSelector((state) => state.user);
  const { editingTableId, setEditingTableId } = toggleEditTableProps;
  const [showDeleteTableModal, setShowDeleteTableModal] = useState(null);
  const [editTable, setEditTable] = useState(null);
  const [showAddRelationModal, setShowAddRelationModal] = useState(null);
  const [showAddTags, setShowAddTags] = useState(null);
  const [waitingForTags, setWaitingForTags] = useState(false);
  const [backupShowAddTags, setBackupShowAddTags] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [tagsChanges, setTagsChanges] = useState(false);
  const [backupGlobalSearch, setBackupGlobalSearch] = useState('');
  const [searchResult, setSearchResult] = useState('');

  const tableHeaderRef = useRef(null);
  console.log(tables,"tables en tables container")
  console.log(tableDataMain,"tableDataMain")
  let tableDataMapArray = tableDataMain.length > 0 ? tableDataMain : tables;
  //  Object.values(tableDataMap);
  // tableDataMapArray = tableDataMapArray.map(table => {
  //   return (table?.filter(tab => (tab?.hasOwnProperty("main"))))[0]
  // }).filter(table => table?.main === true);




  if (id) {
    tableDataMapArray = tableDataMapArray.filter(table => table?.tableId === id)
  }

  console.log('tableDataMapArray antes del sort', tableDataMapArray);

  tableDataMapArray = tableDataMapArray.slice().sort((a, b) => {
    const aMissing = a?.order === undefined || a?.order === null || a?.order === '';
    const bMissing = b?.order === undefined || b?.order === null || b?.order === '';
    if (aMissing && bMissing) return 0;
    if (aMissing) return -1;
    if (bMissing) return 1;
    const ao = Number(a.order);
    const bo = Number(b.order);
    if (Number.isNaN(ao) && Number.isNaN(bo)) return 0;
    if (Number.isNaN(ao)) return -1;
    if (Number.isNaN(bo)) return 1;
    return ao - bo;
  })

  useEffect(() => {
    if (showAddTags !== null) {
      setBackupShowAddTags(showAddTags)
      setSelectedTags(tableDataMapArray[showAddTags]?.selectedTags?.length > 0 ? tableDataMapArray[showAddTags].selectedTags : []);
      setTags(tableDataMapArray[showAddTags]?.tags?.length > 0 ? tableDataMapArray[showAddTags].tags : []);
      setWaitingForTags(false)
    }
  }, [showAddTags])

  useEffect(() => {
    if (!waitingForTags) {
      if (showAddTags !== null) {
        setTagsChanges(showAddTags)
      } else {
        setTagsChanges(backupShowAddTags)
        setBackupShowAddTags(null)
      }
    }
  }, [selectedTags, tags])


  useEffect(() => {
    if (editTable !== null) {
      setSelectedTags(tableDataMapArray[editTable]?.selectedTags?.length > 0 ? tableDataMapArray[editTable].selectedTags : []);
      setTags(tableDataMapArray[editTable]?.tags?.length > 0 ? tableDataMapArray[editTable].tags : []);
    }
  }, [editTable])



  useEffect(() => {
    if(globalSearch && globalSearch.length > 0 && location.pathname == '/admin/tables') {
      setBackupGlobalSearch(true)
      const fn = async () => {
        const res = await dispatch(getTableDataMain(globalSearch))    
      }
      fn()
    } else if(backupGlobalSearch && location.pathname == '/admin/tables') {
      dispatch(getTableDataMain())
      setBackupGlobalSearch(false)
    }
  }, [globalSearch])

  // console.log(`\n tableDataMapArray ${JSON.stringify(tableDataMapArray)}`);
  // console.log('tableSidebar', tablesSidebar)

  // Verificar si no hay tablas después de declarar todos los hooks
  if (!tables || tables.length === 0) return null;

  console.log(tableDataMapArray,"tableDataMapArray2")
return (
  <>
  {
   tableDataMapArray.map((table, index) => (

    <div key={index} className={styles.tableWrapper} ref={tableHeaderRef} style={{zIndex: filtersTable && "initial"}} >
    <div className={styles.tableHeader} style={{zIndex: filtersTable && "0"}} >
      {editTable != index &&
        <div className={styles.fadeInUp} style={{ width: '100%' }}>
          <App table={table}
            rowCount={tablesSidebar?.find(tableSidebar => tableSidebar._id === table.tableId)?.rowCount}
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
            userName={user.nombre}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
            tags={tags}
            setTags={setTags}
            setShowAddTags={setShowAddTags}
            setTagsChanges={setTagsChanges}
            tagsChanges={tagsChanges}
            setWaitingForTags={setWaitingForTags}
            setFeedBackIsOpen={setFeedBackIsOpen}
            typeIcons={typeIcons}
            talkToAi={talkToAi}
            setShowSelectAgent={setShowSelectAgent}
            talkToAIAssetInfo={talkToAIAssetInfo}
            setTalkToAIAssetInfo={setTalkToAIAssetInfo}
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
          setFeedBackIsOpen={setFeedBackIsOpen}
        />
      }
      <HeaderThirdPart options={options} getTableWithFilter={getTableWithFilter} table={table}
        readOnly={showDeleteTableModal !== null}
        feedBackIsOpen={feedBackIsOpen}
        scrollTargetRef={tableHeaderRef}
        setSearchResult={setSearchResult}
        searchResult={searchResult}
        {...typedTableProps} />


    </div>


    <TypedTable table={table} {...typedTableProps} styles={styles}
     tablesFiltered={tablesFiltered}
      index={index}
       feedBackIsOpen={feedBackIsOpen}
       setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
        setCurrentTableId={setCurrentTableId}
        setInitialParameterType={setInitialParameterType}
        setCurrentParameter={setCurrentParameter}
        options={options} 
        id={id}
        tableDataMain={tableDataMain}
        searchResult={searchResult}
        />
{/* 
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
    )} */}

    {showAddTags === index && (
      <NewTag
        setShowNewTagModal={() => setShowAddTags(null)}
        setSelectedTags={setSelectedTags}
        selectedTags={waitingForTags ? table.selectedTags : selectedTags || []}
        setTags={setTags}
        tags={waitingForTags ? table.tags : tags || []}
      />
    )}

  </div>
   ))}
        {showDeleteTableModal !== null && (
          <DeleteChatAgents
            user={user}
            variant={'confirm'}
            type={'table'}
            table={tableDataMapArray[showDeleteTableModal]}
            deleteTableAndUpdateViewProps={deleteTableAndUpdateViewProps}
            deleteTableAndUpdateView={deleteTableAndUpdateView}
            setShowDeleteTableModal={setShowDeleteTableModal}
            closeModal={() => setShowDeleteTableModal(null)}
          />
        )}
  </>
)
};