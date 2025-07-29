import { useState, useEffect, useRef } from "react";
import styles from "./Tables.module.css";
import { useDispatch, useSelector } from "react-redux";


import OptionsSwitchComponent from "../../components/OptionsSwichComponent/OptionsSwitchComponent";
import { useTranslation } from "react-i18next";
import {
  createTable,
  createTableData,
  createVariable,
  deleteRowTable,
  deleteTable,
  getTableById,
  getTableData,
  getTableDataFiltered,
  getTables,
  getTablesWithCounts,
  getVariable,
  refreshTableInfo,
  updateTableName,
  updateTableType,
} from "../../../../actions/user";
import Button from "../../components/Button/Button";
import NewContact from "../../components/NewContact/NewContact";
import NewAsset from "../../components/NewAsset/NewAsset";
import NewBIll from "../../components/NewBIll/NewBIll";
import CreateParameterPopup from "../../components/CreateParameterPopup/CreateParameterPopup";
import ClientsHeader from "../../components/ClientsHeader/ClientsHeader";
import PaginationTables from "../../components/PaginationTables/PaginationTables";
import FiltersDropdownContainer from "../../components/FiltersDropdownContainer/FiltersDropdownContainer";
import OptionsPopup from "../../components/OptionsPopup/OptionsPopup";
import { ReactComponent as PencilEdit } from "../../assets/pencilEdit.svg";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";
import { ReactComponent as IconContact } from "../../components/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../../components/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../../components/HomeExplorer/assets/icon-tables.svg";
import { ReactComponent as IconAsset } from "../../components/HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as TableLockClose } from "../../assets/tableLockClose.svg";
import { ReactComponent as TableLockOpen } from "../../assets/tableLockOpen.svg";
import SelectAgentModal from "../ChatView/SelectAgentModal/SelectAgentModal";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  setContact,
  setContactTableId,
  setFatherNewContact,
} from "../../../../slices/contactsSlices";
import { setPaginationSlice } from "../../../../slices/paginationSlices";
import {
  setContactsTableLength,
  setFirstTimeContacts,
  setFatherNewBill,
  setCurrentTableNew,
} from "../../../../slices/userSlices";
import { setAsset, setFatherNewAsset } from "../../../../slices/assetsSlices";
import { formatAgoDate } from "../../../../utils/agoDateUtil";
import { getAllContacts } from "../../../../actions/contacts";
import CustomDropdown from "../../components/CustomDropdown/CustomDropdown";
import { TableStatsComponent } from "../../components/TablesComponents/TableStatsComponent/TableStatsComponent";
import TypedTable from "../../components/TablesComponents/TypedTable/TypedTable";
import useTables from "../../../../hooks/useTables";



const RenderedTableComponents = ({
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

  editingTableId,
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
  t
}) => {
  if (!tables || tables.length === 0) return null;
  const dropdownOptions = [
    { value: "", label: "Seleccione categoría" },
    { value: "contacts", label: "contacts" },
    { value: "assets", label: "assets" },
    { value: "docs", label: "docs" },
    { value: "blank", label: "undefined" },
  ]
  
  return tables.map((table, index) => (
    <div key={index} className={styles.tableWrapper}>
      <div className={styles.tableHeader}>
        <div>
          <CustomDropdown
            height="25px"
            options={optionsDropdown}
            selectedOption={optionSelected?.find((option) => option.id == table._id) ?.color}
            setSelectedOption={(options) => handleChangeColor(options, table)}
            father={"docHome"}
            placeholder={"Seleccione color"}
            generalStyleFilterSort={{
              background: "transparent",
              minWidth: "10px",
              color: "black",
            }}
            // arrowColorCustom={index != null  && colors[index]}
            arrowSizeCustom={12}
            stateStripe={false}
            // generalDropdownHeader={{fontWeight: "bold"}}
            tableSelectedColor={tableSelectedColor}
            setTableSelectedColor={setTableSelectedColor} />
        </div>
        <div className={styles.tableNameEditContainer}>
          <div
            className={table.color
              ? styles.iconsTypeTableWhite
              : styles.iconsTypeTable}
            style={{ background: table.color }}
          >
            {typeIcons[table.type] || null}
          </div>
          <input
            ref={(el) => (inputRefs.current[table._id] = el)}
            className={styles.editInput}
            value={editingTableId === table._id
              ? editedTableName
              : table.name || ""}
            disabled={editingTableId !== table._id}
            onChange={(e) => setEditedTableName(e.target.value)}
            onBlur={() => handleSaveName(table)}
            placeholder={t(table.type)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSaveName(table);
              }
            } } />

          <PencilEdit
            onClick={toggleEditTable(
              toggleEditTableProps.editingTableId, 
              table, 
              toggleEditTableProps.setEditingTableId, 
              toggleEditTableProps.handleSaveName, 
              toggleEditTableProps.setEditedTableName, 
              toggleEditTableProps.inputRefs)
            }
            className={styles.editButton} />
        </div>

        <div className={styles.editContainer}>
          <select
            value={table.type}
            onChange={handleTableTypedUpdate(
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
          </select>

          <div className={styles.privatePublicButton}>
            <div>
              {isChecked ? <TableLockOpen /> : <TableLockClose />}
              <span>{t("private")}</span>
              <OptionsSwitchComponent
                blackBg={true}
                isChecked={isChecked}
                setIsChecked={(check) => {
                  setIsChecked2(!isChecked2);
                  setIsChecked(!isChecked);
                } } />
            </div>
            <div>
              {isChecked2 ? <TableLockOpen /> : <TableLockClose />}
              <span>{t("public")}</span>
              <OptionsSwitchComponent
                blackBg={true}
                isChecked={isChecked2}
                setIsChecked={(check) => {
                  setIsChecked2(!isChecked2);
                  setIsChecked(!isChecked);
                } } />
            </div>
          </div>
          <Button
            action={processTableSelection(
              table,
              dispatch, 
              processTableSelectionProps.setShowPopupNewContact, 
              processTableSelectionProps.setShowPopup, 
              processTableSelectionProps.setActiveTable, 
              processTableSelectionProps.setShowNewContact, 
              processTableSelectionProps.setShowNewAsset, 
              processTableSelectionProps.setShowNewBill, 
              processTableSelectionProps.createData)
            }
          >
            {`${t("new")} ${table.type !== "blank" ? t(table.type) : t("element")} `}
          </Button>
          <Button
            type="white"
            action={() => { setActiveSelectIndex( index === activeSelectIndex ? null : index) } }
            headerStyle={{
            padding: "12px 0px",
            background: "#ECECF1",
            borderRadius: "12px",
            }}
            >
              <HorizontalDots className={styles.dotsEdit} />
            </Button>

            {activeSelectIndex === index && (
              <div className={styles.selectContainer} ref={selectRef}>
                <div onClick={deleteTableAndUpdateView(
                  dispatch, 
                  table, 
                  deleteTableAndUpdateViewProps.tableView, 
                  deleteTableAndUpdateViewProps.setActiveSelectIndex, 
                  deleteTableAndUpdateViewProps.id, 
                  deleteTableAndUpdateViewProps.navigate)}>
                  {t("delete")}
                </div>
              </div>
            )}
            </div>
          </div>

          <TypedTable table={table} {...typedTableProps} />

    </div>
  ))
};

const Tables = () => {  
  // Redux hooks and state variables for UI and logic
  const dispatch = useDispatch();
  const { t } = useTranslation(["Contacts", "Assets"]);
  const dynamicTableRef = useRef(null);
  const [documentSelected, setDocumentSelected] = useState([]);
  const [activeSelectIndex, setActiveSelectIndex] = useState(null);
  const [showNewContact, setShowNewContact] = useState(false);
  const [activeTable, setActiveTable] = useState(null);
  const [newAsset, setShowNewAsset] = useState(false);
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [showNewBill, setShowNewBill] = useState(false);
  const [editingTableId, setEditingTableId] = useState(null);
  const [editedTableName, setEditedTableName] = useState("");

  const [currentTableId, setCurrentTableId] = useState(null);
  const [currentTableType, setCurrentTableType] = useState(null);
  const [showPopupNewContact, setShowPopupNewContact] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopupNewAsset, setShowPopupNewAsset] = useState(false);
  const [showPopupNewTransaction, setShowPopupNewTransaction] = useState(false);
  const [docSelected, setDocSelected] = useState(false);

  
  
  const location = useLocation();
  const searchInputRef = useRef(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked2, setIsChecked2] = useState(true);

  

  const [stats, setStats] = useState([
    { title: 'assets', total: 0 },
    { title: 'contacts', total: 0 },
    { title: 'docs', total: 0 },
    { title: 'transactions', total: 0 },
    {
      title: 'newTable',
      action: async () => {
        await dispatch(
          createTable({ headers: headersTable, name: "", type: "blank" })
        );
        getAllTables();
        const res = await dispatch(getTablesWithCounts())
        console.log('res', res)
        if (id) {
          navigate('/admin/tables')
        }

      },
    },
  ]);

  const [allTransactionsInfo, setAllTransactionsInfo] = useState([]);
  const [allAssetsInfo, setAllAssetsInfo] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  
  const [selectedAgent, setSelectedAgent] = useState(false);
  const [showCreateParameterFromPopup, setShowCreateParameterFromPopup] = useState(false);
  const [showSelectAgent, setShowSelectAgent] = useState(false);
  const optionsDropdown = [t('#0000ff'), t('#10A37f'), t('#F6851b'), t('#000000'), t('#d4af37')];
  const [optionSelected, setOptionSelected] = useState([]);
  const [tableSelectedColor, setTableSelectedColor] = useState(true)


  const selectRef = useRef(null);

  
  const longPressTriggeredRef = useRef(false);
  const timerRef = useRef(null);

  // Selection logic for contacts/assets/docs
  const inputRefs = useRef({});

  


  const { tables, tableDataMap, totalPaginationTables, currentTableNew } =
    useSelector((state) => state.user);
  const {
    user,
    tableView,
  } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { id } = useParams();

  // const { contactLimitSlice, contactPageSlice } = useSelector( (state) => state.pagination );

  const {
    fetchTableData,
    getAllTables,
    toggleEditTable,
    handleTableTypedUpdate,
    processTableSelection,
    deleteTableAndUpdateView,
    createData,
    recient,
    handleSaveName,
    selectAllContacts,
    selectContact,
    handleActions,
    contactRenderRow,
    assetRenderRow,
    documentRenderRow,
    toggleSelection,
    setOrderedTable,
    setWidthColumn,
    handleClick,
    handleDoubleClick,
    saveParameter,
    getTableWithFilter,
    handleChangeColor,
    fnTableView,
    searchTerm,
    setSearchTerm,
    limit,
    setLimit,
    page,
    setPage,
    selectedOption,
    setSelectedOption,
    selectedRowIndex,
    setSelectedRowIndex,
    contactSelected
  } = useTables({ id, styles });
  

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
      name: "Estado",
      label: t("status"),
      subOptions: [
        { display: t("all"), value: "Todos" },
        { display: t("approved"), value: "Aprobados" },
        { display: t("notApproved"), value: "No aprobados" },
        { display: t("paid"), value: "Pagados" },
        { display: t("pending"), value: "Pendiente" },
        { display: t("defaulted"), value: "Incumplidos" },
        { display: t("expired"), value: "Vencido" },
        { display: t("cancelled"), value: "Anulados" },
      ],
    },
    {
      name: "Moneda Preferida",
      label: t("preferredCurrency"),
      subOptions: "currencies",
    },
    {
      name: "# Transacciones",
      label: t("transactions"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "Ingresos/Costes",
      label: t("incomeCosts"),
      subOptions: [
        {
          display: t("incomeHigherToLower"),
          value: "Ingresos de mayor a menor",
        },
        {
          display: t("incomeLowerToHigher"),
          value: "Ingresos de menor a mayor",
        },
        { display: t("costsHigherToLower"), value: "Costes de mayor a menor" },
        { display: t("costsLowerToHigher"), value: "Costes de menor a mayor" },
      ],
    },
    {
      name: "dateFilter",
      label: t("dateFilter"),
      subOptions: [
        { display: t("1month"), value: "1month" },
        { display: t("3month"), value: "3month" },
        { display: t("6month"), value: "6month" },
        { display: t("1year"), value: "1year" },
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


  const headersTable = [
    {
      label: "Nombre",
      key: "contactName",
      type: "textBox",
    },
    {
      label: "Correo",
      key: "companyEmail",
      type: "email",
    },
    {
      label: "Teléfono",
      key: "companyPhoneNumber",
      type: "number",
    },
    {
      label: "Dirección Física",
      key: "companyAddress",
      type: "textBox",
    },
    {
      label: "Número Fiscal",
      key: "taxNumber",
      type: "number",
    },
    {
      label: "Métodos de Pago",
      key: "cardNumber",
      type: "number",
    },
    {
      label: "Moneda Preferida",
      key: "preferredCurrency",
      type: "textBox",
    },
    {
      label: "Desde",
      key: "createdAt",
      type: "date",
    },
    {
      label: "transacciones",
      key: "transactions",
      type: "number",
    },
  ];

  const headersByType = {
    contacts: [
      {
        label: "Nombre",
        key: "contactName",
        type: "contact",
      },
      {
        label: "Correo",
        key: "companyEmail",
        type: "email",
      },
      {
        label: "Teléfono",
        key: "companyPhoneNumber",
        type: "phone",
      },
      {
        label: "Dirección Física",
        key: "companyAddress",
        type: "location",
      },
      {
        label: "Número Fiscal",
        key: "taxNumber",
        type: "number",
      },
      {
        label: "Métodos de Pago",
        key: "cardNumber",
        type: "number",
      },
      {
        label: "Moneda Preferida",
        key: "preferredCurrency",
        type: "textBox",
      },
      {
        label: "Desde",
        key: "createdAt",
        type: "date",
      },
      {
        label: "transacciones",
        key: "transactions",
        type: "number",
      },
    ],
    assets: [
      {
        label: "Código",
        key: "code",
        type: "number",
      },
      {
        label: "Nombre o Descripción",
        key: "name",
        type: "textBox",
      },
      {
        label: "Proveedor",
        key: "supplier_name",
        type: "textBox",
      },
      {
        label: "Categoría",
        key: "category",
        type: "textBox",
      },
      {
        label: ["Cantidad", "(Último mes)"],
        key: "quantity",
        type: "number",
      },
      {
        label: "Generado",
        key: "generated",
        type: "number",
      },
      {
        label: "Precio máximo",
        key: "maxPrice",
        type: "number",
      },
      {
        label: "Precio mínimo",
        key: "minPrice",
        type: "number",
      },
      {
        label: "Precio medio",
        key: "averagePrice",
        type: "number",
      },
      {
        label: "Desde",
        key: "createdAt",
        type: "date",
      },
    ],
    docs: [
      {
        label: "ID Transacción",
        key: "documentTitle",
        type: "number",
      },
      {
        label: "Descripción y Categoria",
        key: "description",
        type: "textBox",
      },
      {
        label: "Notas",
        key: "tag",
        type: "textBox",
      },
      {
        label: "Total",
        key: "total",
        type: "number",
      },
      {
        label: "Fecha",
        key: "date",
        type: "date",
      },
      {
        label: "Vencimiento",
        key: "expirationDate",
        type: "number",
      },
      {
        label: "Método de Pago",
        key: "payMethod",
        type: "number",
      },
      {
        label: "Estado",
        key: "state",
        type: "textBox",
      },
      {
        label: "Artículos",
        key: "items",
        type: "textBox",
      },
    ],
  };


  useEffect(() => {
    getAllTables();
  }, [id]);

  // Effect: closes dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setActiveSelectIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Effect: closes popup on wheel scroll
  useEffect(() => {
    if (!selectedRowIndex) return;

    const onWheel = (e) => {
      setSelectedRowIndex(null);

      if (dynamicTableRef.current) {
        dynamicTableRef.current.scrollBy({
          top: e.deltaY,
          behavior: "auto",
        });
      }
    };

    document.addEventListener("wheel", onWheel, {
      passive: true,
      capture: true,
    });
    return () =>
      document.removeEventListener("wheel", onWheel, {
        capture: true,
      });
  }, [selectedRowIndex]);

  // Effect: navigates to chat when agent is selected
  useEffect(() => {
    if (selectedAgent?._id) {
      navigate(`/admin/chat/${selectedAgent._id}`, {
        state: {
          rowId:
            "Necesito más información sobre el asset @" + talkToAIAssetInfo._id,
          // rowId: 'necesito que me des mas informacion acerda de este asset: ' + talkToAIAssetInfo._id,
          selectedAgentState: selectedAgent,
        },
      });
    }
  }, [selectedAgent._id]);

  // Effect: resets new table state on unmount
  useEffect(() => {
    return () => {
      dispatch(setCurrentTableNew([]));
    };
  }, []);

  // Effect: loads table view config if missing
  useEffect(() => {
    if (!tableView || tableView.length === 0) fnTableView();
  }, []);

  // Effect: disables body scroll when popup is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Effect: refetches table data when filters/pagination change
  useEffect(() => {
    const fn = async () => {
      for (let table of tables) {
        getTableWithFilter(table._id);
      }
    };
    if (tables.length > 0) fn(tables);
  }, [limit, page, searchTerm, selectedOption]);

  
  

  

  

  
  const typeIcons = {
    contacts: <IconContact />,
    docs: <IconDocument />,
    assets: <IconAsset />,
    blank: <IconTables />,
  };

  

  

  
  



  const clientsHeaderObjectProps = {
    customClientsHeaderStyles: {
      flexDirection: "row-reverse",
      alignItems: "center",
      gap: "20px",
    },
    conditionalPaginationComponent: totalPaginationTables > 20 && (
      <PaginationTables
        totalData={totalPaginationTables}
        limit={limit}
        page={page}
        setPage={setPage}
        setLimit={setLimit}
        father={"contact"} />
    ),
    localSearchParameters : {
      ref: searchInputRef,
      searchTerm: searchTerm,
      setSearchTerm: setSearchTerm,
    },
     filterButtonAndDropdown : (<>
        <Button
          headerStyle={{
            all: "unset",
            background: "#ececf1",
            color: "var(--_6-color)",
            padding: "1.5px 4.5px",
            borderRadius: "4px",
            fontWeight: 300,
            cursor: "pointer",
            fontSize: "12px",
            marginRight: "4px",
          }}
          type="white"
          action={() => searchInputRef.current.focus()}
        >
          K
        </Button>

        <FiltersDropdownContainer
          setSelectedFilters={setSelectedOption}
          selectedFilters={selectedOption}
          options={options} />
      </>)

  };

  
  return (
    <div
      className={`${styles.mainContainer} ${showPopupNewTransaction ? styles.sectionTableMoreBill : showPopup ? styles.sectionTableMore : ""}`}
    >
      <div className={`${styles.tablesContainer}`}>
        {/* stats */}
        {!id && (
          <div className={styles.headerInfoAccount}>
            <TableStatsComponent stats={stats} styles={styles} />
          </div>
        )}

        {/* filters */}
        <div className={styles.headerFilter}>
          <ClientsHeader
            father={"contacts"}
            customClientsHeader={clientsHeaderObjectProps.customClientsHeaderStyles}
            customSearchContainer={{ width: "100%" }}
            ref={searchInputRef}
            additionalInfo={ clientsHeaderObjectProps.conditionalPaginationComponent }
            searchProps={clientsHeaderObjectProps.localSearchParameters}
            searchChildren={ clientsHeaderObjectProps.filterButtonAndDropdown }
          />
        </div>

        {/* tables */}

        <div className={styles.tablesContent}>
          <RenderedTableComponents
            tables={tables}
            styles={styles}
            dispatch={dispatch}
            optionsDropdown={optionsDropdown}
            optionSelected={optionSelected}
            handleChangeColor={handleChangeColor}
            tableSelectedColor={tableSelectedColor}
            setTableSelectedColor={setTableSelectedColor}
            inputRefs={inputRefs}

            toggleEditTable={toggleEditTable}
            toggleEditTableProps={{
                editingTableId,
                setEditingTableId,
                handleSaveName,
                setEditedTableName,
                inputRefs
            }}


            
            handleTableTypedUpdate={handleTableTypedUpdate}
            handleTableTypedUpdateProps={{
              headersByType,
              headersTable,
              getAllTables
            }}

            processTableSelection={processTableSelection}
            processTableSelectionProps={{
              setShowPopupNewContact,
              setShowPopup,
              setActiveTable,
              setShowNewContact,
              setShowNewAsset,
              setShowNewBill,
              createData
            }}

            deleteTableAndUpdateView={deleteTableAndUpdateView}
            deleteTableAndUpdateViewProps={{
              tableView,
              setActiveSelectIndex,
              id,
              navigate
            }}

            isChecked2={isChecked2}
            isChecked={isChecked}
            setIsChecked={setIsChecked}
            setIsChecked2={setIsChecked2}
            activeSelectIndex={activeSelectIndex}
            setActiveSelectIndex={setActiveSelectIndex}
            setActiveTable={setActiveTable}
            typeIcons={typeIcons}
            handleSaveName={handleSaveName}
            editedTableName={editedTableName}
            setEditedTableName={setEditedTableName}
            setWidthColumn={setWidthColumn}
            setOrderedTable={setOrderedTable}
            selectRef={selectRef}
            t={t}

            typedTableProps={{
              tableDataMap,
              contactSelected,
              dynamicTableRef,
              contactRenderRow,
              assetRenderRow,
              documentRenderRow,
              selectAllContacts,
              toggleSelection,
              setOrderedTable,
              setWidthColumn,
              recient,
            }}
          />

        </div>

        {/* modals for new contacts - assets - bills */}

        {showNewContact && (
          <>
            <NewContact
              setShowNewContact={setShowNewContact}
              newContactProp={true}
              //   selectedContact={selectedContact}
              //   setShowNewBill={setShowNewBill}
              isGlobalTables={true}
              createData={createData}
              tableType={activeTable.type}
              tableId={activeTable._id}
              headers={activeTable.headers}
            />
          </>
        )}
        {newAsset && (
          <NewAsset
            setShowNewClient={setShowNewAsset}
            setShowAddTags={setShowAddTags}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            setTags={setTags}
            tags={tags}
            creatingBill={false}
            setShowNewAsset={setShowNewAsset}
            setShowNewContact={setShowNewContact}
            showNewContact={showNewContact}
            showAddTags={showAddTags}
            isGlobalTables={true}
            createData={createData}
            tableType={activeTable.type}
            tableId={activeTable._id}
            headers={activeTable.headers}
            fn={() => {}}
          />
        )}
        {showNewBill && (
          <NewBIll
            setShowNewBill={setShowNewBill}
            getDocuments={() => {}}
            isGlobalTables={true}
            createData={createData}
            tableType={activeTable.type}
            tableId={activeTable._id}
            headers={activeTable.headers}
          />
        )}

      </div>

      {/* 
      <div style={{ position: "relative", background: "red" }}>
        <div
          className={`${styles.popupContainer} ${showPopupNewContact ? styles.popupContainerVisible : ""}`}
          style={{ height: "93vh" }}
        >
          <NewContact
            type="popup"
            customStyleOverlay={{ width: "100%", height: "100%" }}
            customStyleNewContactContainer={{
              position: "relative",
              height: "100%",
            }}
            customStylePopupNewContaier={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleContactinfo={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleColumnRightContactInfo={{ alignItems: "center" }}
            customStyleModalTemplate={{ height: "100%" }}
            customStyleModalTemplateHeader={{ padding: "2px 5px 0px" }}
            customStyleLeftSide={{
              maxWidth: "96%",
              height: "min-content",
              width: "96%",
              padding: "0px 20px",
            }}
            customStyleContentContainer={{
              padding: "0px",
              height: "99%",
              marginTop: "-15px",
              pointerEvents: "none",
            }}
            customStyleButtonContainer={{ width: "100%" }}
            customStyleButtonHeader={{ width: "100%", margin: "10px" }}
            customStyleColumnDirection={{ flexDirection: "column" }}
            customStyleNavigationPopupsContainer={{
              overflow: "visible",
              height: "100%",
            }}
            customStyleSectionContact={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "start",
              alignItems: "start",
            }}
            fnContact={contactFn}
            setShowNewContact={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewContact(boolean);
            }}
            // newContactProp={newContactProp}
            // selectedContact={selectedContact}
            // setShowNewBill={setShowNewBill}
            setShowPopupNewContact={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewContact(boolean);
            }}
            setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
            tableId={currentTableId}
            tableType={currentTableType}
          />
        </div>

        <div
          className={`${styles.popupContainer} ${showPopupNewAsset ? styles.popupContainerVisible : ""}`}
          style={{ height: "93vh" }}
        >
          <NewAsset
            typeContainer="popup"
            customStyleOverlay={{ width: "100%", height: "100%" }}
            customStyleNewContactContainer={{
              position: "relative",
              height: "100%",
              width: "100%",
            }}
            // customStyleNewContactContainer={{ height: "100%", width: "100%" }}
            customStylePopupNewContaier={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleContactinfo={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleColumnRightContactInfo={{ alignItems: "center" }}
            customStyleModalTemplate={{ height: "100%" }}
            customStyleModalTemplateHeader={{ padding: "2px 5px 0px" }}
            customStyleLeftSide={{ maxWidth: "96%", height: "min-content" }}
            customStyleContentContainer={{
              padding: "0px",
              height: "99%",
              marginTop: "-15px",
              pointerEvents: "none",
            }}
            customStyleButtonContainer={{ width: "100%" }}
            customStyleButtonHeader={{ width: "100%", margin: "10px" }}
            customStyleColumnDirection={{ flexDirection: "column" }}
            customStyleNavigationPopupsContainer={{
              overflow: "visible",
              height: "100%",
            }}
            customStyleFormNewProduct={{ overflow: "unset" }}
            customStyleSectionContact={{ padding: "10px" }}
            setShowNewClient={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewAsset(boolean);
            }}
            setShowPopupNewAsset={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewAsset(boolean);
            }}
            setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
            tableId={currentTableId}
            tableType={currentTableType}
          />
        </div>
        <div
          className={`${styles.popupContainer} ${showPopupNewTransaction ? styles.popupContainerVisible : ""}`}
          style={{ height: "93vh" }}
        >
          <NewBIll
            typeContainer="popup"
            customStyleOverlay={{ width: "100%", height: "100%" }}
            customStyleNewContactContainer={{
              position: "relative",
              height: "100%",
            }}
            customStylePopupNewContaier={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleContactinfo={{
              flexDirection: "column",
              alignItems: "center",
            }}
            customStyleModalTemplate={{ height: "100%" }}
            customStyleModalTemplateHeader={{ padding: "15px 38px 15px 25px" }}
            customStyleLeftSide={{
              width: "100%",
              height: "auto",
              display: "flex",
              justifyContent: "center",
              maxWidth: "86%",
            }}
            customStyleContentContainer={{ padding: "0px", height: "90%" }}
            customStyleColumnRightContactInfo={{ padding: "0px" }}
            customStyleButtonContainer={{ width: "100%" }}
            customStyleButtonHeader={{ width: "100%", margin: "10px" }}
            customStyleColumnDirection={{ flexDirection: "column" }}
            customStyleNavigationPopupsContainer={{
              overflow: "visible",
              height: "100%",
            }}
            fatherDoc={docSelected}
            setShowNewBill={(boolean) => {
              setShowPopup(boolean);
              setShowPopupNewTransaction(boolean);
            }}
            // getDocuments={getDocuments}
            tableId={currentTableId}
            tableType={currentTableType}
          />
        </div>
      </div> 
      */}

      {showCreateParameterFromPopup && (
        <CreateParameterPopup
          saveParameter={saveParameter}
          setShowCreateParameter={setShowCreateParameterFromPopup}
          setState={setContactData}
          tableId={currentTableId}
        />
      )}

      {showSelectAgent && (
        <SelectAgentModal
          setState={setShowSelectAgent}
          setSelectedAgent={setSelectedAgent}
        />
      )}
    </div>
  );
};

export default Tables;




