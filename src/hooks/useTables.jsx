import { useDispatch, useSelector } from "react-redux";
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
  updateTableData,
  updateTableName,
  updateTableType,
  createVariableTableData,
  updateVariableTableData,
  getTableDataById,
  getTableDataMain,
  updateWidthColumn,
  updateOrderColumn,
} from "../actions/user";
import optionDots from "../views/Dashboard/assets/optionDots.svg";
import emptyImage from "../views/Dashboard/assets/ImageEmpty.svg";
import { useRef, useState, useEffect, useCallback } from "react";
// import AmountTransaction from "../views/Dashboard/components/AmountTransaction/AmountTransaction";
import {
  setContact,
  setContactTableId,
  setFatherNewContact,
} from "../slices/contactsSlices";
import { setPaginationSlice } from "../slices/paginationSlices";
import { setAsset, setFatherNewAsset } from "../slices/assetsSlices";
import { setFatherNewBill, setShowModal, setFiltersTable, setReloadTableData, setCurrentSidebarTable } from "../slices/userSlices";
import { useLocation, useNavigate } from "react-router-dom";
import OptionsPopup from "../views/Dashboard/components/OptionsPopup/OptionsPopup";
import { ReactComponent as IconContact } from "../views/Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../views/Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../views/Dashboard/components/PanelTemplate/HomeExplorer/assets/dbIcon.svg";
import { ReactComponent as IconAsset } from "../views/Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as StarPlus } from "../views/Dashboard/assets/starPlus.svg";
import { ReactComponent as IconFolder } from "../views/Dashboard/assets/folderClosed.svg";
import { ReactComponent as TableIconColor } from "../views/Dashboard/assets/tableIconColor.svg";
import { ReactComponent as LittleIconStateStripeDefaulted2 } from "../views/Dashboard/assets/littleIconStateStripeDefaulted2.svg";
import { ReactComponent as LittleIconStateStripeDue } from "../views/Dashboard/assets/littleIconStateStripeDue.svg";
import { ReactComponent as LittleIconStateStripePaid2 } from "../views/Dashboard/assets/littleIconStateStripePaid2.svg";
import { ReactComponent as LittleIconStateStripePending } from "../views/Dashboard/assets/littleIconStateStripePending.svg";
import { ReactComponent as LittleIconStateStripeVoided2 } from "../views/Dashboard/assets/littleIconStateStripeVoided2.svg";
import { ReactComponent as ApproveDocument } from "../views/Dashboard/assets/approveDocument.svg";
import { ReactComponent as CancelDocument } from "../views/Dashboard/assets/canceledDocument.svg"
import { getAllContacts } from "../actions/contacts";
import { formatAgoDate } from "../utils/agoDateUtil";
import e from "cors";
import { usePermissions } from "../utils/usePermissions";
import { v4 as uuidv4 } from "uuid";
import { validateFormulaBasic } from "../actions/formulas";
import EmailTooltip from "../views/Dashboard/components/type/EmailTooltip";
import PhoneTooltip from "../views/Dashboard/components/type/PhoneTooltip";
import WebTooltip from "../views/Dashboard/components/type/WebTooltip";
import LocationTooltip from "../views/Dashboard/components/type/LocationTooltip";
export default function useTables({ id, styles }) {
  const dispatch = useDispatch();
  const { user, tableView, typeOfAsset } = useSelector((state) => state.user);

  const { variables, currentCode } = useSelector((state) => state.variables);
  const { t } = useTranslation(["Contacts", "Assets"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoadingTables, setIsLoadingTables] = useState(false);
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(0);
  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z",
    Estado: "Todos",
    "Moneda Preferida": "USD",
    "# Transacciones": "Mayor a menos",
    "Ingresos/Costes": "Ingresos de mayor a menor",
  });
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [contactSelected, setContactSelected] = useState([]);
  const inputRef = useRef(null);
  const popupButtonRef = useRef([]);
  const [colorSelectedOptions, setColorSelectedOptions] = useState([]);
  const [editedTableName, setEditedTableName] = useState("");
  const [editingTableId, setEditingTableId] = useState(null);

  const [activeTable, setActiveTable] = useState(null);
  const dynamicTableRef = useRef(null);
  const [activeSelectIndex, setActiveSelectIndex] = useState(null);
  const [showNewContact, setShowNewContact] = useState(false);

  const [newAsset, setShowNewAsset] = useState(false);
  const [showAddTags, setShowAddTags] = useState(false);
  const [showAddTagsInTable, setShowAddTagsInTable] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTagsInTable, setSelectedTagsInTable] = useState([]);
  const [tagsInTable, setTagsInTable] = useState([]);
  const [showNewBill, setShowNewBill] = useState(false);

  const [currentTableId, setCurrentTableId] = useState(null);
  const [currentTableType, setCurrentTableType] = useState(null);
  const [showPopupNewContact, setShowPopupNewContact] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopupNewAsset, setShowPopupNewAsset] = useState(false);
  const [showPopupNewTransaction, setShowPopupNewTransaction] = useState(false);
  const [docSelected, setDocSelected] = useState(false);
  const [reloadVariable, setReloadVariable] = useState(false);
  const location = useLocation();
  const searchInputRef = useRef(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked2, setIsChecked2] = useState(true);
  const [feedBackIsOpen, setFeedBackIsOpen] = useState(false);
  const [showBeforeApproveDocumentInTable, setShowBeforeApproveDocumentInTable] = useState(false);
  const [showHistoryStatesNewBill, setShowHistoryStatesNewBill] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [disabledInfoBillInTable, setDisabledInfoBillInTable] = useState(false);
  const [copyClipboard, setCopyclipboard] = useState(false)
  const [selectedOptionState, setSelectedOptionState] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [infoBillInTable, setInfoBillInTable] = useState(null);
  const [showSendEmailModalInTable, setShowSendEmailModalInTable] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSelectAgentInTable, setShowSelectAgentInTable] = useState(false);
  const [selectedAgentInTable, setSelectedAgentInTable] = useState(false);
  const [talkToAIAssetInfoInTable, setTalkToAIAssetInfoInTable] = useState("");
  const [showDeleteBillInTable, setShowDeleteBillInTable] = useState(false);
  const [showVariableTooltip, setShowVariableTooltip] = useState(false);
  const [state, setState] = useState({
    parameters: [],
  })
  const { canCreateTables, permissionsUserInWorkspace, isLoadingPermissions } = usePermissions();
  const navigate = useNavigate();
  
  const createNewTable = useCallback(async () => {
    if (canCreateTables) {
      dispatch(setShowModal('newTable'))
      const res = await dispatch(getTablesWithCounts());
      if (id) {
        navigate("/admin/tables");
      }
    }
  }, [canCreateTables, dispatch, id, navigate]);
  const [stats, setStats] = useState([
    { title: "docs", total: 0 },
    { title: "contacts", total: 0 },
    { title: "assets", total: 0 },
    {
      title: "newTable",
      action: createNewTable,
      disabled: true
    }
  ]);

  useEffect(() => {
    setStats(prevStats => {
      const newStats = [...prevStats];
      const newTableIndex = newStats.findIndex(item => item.title === "newTable");

      if (newTableIndex !== -1) {
        newStats[newTableIndex] = {
          ...newStats[newTableIndex],
          action: createNewTable,
          disabled: isLoadingPermissions || !canCreateTables
        };
      }

      return newStats;
    });
  }, [canCreateTables, isLoadingPermissions, createNewTable]);


  const [selectedAgent, setSelectedAgent] = useState(false);
  const [showCreateParameterFromPopup, setShowCreateParameterFromPopup] =
    useState(false);
  const [currentParameter, setCurrentParameter] = useState(null)
  const [showSelectAgent, setShowSelectAgent] = useState(false);


  const optionsDropdown = [
    "docs",
    "assets",
    "contacts",
    "blank",
    "folder",
  ]



  const [tableSelectedColor, setTableSelectedColor] = useState(true);
  const [allTransactionsInfo, setAllTransactionsInfo] = useState([]);
  const [allAssetsInfo, setAllAssetsInfo] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [talkToAIAssetInfo, setTalkToAIAssetInfo] = useState(null);

  const selectRef = useRef(null);

  const longPressTriggeredRef = useRef(false);
  const timerRef = useRef(null);

  const inputRefs = useRef({});
  const [showDeleteTableModalParameter, setShowDeleteTableModalParameter] = useState(null)

  const { tables, tableDataMap, totalPaginationTables,
     currentTableNew, tablesSidebar, tableDataMain } =
    useSelector((state) => state.user);
  const [selectedElements, setSelectedElements] = useState({

  });

  // console.log(`\n tables ${JSON.stringify(tableDataMap)}`);

  const deleteParameterDB = async (parameter) => {

    if (tableView?.variables?.length > 0 && tableView?.variables?.find(param => param.id == parameter.id)) {
      let newTable = tableView.variables.filter(param => param.id !== parameter.id)

      await dispatch(createVariable({
        variableData: {
          category: "tableView", title: "tableView", type: "tableView", variables: newTable,
        }
      }))
      await dispatch(getVariable({ type: 'tableView' }))
    }


  }


  useEffect(() => {
    setSelectedElements((prevSelectedAssets) => {
      const newSelectedAssets = { ...prevSelectedAssets };
      Object.entries(contactSelected).forEach(([tableId, selectedIds]) => {
        if (!newSelectedAssets[tableId]) {
          newSelectedAssets[tableId] = {};
        }
        Object.keys(newSelectedAssets[tableId]).forEach((rowId) => {
          if (!selectedIds.includes(rowId)) {
            delete newSelectedAssets[tableId][rowId];
          }
        });
        selectedIds.forEach((rowId) => {
          const rowData = tableDataMap?.[tableId]?.find(
            (row) => row._id === rowId
          );
          if (rowData) {
            newSelectedAssets[tableId][rowId] = rowData;
          }
        });
      });
      return newSelectedAssets;
    });
  }, [contactSelected]);


  const onShareAssetLink = (e, assetId) => {
    e.stopPropagation();
    const url = `${window.location.href.replace("tables", "assets")}/${assetId}`;
    if (navigator.share) {
      navigator
        .share({
          title: t("share"),
          text: t("shareThisAsset"),
          url: url,
        })
        .catch((error) => {
          navigator.clipboard.writeText(url);
        });
    } else {
      navigator.clipboard.writeText(url);
    }
    setSelectedRowIndex(null);
  };

  const checkIfDuplicatingOnlyOne = (tableId) => {
    if (
      !Object.keys(selectedElements).includes(tableId) ||
      selectedElements[tableId].length === 1
    ) {
      return true;
    }
    return false;
  };


  const fetchTableData = async (tableId) => {
    const res = await dispatch(
      getTableDataFiltered({
        tableId,
        search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"],
        statusFilter: selectedOption.Estado,
        sortDate: selectedOption.dateFilter,
        sortQuantity: selectedOption.Generado,
        dateOrder: selectedOption.dateOrder,
      })
    );
  };

  const getAllTables = async () => {
    setIsLoadingTables(true);
    let res;
    let tables = [];

    if (id) {
      res = await dispatch(getTableById({ tableId: id }));
      if (res.payload?.table) {
        tables = [res.payload.table];
      }
    } else {
      res = await dispatch(getTables());
      if (res.payload?.tables) {
        tables = res.payload.tables;
      }
    }
    if (tables.length > 0) {
      for (let i = 0; i < tables.length; i++) {
        await fetchTableData(tables[i]._id);
        // Si es la última tabla, cambiar el estado a false
        if (i === tables.length - 1) {
          setIsLoadingTables(false);
        }
      }
    } else {
      setIsLoadingTables(false);
    }
  
  };


  const toggleEditTable = (
    editingTableId,
    setEditingTableId,
    table,
    handleSaveName,
    setEditedTableName,
    inputRefs
  ) => {
    if (editingTableId === table._id) {
      setEditingTableId(null);
      handleSaveName(table);
    } else {
      setEditingTableId(table._id);
      setEditedTableName(table.name || "");
    }
    setTimeout(() => {
      inputRefs.current[table._id]?.focus();
    }, 0);
  };




  const handleTableAccessPermitTypeUpdate = async (
    table, accessPermitType
  ) => {
    const resUpdate = await dispatch(updateTableType({
      tableId: table._id,
      accessPermitType: accessPermitType
    }))

    if (resUpdate?.payload?.success) {
      await getAllTables();
    }
  }
  const handleTableTypedUpdate = async (
    e,
    headersByType,
    headersTable,
    dispatch,
    table,
    getAllTables
  ) => {
    const newType = e.target.value;
    if (!newType) return;

    const resUpdate = await dispatch(
      updateTableType({
        tableId: table._id,
        newType,
      })
    );

    if (resUpdate?.payload?.success) {
      await getAllTables();
    }
  };

  const hide = (table) => {
    setShowPopup(false);
    setActiveTable(table);
  };


  const processTableSelection = async (
    table,
    dispatch,
    setShowPopupNewContact,
    setShowPopup,
    setActiveTable,
    setShowNewContact,
    setShowNewAsset,
    setShowNewBill,
    createData
  ) => {
    if (table.type === "contacts") {
      dispatch(setContact(null));
      setShowPopupNewContact(false);
      setShowNewContact(true);
      hide(table);

    } else if (table.type === "assets") {
      dispatch(setAsset(null));
      setShowNewAsset(true);
      hide(table);

    } else if (table.type === "docs") {
      setShowNewBill(true);
      hide(table);
    } else {
      createData(table._id, table.headers);
    }
  };


  const deleteTableAndUpdateView = async (
    dispatch,
    table,
    tableView,
    setActiveSelectIndex,
    id,
    navigate
  ) => {
    await dispatch(deleteTable({ tableId: table.tableId }));
    await dispatch(getTablesWithCounts())
    await dispatch(getTableDataMain())

    setActiveSelectIndex(null);
    if (id) {
      navigate("/admin/tables");
    }
  };


  const createData = async (tableId, headers, data, type) => {

    await dispatch(createTableData({ tableId, headers, data, type }));

    if(data?.tablesSelected?.length === 1){
      await fetchTableData(tableId);
    }
    else if(data?.tablesSelected?.length > 1){
      data?.tablesSelected?.forEach(async (table) => {
        await fetchTableData(table?.id);
      })
    }
    const response = await dispatch(refreshTableInfo({ tableId: tableId }));
  };

  const recient = (fecha) => {
    const fechaObj =
      fecha instanceof Date
        ? fecha
        : typeof fecha === "number"
          ? new Date(fecha)
          : new Date(fecha);

    if (isNaN(fechaObj.getTime())) {
      return false;
    }

    const diffMs = Date.now() - fechaObj.getTime();
    return diffMs >= 0 && diffMs < 1 * 60 * 1000;
  };

  const handleSaveName = async (table) => {
    dispatch(updateTableName({ tableId: table._id, newName: editedTableName }));
    getAllTables();
    setEditingTableId(null);
    dispatch(refreshTableInfo({ tableId: table._id }));
  };

  const selectAllContacts = (data, tableId) => {
    if (contactSelected?.[tableId]?.length === data?.length) {
      setContactSelected((prevItem) => {
        return { ...prevItem, [tableId]: [] };
      });
      setSelectedIds(false);
      setAllAssetsInfo([]);
      setAllTransactionsInfo([]);
    } else {
      setSelectedIds(true);
      const allContactIndexes = data.map((contact) => contact._id);
      setAllAssetsInfo(data);
      setContactSelected((prevItem) => {
        return { ...prevItem, [tableId]: allContactIndexes };
      });
    }
  };

  const selectContact = (rowIndex, contact, tableId) => {
    setContactSelected((prevItem) => {
      if (prevItem?.[tableId]?.length > 0) {
        if (prevItem[tableId].includes(contact._id)) {
          return {
            ...prevItem,
            [tableId]: prevItem[tableId].filter((i) => i !== contact._id),
          };
        } else {
          return {
            ...prevItem,
            [tableId]: [...prevItem[tableId], contact._id],
          };
        }
      } else {
        return { ...prevItem, [tableId]: [contact._id] };
      }
    });
  };

  const handleMouseDown = (index, row, tableId) => {
    longPressTriggeredRef.current = false;
    timerRef.current = setTimeout(() => {
      longPressTriggeredRef.current = true;
      inputRef.current?.click();
      selectContact(index, row, tableId);
    }, 600);
  };


  const handleMouseUp = () => {
    clearTimeout(timerRef.current);
  };

  const handleActions = (rowIndex, transaction, tableId) => {
    setShowPopup(false);
    setShowPopupNewContact(false);
    setShowPopupNewAsset(false);
    setShowPopupNewTransaction(false);
    setSelectedRowIndex(selectedRowIndex === rowIndex ? null : rowIndex);
    setCurrentTableId(tableId);
  };

  const handleDelete = async (tableId, rowId, type) => {


    if (type === "docs") {
      await dispatch(deleteRowTable({ tableId, rowId, onlyDelete: true }))
      await dispatch(getTableDataFiltered({ tableId }))
      await dispatch(getTablesWithCounts());
    } else {
      const res = await dispatch(getTableDataById({ tableId: tableId, rowId: rowId }))
      await dispatch(deleteRowTable({ tableId, rowId }));
      let tablesSelected = res?.payload?.data[0]?.tablesSelected
          for (const table of tablesSelected) {
            await dispatch(getTableDataFiltered({
              tableId: table.id,
            }));
          }
          await dispatch(getTablesWithCounts());
    }

  };


  const talkToAi = (rowId) => {
    setShowSelectAgent(true);
    // El rowId se pasará al modal a través del finalTranscript
  };


  const handleDoubleAsset = async (tableId, columns, assetData, type) => {
    const cleanAsset = (data) => {
      const newAsset = { ...data };
      delete newAsset._id;
      delete newAsset.userId;
      delete newAsset._rev;
      delete newAsset.createdAt;
      delete newAsset.updatedAt;
      return newAsset;
    };

    const selectedRows = Object.values(selectedElements[tableId] || {});
    if (checkIfDuplicatingOnlyOne(tableId)) {
      try {
        await createData(tableId, columns, cleanAsset(assetData), type);
      } catch (error) {
        console.error("Error duplicando row:", error);
      }
    } else if (selectedRows.length > 0) {
      try {
        await Promise.all(
          selectedRows.map((row) =>
            createData(tableId, columns, cleanAsset(row), type)
          )
        );
      } catch (error) {
        console.error("Error duplicando filas:", error);
      }
    } else {
      console.warn("No rows selected for duplication");
    }

    setContactSelected((prevItem) => ({ ...prevItem, [tableId]: [] }));
  };

              const [parentRect, setParentRect] = useState(null);
              const [tooltipHeights, setTooltipHeights] = useState({});

              const updateParentPosition = (el, rowId, key) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();

                const tooltipWidth = 200; // ancho máximo del tooltip
                const offset = 50; // separación horizontal deseada
                const margin = 8; // margen con el borde de la ventana

                const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 0;
                const maxLeft = Math.max(0, viewportWidth - tooltipWidth - margin) - 50;
                const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 0;
                const tooltipHeight = 100; // alto aproximado del tooltip
                
                let leftSafe = rect.left - offset;
                if (leftSafe > maxLeft) leftSafe = maxLeft;
                if (leftSafe < margin) leftSafe = margin;

                  const topSafe = calcTopSafe(rect, tooltipHeights[`${rowId}-${key}`])

                setParentRect({
                  top: rect.top,
                  left: rect.left,
                  right: rect.right,
                  bottom: rect.bottom,
                  width: rect.width,
                  height: rect.height,
                  leftSafe,
                  topSafe,
                });


              };

              

// callback ref por fila
const setTooltipRef = (rowId, key) => (el) => {
  const newKey = `${rowId}-${key}`
  if (!el) return;
  const { height } = el.getBoundingClientRect();
  setTooltipHeights((m) => ({ ...m, [newKey]: height }));
};

const calcTopSafe = (rect, tooltipH) => {
  const margin = 8;
  const vh = window.innerHeight;
  let top = rect.bottom + margin;
  if (top + tooltipH > vh - margin) {
    top = Math.max(margin, rect.top - tooltipH - margin - 20);
  }
  return top;
};


  const contactRenderRow = (
    row,
    index,
    onSelect,
    orderedColumns,
    tableId,
    tableType,
    columns,
    feedBackIsOpen
  ) => (
    <tr
      key={index}
      className={styles.optionsTr}
      onClick={() => handleClick(row, tableId, tableType)}
      onDoubleClick={() => handleDoubleClick(row, tableId, tableType)}
      onMouseDown={() => handleMouseDown(index, row, tableId)}
      onMouseUp={handleMouseUp}
      style={{
        background:
          recient(row.createdAt) 
            ? "#e4fff9"
            : "transparent",
      }}
    >
      <td
        style={{
          position: feedBackIsOpen ? "initial" :
            selectedRowIndex === index &&
            currentTableId === tableId &&
            "static",
            
        }}
      >
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover} style={{ position: feedBackIsOpen ? "initial" : "relative", }}>
            <input
              ref={inputRef}
              type="checkbox"
              name="contactSelected"
              onChange={() => { }}
              onClick={(e) => {
                e.stopPropagation();
              }}
              checked={
                contactSelected?.[tableId]?.includes(row._id) ? true : false
              }
            />
            <div
              className={styles.inputContainer}
              onClick={(e) => {
                e.stopPropagation();
                selectContact(index, row, tableId);

              }}
            ></div>
          </div>
          <div className={styles.edit}>
            <div
              ref={(el) => {
                if (!popupButtonRef.current[tableId]) {
                  popupButtonRef.current[tableId] = {};
                }
                return (popupButtonRef.current[tableId][index] = el);
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleActions(index, row, tableId);
              }}
              className={styles.dotsOptions}
            >
              <img src={optionDots} />
            </div>
          </div>
        </div>
        {selectedRowIndex === index && currentTableId === tableId && (
          <div className={styles.optionsPopupContainer}>
            <OptionsPopup
              style={{
                position: "fixed",
                top:
                  popupButtonRef.current[tableId]?.[
                    index
                  ]?.getBoundingClientRect().bottom +
                    200 >
                    window.innerHeight
                    ? popupButtonRef.current[tableId]?.[
                      index
                    ]?.getBoundingClientRect().top -
                    180 -
                    popupButtonRef.current[tableId]?.[index]?.offsetHeight
                    : popupButtonRef.current[tableId]?.[
                      index
                    ]?.getBoundingClientRect().top +
                    popupButtonRef.current[tableId]?.[index]?.offsetHeight,
                left: popupButtonRef.current[tableId]?.[
                  index
                ]?.getBoundingClientRect().left,
              }}
              close={setSelectedRowIndex}
              options={[
                {
                  label: t("edit"),
                  onClick: (e) => {
                    e.stopPropagation();
                    dispatch(setContact(row));
                    dispatch(
                      setPaginationSlice({
                        contactLimitSlice: limit,
                        contactPageSlice: page,
                      })
                    );
                    setShowPopupNewContact(false);

                    setSelectedRowIndex(null);
                    dispatch(setContactTableId(tableId));
                    dispatch(setFatherNewContact("tables"));
                    navigate(`/admin/contacts/${row._id}`, {
                      state: { backgroundLocation: location },
                    });
                  },
                },
                {
                  label: t("delete"),
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDelete(tableId, row._id);
                    setSelectedRowIndex(null);
                  },
                },
                {
                  label: `${t("share")}`,
                  onClick: (e) => onShareAssetLink(e, row._id),
                },
                {
                  label: <div className={styles.highlighted} > <StarPlus />{`${t("talkToAI")}`} </div>,
                  onClick: (e) => {
                    e.stopPropagation();
                    talkToAi(row._id);
                    setSelectedRowIndex(null);
                    setTalkToAIAssetInfo(row);
                  },
                  key: "highlighted"
                },
                {
                  label: `${t("double")}`,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDoubleAsset(tableId, columns, row, "contacts");
                    setSelectedRowIndex(null);
                  },
                },
              ]}
            />
          </div>
        )}
      </td>
      {orderedColumns
        .filter((col) => !col.hidden)
        .map(({ key, createdAt, type }, index) => {
          const value =
             key === "name" ? (
              <div className={styles.name}>
                <img src={row.image || emptyImage} alt="" />
                <div>
                  <span>{row?.name}</span>
                  <span>{row?.type}</span>
                </div>
              </div>
            ) : type === "phone" ?   (
              row?.[key]?.length > 1 ?
              <div className={styles.variableContainer}
              onMouseEnter={(e) => {
                setShowVariableTooltip(`phone${row?._id}`)
                dispatch(setFiltersTable(true))
                updateParentPosition(e.currentTarget, row?._id, key)
              }}
              onMouseLeave={() => {
                setShowVariableTooltip(false)
                dispatch(setFiltersTable(false))
              }}> <span>
                {  `${row?.[key]?.[0]?.code || ""}${row?.[key]?.[0]?.number || ""}`}
              </span>
              <span className={styles.variableContainerPlus}>
                +
              </span>
              {showVariableTooltip && showVariableTooltip === `phone${row?._id}` && 
              <div ref={(el) => {
                if(tooltipHeights[`${row?._id}-${key}`]) {
                return  
                }else{
                return setTooltipRef(row._id, key)(el)}}}
              className={styles.tooltip} 
              style={{ position: "fixed", top: parentRect?.topSafe, left: parentRect?.leftSafe, maxWidth: "200px" }}>
                <PhoneTooltip
                data={ row?.[key] ? row?.[key] : []}
                array={true}
                className={"contactAssetNavigation"}
              /></div>}
              </div>
             : (row?.[key]?.length === 1) ?
              `${row?.[key]?.[0]?.code || ""}${row?.[key]?.[0]?.number || ""}`
             : ""
            ): type === "email" ? (
             row?.[key]?.length > 1 ?
             <div className={styles.variableContainer}
            onMouseEnter={(e) => {
              setShowVariableTooltip(`email${row?._id}`)
              dispatch(setFiltersTable(true))
              updateParentPosition(e.currentTarget, row?._id, key)
            }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
              dispatch(setFiltersTable(false))
            }}> <span>
              {  `${row?.[key]?.[0]?.email}`}
                </span>
                <span className={styles.variableContainerPlus}>
                 +
                </span>
                {showVariableTooltip && showVariableTooltip === `email${row?._id}` && 
                <div ref={(el) => {
                if(tooltipHeights[`${row?._id}-${key}`]) {
                return  
                }else{
                return setTooltipRef(row._id, key)(el)}}}
                className={styles.tooltip} 
                style={{ position: "fixed", top: parentRect?.topSafe, left: parentRect?.leftSafe, maxWidth: "200px" }}>
                  <EmailTooltip
            data={ row?.[key] ? row?.[key] : []}
            array={true}
            className={"contactAssetNavigation"}
          /></div>}
                </div>
               : (row?.[key]?.length === 1) ?
                `${row?.[key]?.[0]?.email}`
               : ""
            ) : type === "location" ? (
              row?.[key]?.length > 1 ?
              <div className={styles.variableContainer}
              onMouseEnter={(e) => {
                setShowVariableTooltip(`location${row?._id}`)
                dispatch(setFiltersTable(true))
                updateParentPosition(e.currentTarget, row?._id, key)
              }}
              onMouseLeave={() => {
                setShowVariableTooltip(false)
                dispatch(setFiltersTable(false))
              }}> <span>
                {`${row?.[key]?.[0]?.address || ""} ${row?.[key]?.[0]?.population || ""} ${row?.[key]?.[0]?.province || ""} ${row?.[key]?.[0]?.zipCode || ""} ${row?.[key]?.[0]?.country || ""}`}
              </span>
              <span className={styles.variableContainerPlus}>
                +
              </span>
              {showVariableTooltip && showVariableTooltip === `location${row?._id}` && 
              <div ref={(el) => {
                if(tooltipHeights[`${row?._id}-${key}`]) {
                return  
                }else{
                return setTooltipRef(row._id, key)(el)}}}
                className={styles.tooltip} 
              style={{ position: "fixed", top: parentRect?.topSafe, left: parentRect?.leftSafe, maxWidth: "200px" }}>
                <LocationTooltip
                data={ row?.[key] ? row?.[key] : []}
                array={true}
                className={"contactAssetNavigation"}
              /></div>}
              </div>
             : (row?.[key]?.length === 1) ?
              `${row?.[key]?.[0]?.address || ""} ${row?.[key]?.[0]?.population || ""} ${row?.[key]?.[0]?.province || ""} ${row?.[key]?.[0]?.zipCode || ""} ${row?.[key]?.[0]?.country || ""}`
             : ""
            ) : type === "url" ? (
              row?.[key]?.length > 1 ?
              <div className={styles.variableContainer}
              onMouseEnter={(e) => {
                setShowVariableTooltip(`url${row?._id}`)
                dispatch(setFiltersTable(true))
                updateParentPosition(e.currentTarget, row?._id, key)
              }}
              onMouseLeave={() => {
                setShowVariableTooltip(false)
                dispatch(setFiltersTable(false))
              }}> <span>
                {`${row?.[key]?.[0] || ""}`}
              </span>
              <span className={styles.variableContainerPlus}>
                +
              </span>
              {
                showVariableTooltip && showVariableTooltip === `url${row?._id}` && 
              <div ref={(el) => {
                if(tooltipHeights[`${row?._id}-${key}`]) {
                return  
                }else{
                return setTooltipRef(row._id, key)(el)}}}
                className={styles.tooltip} 
              style={{ position: "fixed", top: parentRect?.topSafe, left: parentRect?.leftSafe, maxWidth: "200px" }}>
                <WebTooltip
                data={ row?.[key] ? row?.[key] : []}
                array={true}
                className={"contactAssetNavigation"}
              /></div>}
              </div>
             : (row?.[key]?.length === 1) ?
              `${row?.[key]?.[0] || ""}`
             : ""
            ) :  (
              typeof row?.[key] === "string" ? row?.[key] : "")
          return (
            <td
              key={key}
              style={{
                position: feedBackIsOpen && "initial",
                background:
                  recient(createdAt) 
                    // currentTableNew.find((id) => id == tableId)
                    ? "#e4fff9"
                    : "transparent",
              }}
            >
              {(row[key]) ? value : ""}
            </td>
          );
        })}
    </tr>
  );


  const assetRenderRow = (
    row,
    index,
    onSelect,
    orderedColumns,
    tableId,
    tableType,
    columns,
    feedBackIsOpen
  ) => (
    // console.log('row', row),
    <tr
      key={index}
      className={styles.optionsTr}
      onClick={() => handleClick(row, tableId, tableType)}
      onDoubleClick={() => handleDoubleClick(row, tableId, tableType)}
      onMouseDown={() => handleMouseDown(index, row, tableId)}
      onMouseUp={handleMouseUp}
      style={{
        background:
          recient(row.createdAt) 
            ? "#e4fff9"
            : "transparent",
      }}
    >
      <td
        style={{
          position: feedBackIsOpen ? "initial" :
            selectedRowIndex === index &&
            currentTableId === tableId &&
            "static",
        }}
      >
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover} style={{ position: feedBackIsOpen ? "initial" : "relative", }}>
            <input
              ref={inputRef}
              type="checkbox"
              name="contactSelected"
              onChange={() => { }}
              onClick={(e) => {
                e.stopPropagation();
              }}
              checked={contactSelected?.[tableId]?.includes(row._id)}
            />
            <div
              className={styles.inputContainer}
              onClick={(e) => {
                e.stopPropagation();
                selectContact(index, row, tableId);
                setAllAssetsInfo((prevState) => {
                  const exists = prevState.some(
                    (asset) => asset._id === row._id
                  );

                  if (exists) {
                    return prevState.filter((asset) => asset._id !== row._id);
                  } else {
                    return [...prevState, row];
                  }
                });
              }}
            ></div>
          </div>

          <div className={styles.edit}>
            <div
              ref={(el) => {
                if (!popupButtonRef.current[tableId]) {
                  popupButtonRef.current[tableId] = {};
                }
                return (popupButtonRef.current[tableId][index] = el);
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleActions(index, row, tableId);
              }}
              className={styles.dotsOptions}
            >
              <img src={optionDots} alt="options" />
            </div>
          </div>
        </div>
        {selectedRowIndex === index && currentTableId === tableId && (
          <div className={styles.optionsPopupContainer}>
            <OptionsPopup
              style={{
                position: "fixed",
                top:
                  popupButtonRef.current[tableId]?.[
                    index
                  ]?.getBoundingClientRect().bottom +
                    200 >
                    window.innerHeight
                    ? popupButtonRef.current[tableId]?.[
                      index
                    ]?.getBoundingClientRect().top -
                    180 -
                    popupButtonRef.current[tableId]?.[index]?.offsetHeight
                    : popupButtonRef.current[tableId]?.[
                      index
                    ]?.getBoundingClientRect().top +
                    popupButtonRef.current[tableId]?.[index]?.offsetHeight,
                left: popupButtonRef.current[tableId]?.[
                  index
                ]?.getBoundingClientRect().left,
              }}
              close={setSelectedRowIndex}
              options={[
                {
                  label: t("edit"),
                  onClick: (e) => {
                    e.stopPropagation();
                    setSelectedRowIndex(null);
                    dispatch(setAsset(row));
                    dispatch(
                      setPaginationSlice({ limitSlice: limit, pageSlice: page })
                    );
                    dispatch(setContactTableId(tableId));
                    dispatch(setFatherNewAsset("tables"));
                    navigate(`/admin/assets/${row._id}`, {
                      state: { backgroundLocation: location },
                    });
                  },
                },
                {
                  label: t("delete"),
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDelete(tableId, row._id);
                    setSelectedRowIndex(null);
                  },
                },
                {
                  label: `${t("share")}`,
                  onClick: (e) => onShareAssetLink(e, row._id),
                },
                {
                  label: `${t("talkToAI")}`,
                  onClick: (e) => {
                    e.stopPropagation();
                    talkToAi(row._id);
                    setSelectedRowIndex(null);
                    setTalkToAIAssetInfo(row);
                  },
                },
                {
                  label: `${t("double")}`,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDoubleAsset(tableId, columns, row, "assets");
                    setSelectedRowIndex(null);
                  },
                },
              ]}
            />
          </div>
        )}
      </td>
      {orderedColumns
        .filter((col) => !col.hidden)
        .map(({ key, createdAt, type }, index) => {
          const imageEmpty = "https://facturagpt.com/images/empty.png";
          const value =
            key === "name" ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                {" "}
                <img
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = emptyImage;
                  }}
                  src={row.image || emptyImage}
                  alt="Asset"
                  width="30"
                  height="30"
                />
                <div>
                  {row.name}
                  {false && (
                    <>
                      {row.description?.map((desc, index) => (
                        <div
                          key={index}
                          className={index == 0 && styles.titleInfoTd}
                        >
                          {desc}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ) : key === "createdAt" ? (
              row.createdAt ? (
                formatAgoDate({ dateString: row.createdAt, t })
              ) : (
                ""
              )
            ) : type === "url" ? (
              row?.[key]?.length > 1 ?
              <div className={styles.variableContainer}
              onMouseEnter={(e) => {
                setShowVariableTooltip(`url${row?._id}`)
                dispatch(setFiltersTable(true))
                updateParentPosition(e.currentTarget, row?._id, key)
              }}
              onMouseLeave={() => {
                setShowVariableTooltip(false)
                dispatch(setFiltersTable(false))
              }}> <span>
                {`${row?.[key]?.[0] || ""}`}
              </span>
              <span className={styles.variableContainerPlus}>
                +
              </span>
              {
                showVariableTooltip && showVariableTooltip === `url${row?._id}` && 
              <div ref={ (el) => {
                if(tooltipHeights[`${row?._id}-${key}`]) {
                return  
                }else{
                return setTooltipRef(row._id, key)(el)}}}

              className={styles.tooltip} 
              style={{ position: "fixed", top: parentRect?.topSafe, left: parentRect?.leftSafe, maxWidth: "200px" }}>
                <WebTooltip
                data={ row?.[key] ? row?.[key] : []}
                array={true}
                className={"contactAssetNavigation"}
              /></div>}
              </div>
             : (row?.[key]?.length === 1) ?
              `${row?.[key]?.[0] || ""}`
             : ""
            ) : type === "" ? (
              <div className={styles.tags}>
                <span className={`${styles.tag} ${styles[row?.tag]}`}></span>
              </div>
            )
              : (
                typeof row?.[key] === "string" ? row?.[key] : ""
              );
          return (
            <td
              key={key}
              style={{
                position: feedBackIsOpen && "initial",
                background:
                  recient(createdAt) 
                    // currentTableNew.find((id) => id == tableId)
                    ? "#e4fff9"
                    : "transparent",
              }}
            >
              {/* j */}
              {(row[key]) ? value : ""}
            </td>
          );
        })}
    </tr>
  );


  const documentRenderRow = (
    row,
    index,
    onSelect,
    orderedColumns,
    tableId,
    tableType,
    columns,
    feedBackIsOpen
  ) => (
    <tr
      key={index}
      className={styles.optionsTr}
      onClick={() => handleClick(row, tableId, tableType)}
      onDoubleClick={() => handleDoubleClick(row, tableId, tableType)}
      onMouseDown={() => handleMouseDown(index, row, tableId)}
      onMouseUp={handleMouseUp}
      style={{
        background:
          recient(row.createdAt) 
            ? "#e4fff9"
            : "transparent",
      }}
    >
      <td
        style={{
          position: feedBackIsOpen ? "initial" :
            selectedRowIndex === index &&
            currentTableId === tableId &&
            "static",
        }}
      >
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover} style={{ position: feedBackIsOpen ? "initial" : "relative", }}>
            <input
              ref={inputRef}
              type="checkbox"
              name="contactSelected"
              onChange={() => { }}
              onClick={(e) => {
                e.stopPropagation();
              }}
              checked={contactSelected?.[tableId]?.includes(row._id)}
            />
            <div
              className={styles.inputContainer}
              onClick={(e) => {
                e.stopPropagation();
                selectContact(index, row, tableId);
                setAllTransactionsInfo((prevState) => {
                  const exists = prevState.some(
                    (asset) => asset._id === row._id
                  );

                  if (exists) {
                    return prevState.filter((asset) => asset._id !== row._id);
                  } else {
                    return [...prevState, row];
                  }
                });
              }}
            ></div>
          </div>

          <div className={styles.edit}>
            <div
              ref={(el) => {
                if (!popupButtonRef.current[tableId]) {
                  popupButtonRef.current[tableId] = {};
                }
                return (popupButtonRef.current[tableId][index] = el);
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleActions(index, row, tableId);
              }}
              className={styles.dotsOptions}
            >
              <img src={optionDots} />
            </div>
            {selectedRowIndex === index && currentTableId === tableId && (
              <div className={styles.optionsPopupContainer}>
                <OptionsPopup
                  style={{
                    position: "fixed",
                    top:
                      popupButtonRef.current[tableId]?.[
                        index
                      ]?.getBoundingClientRect().bottom +
                        200 >
                        window.innerHeight
                        ? popupButtonRef.current[tableId]?.[
                          index
                        ]?.getBoundingClientRect().top -
                        180 -
                        popupButtonRef.current[tableId]?.[index]?.offsetHeight
                        : popupButtonRef.current[tableId]?.[
                          index
                        ]?.getBoundingClientRect().top +
                        popupButtonRef.current[tableId]?.[index]
                          ?.offsetHeight,
                    left: popupButtonRef.current[tableId]?.[
                      index
                    ]?.getBoundingClientRect().left,
                  }}
                  close={setSelectedRowIndex}
                  options={[
                    {
                      label: t("edit"),
                      onClick: (e) => {
                        e.stopPropagation();
                        setShowPopupNewTransaction(false);
                        dispatch(setFatherNewBill("tables"));
                        dispatch(
                          setPaginationSlice({
                            limitSlice: limit,
                            pageSlice: page,
                          })
                        );
                        navigate(`/admin/docs/${id}/${row._id}`);
                        setSelectedRowIndex(null);
                        dispatch(setContactTableId(tableId));
                      },
                    },
                    {
                      label: t("delete"),
                      onClick: (e) => {
                        e.stopPropagation();
                        handleDelete(tableId, row._id, "docs");
                        setSelectedRowIndex(null);
                      },
                    },
                    {
                      label: `${t("share")}`,
                      onClick: (e) => onShareAssetLink(e, row._id),
                    },
                    {
                      label: `${t("talkToAI")}`,
                      onClick: (e) => {
                        e.stopPropagation();
                        talkToAi(row._id);
                        setSelectedRowIndex(null);
                        setTalkToAIAssetInfo(row);
                      },
                    },
                    {
                      label: `${t("double")}`,
                      onClick: (e) => {
                        e.stopPropagation();
                        handleDoubleAsset(tableId, columns, row, "docs");
                        setSelectedRowIndex(null);
                      },
                    },
                  ]}
                />
              </div>
            )}
          </div>
        </div>
      </td>

      {orderedColumns.map(({ key, createdAt }, index) => {
        const value =
          key === "id" ? (
            <div className={styles.idContainer}>
              <img src={pdf} className={styles.pdfIcon} />
              <p> {row._id}</p>
            </div>
          ) : key === "createdAt" ? (
            row.createdAt ? (
              formatAgoDate({ dateString: row.createdAt, t })
            ) : (
              ""
            )
          ) : key === "description" ? (
            <p
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
              }}
            >
              {row?.description
                ? row?.description.map((item, index) => (
                  <span key={index}>{item}</span>
                ))
                : t("noDescription")}
            </p>
          ) : key === "tag" ? (
            <div className={styles.tags}>
              <span className={`${styles.tag} ${styles[row?.tag]}`}></span>
            </div>
          ) : key === "total" ? (
            <>
              {row?.total} {""} {user?.currency || "EUR"}
            </>
          ) : key === "payMethod" ? (
            <>{row?.payMethod ? row?.payMethod : t("unspecified")}</>
          ) : key === "state" ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <span >
                &bull;
              </span>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column-reverse",
                }}
              >
                {Array.isArray(row.state) ? (
                  row.state.map((item, itemIndex) => (
                    <p
                      key={itemIndex}
                      style={{
                        color: itemIndex === 1 ? "blue" : "",
                        fontWeight: itemIndex === 1 ? "600" : "inherit",
                        margin: "0",
                      }}

                    >
                      {item}
                    </p>
                  ))
                ) : (
                  <p>{row.state}</p>
                )}
              </div>
            </div>
          ) : key === "items" ? (
            <div className={styles.actions}>
              {" "}
              <div className={styles.transacciones}>
                <a
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/admin/panel/${row._id}`);
                  }}
                  href="#"
                >
                  {t("seeArticles")}
                </a>
                <span>(2.345)</span>
              </div>{" "}
            </div>
          ) : (
            key.split(".").reduce((acc, part) => acc?.[part], row) || ""
          );

        return (
          <td
            key={key}
            style={{
              position: feedBackIsOpen && "initial",
              background:
                recient(createdAt) 
                  // currentTableNew.find((id) => id == tableId)
                  ? "#e4fff9"
                  : "transparent",
            }}
          >
            {(row[key] && typeof row[key] === "string") || !(row[key]) ? value : "ver variable"}
          </td>
        );
      })}
    </tr>
  );


  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };


  const fnTableView = async () => {
    await dispatch(getVariable({ type: "tableView" }));
  };

  const reorderParametersFromTableView = (newParameters, tableViewTables, activeId, overId) => {
    if (!newParameters || !tableViewTables) return newParameters;

    const tableViewMap = new Map();
    tableViewTables.forEach((col, index) => {
      if (col.label) {
        tableViewMap.set(col.label, { ...col, tableIndex: index });
      }
    });

    const parametersMap = new Map();
    newParameters.forEach((param, index) => {
      parametersMap.set(param.name, { ...param, paramIndex: index });
    });

    const activeObject = parametersMap.get(activeId);
    const overObject = parametersMap.get(overId);

    if (!activeObject || !overObject) {
      return newParameters;
    }

    let updatedActiveObject = { ...activeObject };
    if (activeObject.category && !activeObject.code) {
      let newCategory = null;

      if (overObject.code) {
        newCategory = overObject.code;
      } else if (overObject.category) {
        newCategory = overObject.category;
      }

      if (newCategory) {
        updatedActiveObject = { ...activeObject, category: newCategory };
      }
    }

    const reorderedParameters = [...newParameters];

    const activeTableIndex = tableViewMap.get(activeId)?.tableIndex;
    const overTableIndex = tableViewMap.get(overId)?.tableIndex;

    if (activeTableIndex !== undefined && overTableIndex !== undefined) {
      const wasActiveBeforeOver = activeTableIndex < overTableIndex;

      const currentActiveIndex = reorderedParameters.findIndex(p => p.name === activeId);
      if (currentActiveIndex !== -1) {
        reorderedParameters.splice(currentActiveIndex, 1);
      }

      const overParamIndex = reorderedParameters.findIndex(p => p.name === overId);

      if (overParamIndex !== -1) {
        let newActiveIndex;

        if (wasActiveBeforeOver) {
          newActiveIndex = overParamIndex;
        } else {
          newActiveIndex = overParamIndex + 1;
        }

        reorderedParameters.splice(newActiveIndex, 0, updatedActiveObject);
      }
    }


    return reorderedParameters;
  };


  const setOrderedTable = async ({activeIndex, overIndex, tableId, type}) => {
    await dispatch(updateOrderColumn({ tableId, activeIndex, overIndex, type }))
    await dispatch(getTableDataFiltered({ tableId }))
  };

  const setWidthColumn = async (columnWidths, id) => {
    await dispatch(updateWidthColumn({ tableId: id, data: columnWidths }))
  };


  const handleClick = (row, tableId, tableType) => {
    if (!longPressTriggeredRef.current) {
      if (tableType == "contacts") {
        dispatch(setCurrentSidebarTable({tableId: row.tableId, rowId: row._id}));
        dispatch(setContact(row));
        dispatch(
          setPaginationSlice({
            contactLimitSlice: limit,
            contactPageSlice: page,
          })
        );
        setCurrentTableId(tableId);
        setCurrentTableType(tableType);
        dispatch(setContactTableId(tableId));
        setShowPopupNewContact(true);
        setShowPopupNewAsset(false);
        setShowPopupNewTransaction(false);
        setShowPopup(true);
        dispatch(setFatherNewContact("tables"));
      } else if (tableType == "assets") {
        dispatch(setCurrentSidebarTable({tableId: row.tableId, rowId: row._id}));
        setCurrentTableId(tableId);
        setCurrentTableType(tableType);
        dispatch(setContactTableId(tableId));
        setShowPopup(true);
        setShowPopupNewTransaction(false);
        setShowPopupNewContact(false);
        setShowPopupNewAsset(true);
        dispatch(setAsset(row));
        dispatch(setPaginationSlice({ limitSlice: limit, pageSlice: page }));
        dispatch(setFatherNewAsset("tables"));
      } else if (tableType == "docs") {
        setCurrentTableId(tableId);
        setCurrentTableType(tableType);
        dispatch(setContactTableId(tableId));
        setShowPopup(true);
        setShowPopupNewAsset(false);
        setShowPopupNewContact(false);
        setShowPopupNewTransaction(true);
        dispatch(setFatherNewBill("tables"));
        dispatch(setPaginationSlice({ limitSlice: limit, pageSlice: page }));
        setDocSelected(row);
      }
    }
  };


  const handleDoubleClick = (row, tableId, tableType) => {
    setShowPopup(false);
    if (tableType == "contacts") {
      dispatch(setContact(row));
      dispatch(
        setPaginationSlice({ contactLimitSlice: limit, contactPageSlice: page })
      );
      setShowPopupNewContact(false);

      dispatch(setContactTableId(tableId));
      dispatch(setFatherNewContact("tables"));
      navigate(`/admin/contacts/${row._id}`, {
        state: { backgroundLocation: location },
      });
    } else if (tableType === "assets") {
      setShowPopupNewAsset(false);
      dispatch(setAsset(row));
      dispatch(setPaginationSlice({ limitSlice: limit, pageSlice: page }));
      dispatch(setFatherNewAsset("tables"));
      dispatch(setContactTableId(tableId));
      navigate(`/admin/assets/${row._id}`
        , {
          state: { backgroundLocation: location },
        }
      );
    } else if (tableType === "docs") {
      setShowPopupNewTransaction(false);
      dispatch(setFatherNewBill("tables"));
      dispatch(setPaginationSlice({ limitSlice: limit, pageSlice: page }));
      navigate(`/admin/docs/${id}/${row._id}`);
    }
  };


  const saveParameter = async (parameter, tableId,setShowCreateParameter) => {
    let table = tableDataMap[tableId].filter(table => table?.hasOwnProperty("main"))[0]
    console.log('parameter',parameter)
    // Validación previa para fórmulas en modo básico
    if(parameter.type === 'formula' && parameter.modeRelationship === 'basic'){
      console.log('Ejecutando validación previa para fórmula en modo básico');
      const validationResult = await dispatch(validateFormulaBasic({ variableData: parameter }));
      console.log('validationResult',validationResult)
      
      // Verificar si la validación falló
      if (validationResult.type === 'variables/validateFormulaBasic/rejected') {
        console.error('Validación de fórmula falló:', validationResult.payload);
        // Mostrar error al usuario y detener completamente la ejecución
        return; // Detiene completamente la ejecución de saveParameter
      }
      
      console.log('Validación de fórmula exitosa, continuando con saveParameter');
    }
    
    if (parameter.hasOwnProperty("code")) {
      if (table?.variables?.length > 0) {
        await dispatch(createVariable(
          {
            variableData: {
              category: "tableView", title: "tableView",
              type: "tableView",
              variables: [parameter, ...tableView.variables],
            }
          }))
      }
      else {
        await dispatch(createVariable({ variableData: { category: "tableView", title: "tableView", type: "tableView", variables: [parameter] } }))
      }
    } else {
      const newParameter = {
        ...parameter,
        category: tableView?.variables?.length > 0 ? tableView?.variables[0]?.code : "",
      }
      if (tableView?.variables?.length > 0) {
        await dispatch(createVariable(
          {
            variableData: {
              category: "tableView", title: "tableView",
              type: "tableView",
              variables: [tableView.variables[0], newParameter, ...tableView.variables.slice(1)]
            }
          }))
      }
      else {
        await dispatch(createVariable
          ({
            variableData: {
              category: "tableView", title: "tableView",
              type: "tableView", variables: [newParameter]
            }
          }))
      }
    }
    await dispatch(createVariableTableData({ tableId, mainId: table?._id, parameter: parameter, code: currentCode || "" }))
    await dispatch(getVariable({ type: 'tableView' }))
    await dispatch(getTableDataFiltered({ tableId }))
    setShowCreateParameter(false)
  };

  const updateParameter = async (parameter, tableId ) => {

    await dispatch(updateVariableTableData({
      tableId: tableId,
      mainId: tableDataMap[tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { editParameter: { name: parameter.name, id: parameter.id, parameter: parameter } }
    }))
    await dispatch(getTableDataFiltered({ tableId: tableId }))

    if (parameter.name === "locations") {
      let newInfoBill = parameter.infoBill.map(detail => ({ ...detail, id_: detail.id }))
      await dispatch(createVariable({
        variableData: {
          locations: newInfoBill,
          type: "location",
          category: "location",
          title: "location",
        },
      }))
      await dispatch(getVariable({ type: "location" }));
    }
    let userData = await dispatch(getTableDataById({tableId: tableId, rowId: parameter.rowId}))
    userData = userData.payload.data[0]
    if(userData?.tablesSelected?.length > 0){
      
      await dispatch(updateTableData({ tableId: userData?.tableId, data: userData }));
      userData?.tablesSelected?.forEach(async (table) => {
        await dispatch(getTableDataFiltered({tableId: table?.id}));
            await dispatch(refreshTableInfo({ tableId: table?.id }));
      })
    }

    
    setReloadVariable(parameter.rowId)
  }


  const getTableWithFilter = (tableId) => {
    dispatch(
      getTableDataFiltered({
        tableId,
        search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"],
        statusFilter: selectedOption.Estado,
        sortDate: selectedOption.dateFilter,
        sortQuantity: selectedOption.Generado,
        dateOrder: selectedOption.dateOrder,
      })
    );
  };


  const createAssetVariables = async () => {
    await dispatch(
      createVariable({
        variableData: {
          category: "tableView",
          title: "tableView",
          type: "tableView",

          variables:
            [
              { name: "Identificación del activo", code: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "name", subName: "Nombre", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "category", subName: "Categoría", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "description", subName: "Descripción", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "referenceCode", subName: "#Código de referencia", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "referenceUrl", subName: "URL", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "provider", subName: "Provedor", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "locations", subName: "Ubicación", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "tablesSelected", subName: "Tabla", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },


              { name: "Información financiera", code: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "typeFinancialInformation", subName: "Tipo", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "typeOfExpense", subName: "Tipo de gasto/ingreso", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "baseImport", subName: "Base de importe", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "taxQuantity", subName: "Impuesto", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              { name: "retentionQuantity", subName: "Retención", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              { name: "costProduction", subName: "Costo de producción/adquisición", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "retail_price", subName: "Recomended retail price (RRP)", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "supplement", subName: "Suplemento", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },


              { name: "Insumo", code: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), },
              { name: "Texto", subName: "Valor", category: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "Texto", subName: "valor", category: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },


              { name: "Suplentes y sustitutos", code: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              { name: "Texto", subName: "Valor", category: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "Texto", subName: "valor", category: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

              { name: "Variantes", code: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              { name: "Texto", subName: "Valor", category: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "Texto", subName: "valor", category: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

              { name: "Nueva categoría", code: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              { name: "Texto", subName: "Valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "Texto", subName: "valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "Texto", subName: "Valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "chronometer" },
              { name: "Texto", subName: "valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },

              { name: "Identificación del contacto", code: "contactIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "name", subName: "name", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "category", subName: "category", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "companyEmail", subName: "email", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "email" },
              { name: "companyPhoneNumber", subName: "phone", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "webSite", subName: "webSite", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "dni", subName: "dni", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "taxNumber", subName: "taxNumber", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "tablesSelected", subName: "Tabla", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },


              { name: "Detalles de facturación", code: "billingDetails", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "infoBill", subName: "Dirección", category: "billingDetails", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "paymethod", subName: "Metodo de pago", category: "billingDetails", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },

              { name: "Categoría Variables", code: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "Texto", subName: "Valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "Texto", subName: "valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "Texto", subName: "Valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "email" },
              { name: "Texto", subName: "valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },

              { name: "Identificación", code: "documentIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "documentTitle", subName: "value", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "documentType", subName: "documentType", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "location", subName: "localLocation", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "email" },
              { name: "state", subName: "state", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "issueDate", subName: "issueDate", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "expirationDate", subName: "expirationDate", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "invoiceNumber", subName: "invoiceNumber", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "corporativeLogos", subName: "corporativeLogos", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },
              { name: "signatureImages", subName: "signatureImages", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },
              { name: "qr", subName: "QR", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },


              { name: "client", code: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "contacts", subName: "name", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "contacts", subName: "billingAddress", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "language", subName: "language", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "currency", subName: "currency", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },

              { name: "lines", code: "lines", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "localAssets", subName: "assetName", category: "lines", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "localAssets", subName: "assetName", category: "lines", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },

              { name: "detailsFinancial", code: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "incomeType", subName: "withoutClassifying", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "totalBaseImport", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "totalTaxes", subName: "0%", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "retention", subName: "0%", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              // { name: "equivalenceSurcharge", subName: "assetName", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "totalExpensesCovered", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "subtotal", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "discountGlobal", subName: "0,00%", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "amountAlreadyPaid", subName: "-00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "totalToPay", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },

              { name: "paymentMethods", code: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "conditionsPaymethod", subName: "conditions", category: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "paymethod", subName: "paymentMethods", category: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "paymethod", subName: "paymentMethods", category: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
            
            ],
          assetVariablesDefault:
            [
              { name: "Identificación del activo", code: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "name", subName: "Nombre", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "category", subName: "Categoría", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "description", subName: "Descripción", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "referenceCode", subName: "#Código de referencia", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "referenceUrl", subName: "URL", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "provider", subName: "Provedor", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "locations", subName: "Ubicación", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "tablesSelected", subName: "Tabla", category: "assetIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },


              { name: "Información financiera", code: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "typeFinancialInformation", subName: "Tipo", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "typeOfExpense", subName: "Tipo de gasto/ingreso", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "baseImport", subName: "Base de importe", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "taxQuantity", subName: "Impuesto", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              { name: "retentionQuantity", subName: "Retención", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              { name: "costProduction", subName: "Costo de producción/adquisición", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "retail_price", subName: "Recomended retail price (RRP)", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "supplement", subName: "Suplemento", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },


              { name: "Insumo", code: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), },
              { name: "Texto", subName: "Valor", category: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "Texto", subName: "valor", category: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },


              { name: "Suplentes y sustitutos", code: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              { name: "Texto", subName: "Valor", category: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "Texto", subName: "valor", category: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

              { name: "Variantes", code: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              { name: "Texto", subName: "Valor", category: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "Texto", subName: "valor", category: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

              { name: "Nueva categoría", code: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
              { name: "Texto", subName: "Valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "Texto", subName: "valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "Texto", subName: "Valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "chronometer" },
              { name: "Texto", subName: "valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
            ],

          contactVariablesDefault:
            [
              { name: "Identificación del contacto", code: "contactIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "name", subName: "name", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "category", subName: "category", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "companyEmail", subName: "email", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "email" },
              { name: "companyPhoneNumber", subName: "phone", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "webSite", subName: "webSite", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "dni", subName: "dni", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "taxNumber", subName: "taxNumber", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "tablesSelected", subName: "Tabla", category: "contactIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "unitOfMeasurement" },


              { name: "Detalles de facturación", code: "billingDetails", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "infoBill", subName: "Dirección", category: "billingDetails", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "paymethod", subName: "Metodo de pago", category: "billingDetails", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },

              { name: "Categoría Variables", code: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "Texto", subName: "Valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
              { name: "Texto", subName: "valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
              { name: "Texto", subName: "Valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "email" },
              { name: "Texto", subName: "valor", category: "variablesCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
            ],
            docVariablesDefault:
            [
              { name: "Identificación", code: "documentIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "documentTitle", subName: "value", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "documentType", subName: "documentType", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "location", subName: "localLocation", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "state", subName: "state", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "issueDate", subName: "issueDate", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "date" },
              { name: "expirationDate", subName: "expirationDate", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "date" },
              { name: "invoiceNumber", subName: "invoiceNumber", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "corporativeLogos", subName: "corporativeLogos", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "image" },
              { name: "signatureImages", subName: "signatureImages", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "digitalSignature" },
              { name: "qr", subName: "QR", category: "documentIdentificate", hidden: false, delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "qr" },


              { name: "client", code: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "contacts", subName: "name", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "contact" },
              { name: "contacts", subName: "billingAddress", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "language", subName: "language", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "language" },
              { name: "currency", subName: "currency", category: "clientData", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "currency" },

              { name: "lines", code: "lines", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "localAssets", subName: "assetName", category: "lines", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
              { name: "localAssets", subName: "assetName", category: "lines", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

              { name: "detailsFinancial", code: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "incomeType", subName: "withoutClassifying", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "totalBaseImport", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "totalTaxes", subName: "0%", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              { name: "retention", subName: "0%", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              // { name: "equivalenceSurcharge", subName: "assetName", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },
              { name: "totalExpensesCovered", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "subtotal", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "discountGlobal", subName: "0,00%", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
              { name: "amountAlreadyPaid", subName: "-00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "totalToPay", subName: "00,00EUR", category: "detailsFinancial", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },

              { name: "paymentMethods", code: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

              { name: "conditionsPaymethod", subName: "conditions", category: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
              { name: "paymethod", subName: "paymentMethods", category: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
              { name: "paymethod", subName: "paymentMethods", category: "paymentMethods", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
            ]


        },
      })
    );
  }
  const createTypeOfAssetVariables = async () => {
    await dispatch(
      createVariable({
        variableData: {
          category: "typeOfAsset",
          title: "typeOfAsset",
          type: "typeOfAsset",
          typesOfAssets: [{ "title": "insumo", "_id": "inputType" }, { "title": "substitute", "_id": "substituteType" }, { "title": "variant", "_id": "variantType" }],

        },
      })
    );
    await dispatch(getVariable({ type: "typeOfAsset" }));
  }

  const handleChangeColor = async (options, table) => {
    if (typeof options == "string") {
      setColorSelectedOptions([
        ...colorSelectedOptions?.filter((option) => option.id !== table._id),
        { id: table._id, color: options },
      ]);
      const resUpdate = await dispatch(
        updateTableType({
          tableId: table._id,
          newType: table.type,
          newHeaders: "",
          color: options,
        })
      );

      if (resUpdate?.payload?.success) {
        await getAllTables();
      }
    } else if (typeof options == "object") {
      const { color, type } = options


      setColorSelectedOptions([
        ...colorSelectedOptions?.filter((option) => option.id !== table._id),
        { id: table._id, color: color },
      ]);
      const resUpdate = await dispatch(
        updateTableType({
          tableId: table._id,
          newType: type || table.type,
          newHeaders: "",
          color: color || table.color,
        })
      );

      if (resUpdate?.payload?.success) {
        await getAllTables();
      }
    }
  };

  const handleUpdateTable = async (tableId, tags, selectedTags, colorAndType, name, accessPermitType, category) => {

    const resUpdate = await dispatch(
      updateTableType({
        tableId: tableId,
        tags: tags,
        selectedTags: selectedTags,
        color: colorAndType.color,
        type: colorAndType.type,
        name: name,
        accessPermitType: accessPermitType,
        category: category,
      })
    );

    if (resUpdate?.payload?.success) {
      await getAllTables();
    }
  }

  const contactFn = async () => {
    await dispatch(
      getAllContacts({
        search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"],
        statusFilter: selectedOption.Estado,
        sortDate: selectedOption.dateFilter,
        sortQuantity: selectedOption.Generado,
        dateOrder: selectedOption.dateOrder,
      })
    );
  };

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

  const typeIcons = {
    docs: <IconDocument />,
    assets: <IconAsset />,
    contacts: <IconContact />,
    blank: <IconTables />,
    folder: <IconFolder />,
  };

  const handleFinalState = (type) => {
    setShowSecurityModal(false);
    setInfoBillInTable((prev) => ({
      ...prev,
      historyStateArray: [
        {
          icon: type === "cancelDocument" ? 1 : type === "noApproveDocument" ? 1 : 0,
          title: type, id: uuidv4(), createdAt: new Date().toISOString()
        },
        ...(prev.historyStateArray || [])],
      finalState: type,
    }));

    const data = {
      ...infoBillInTable,
      historyStateArray: [
        {
          icon: type === "cancelDocument" ? 1 : type === "noApproveDocument" ? 1 : 0,
          title: type, id: uuidv4(), createdAt: new Date().toISOString()
        },
        ...(infoBillInTable?.historyStateArray || [])],
      finalState: type,
    }
    setInfoBillInTable(data);
    const fn = async () => {
      await dispatch(
        updateTableData({ tableId: data.tableId, data: data })
      );
    }
    fn()
    setDocSelected(data);

  }

  const stateOptions = [
    {
      title: t("invalid"),
      id: "invalid",
      color: "#C92D45"
    },
    {
      title: t("error"),
      id: "error",
      color: "#F93e3e"
    },
    {
      title: t("empty"),
      id: "empty",
      color: "#d1d5db"
    },
    {
      title: t("draft"),
      id: "draft",
      color: "#DE6313"
    },
    {
      title: t("processing2"),
      id: "processing",
      color: "#F6851B"
    },
    {
      title: t("registered"),
      id: "registered",
      color: "#24C9A0"
    },
    {
      title: t("sent"),
      id: "sent",
      color: "#0000FF"
    },
    {
      title: t("paid"),
      id: "paid",
      color: "#10A37F"
    },
  ];

  const handleSetDefaultState = () => {
      if (!infoBillInTable?.stateArray) {

    const data = {
      ...infoBillInTable,
      stateArray: stateOptions,
    }

    setInfoBillInTable(data);
    const fn = async () => {
      await dispatch(
        updateTableData({ tableId: data.tableId, data: data })
      );
    }
    fn()
    setDocSelected(data);
    }
  }

  const handleEditCutomDropdownOptionState = (value, index) => {
    let data = null;
    if (infoBillInTable?.stateArray?.length === 0 || !infoBillInTable?.stateArray) {
      const newStateArray = stateOptions.map((item, i) => i === index ? { ...item, title: value } : item)
      data = {
        ...infoBillInTable,
        stateArray: newStateArray,
      }
    } else {
      data = {
        ...infoBillInTable,
        stateArray: infoBillInTable.stateArray.map((item, i) => i === index ? { ...item, title: value } : item),
      }
    }

    setInfoBillInTable(data);
    const fn = async () => {
      await dispatch(
        updateTableData({ tableId: data.tableId, data: data })
      );
    }
    fn()
    setDocSelected(data);
    }
  


  const handleAddState = () => {

    const data = {
      ...infoBillInTable,
      stateArray: [...(infoBillInTable.stateArray || []), { title: "", id: Date.now(), canDelete: true, color: "#10A37F" }],
    }
    setInfoBillInTable(data);
    const fn = async () => {
      await dispatch(
        updateTableData({ tableId: data.tableId, data: data })
      );
    }
    fn()
    setDocSelected(data);
    }


  const handleDeleteState = (index) => {

    const data = {
      ...infoBillInTable,
      stateArray: infoBillInTable.stateArray.filter((_, i) => i !== index),
    }
    setInfoBillInTable(data);
    const fn = async () => {
      await dispatch(
        updateTableData({ tableId: data.tableId, data: data })
      );
    }
    fn()
    setDocSelected(data);
    
  }

  const tableHeaders = [
    { label: t('state'), key: 'state' },
    { label: t('date'), key: 'date' },
  ];
  const icons = [
    <ApproveDocument />,
    <CancelDocument />,
    <LittleIconStateStripePaid2 />,
    <LittleIconStateStripePending />,
    <LittleIconStateStripeDefaulted2 />,
    <LittleIconStateStripeDue />,
    <LittleIconStateStripeVoided2 />,
  ];

  const renderRowHistoryStatesNewBill = (row, index) => (
    <tr key={index}>
      <td> <div className={styles.quadrateStateTextContainer}>
        {row.icon !== undefined ? icons[row.icon] : <div className={styles.quadrateStateContainer} style={{ backgroundColor: row?.color ? `${row?.color}20` : "#4F566020" }}>
          <div className={styles.quadrateState} style={{ backgroundColor: row?.color ? row?.color : "#4F5660" }}></div> </div>}
        {t(row.title)} </div></td>
      <td>{row.createdAt ? formatAgoDate({ dateString: row.createdAt, t }) : ""}
      </td>
    </tr>
  );

 

  const optionsName = [
    t('Paid'),
    t('pending'),
    t('defaulted'),
    t('due'),
    t('voided'),
  ];


useEffect(() => {
  if (!selectedOptionState?.title) return;
  if (infoBillInTable?.state?.title === selectedOptionState.title) return;
  

    const data = {
      ...infoBillInTable,
      historyStateArray: [{ ...selectedOptionState, createdAt: new Date().toISOString() }, ...(infoBillInTable?.historyStateArray || []),],
      state: selectedOptionState,
    }
    setInfoBillInTable(data);

    const fn = async () => {
    await dispatch(
      updateTableData({ tableId: data.tableId, data: data })
    );
  }
  fn()
    setDocSelected(data);
  

}, [selectedOptionState]);


useEffect(() => {
  if (infoBillInTable?.finalState === "cancelDocument" || infoBillInTable?.finalState === "approveDocument") {
    setDisabledInfoBillInTable(true);
  } else {
    setDisabledInfoBillInTable(false);
  }
}, [infoBillInTable]);


useEffect(() => {
  const sameTags =
  Array.isArray(infoBillInTable?.tags) &&
  Array.isArray(tagsInTable) &&
  infoBillInTable.tags.length === tagsInTable.length &&
  infoBillInTable.tags.every((v, i) => v === tagsInTable[i]);

const sameSelected =
  Array.isArray(infoBillInTable?.selectedtags) &&
  Array.isArray(selectedTagsInTable) &&
  infoBillInTable.selectedtags.length === selectedTagsInTable.length &&
  infoBillInTable.selectedtags.every((v, i) => v === selectedTagsInTable[i]);

if (sameTags && sameSelected) return;
  const data = {
    ...infoBillInTable,
    selectedtags: selectedTagsInTable,
    tags: tagsInTable,
  }

  if(showAddTagsInTable) {

  setInfoBillInTable(data);

  const fn = async () => {
  await dispatch(
    updateTableData({ tableId: data.tableId, data: data })
  );
}
fn()
  setDocSelected(data);
}
  
}, [selectedTagsInTable, tagsInTable ]);


useEffect(() => {
  if(showAddTagsInTable == false) {
    const data = {
      ...infoBillInTable,
      selectedtags: selectedTagsInTable,
      tags: tagsInTable,
    }
    setInfoBillInTable(data);
    const fn = async () => {
      await dispatch(
        updateTableData({ tableId: data.tableId, data: data })
      );
    }
    fn()
    setDocSelected(data);
  }

  if (showAddTagsInTable) {
    if(tagsInTable?.length === 0){
    const fn = async () => {
      const response = await dispatch(getTableDataById({ tableId: showAddTagsInTable.tableId, rowId: showAddTagsInTable.rowId }))
      if(response?.payload?.data?.length > 0) {
        setTagsInTable(response?.payload?.data[0]?.tags)
        setSelectedTagsInTable(response?.payload?.data[0]?.selectedtags)
      }
     await dispatch(getTableDataFiltered({tableId: showAddTagsInTable.tableId}))
    }
    fn()
  }
  }
}, [showAddTagsInTable])

const handleDeleteBillInTable = async () => {
  setShowDeleteBillInTable(false)
  setShowPopupNewTransaction(false)
  setShowPopup(false)
  try {
    await dispatch(deleteRowTable({ tableId: infoBillInTable.tableId, rowId: infoBillInTable._id, onlyDelete: true }))
    await dispatch(getTableDataFiltered({
      tableId: infoBillInTable.tableId,
    }));
  } catch (error) {
    console.error("Error eliminando assets:", error);
  }
}


  return {
    options,
    headersTable,
    headersByType,
    typeIcons,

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
    contactSelected,
    colorSelectedOptions,
    setColorSelectedOptions,
    editedTableName,
    setEditedTableName,
    editingTableId,
    setEditingTableId,
    activeTable,
    setActiveTable,
    dynamicTableRef,
    activeSelectIndex,
    setActiveSelectIndex,
    showNewContact,
    setShowNewContact,
    newAsset,
    setShowNewAsset,
    showAddTags,
    setShowAddTags,
    selectedTags,
    setSelectedTags,
    tags,
    setTags,
    showNewBill,
    setShowNewBill,
    currentTableId,
    setCurrentTableId,
    currentTableType,
    setCurrentTableType,
    showPopupNewContact,
    setShowPopupNewContact,
    showPopup,
    setShowPopup,
    showPopupNewAsset,
    setShowPopupNewAsset,
    showPopupNewTransaction,
    setShowPopupNewTransaction,
    docSelected,
    setDocSelected,
    location,
    searchInputRef,
    isChecked,
    setIsChecked,
    isChecked2,
    setIsChecked2,
    createNewTable,
    stats,
    setStats,
    selectedAgent,
    setSelectedAgent,
    showCreateParameterFromPopup,
    setShowCreateParameterFromPopup,
    showSelectAgent,
    setShowSelectAgent,
    optionsDropdown,
    tableSelectedColor,
    setTableSelectedColor,
    selectRef,
    longPressTriggeredRef,
    timerRef,
    inputRefs,
    tables,
    tableDataMap,
    tablesSidebar,
    totalPaginationTables,
    currentTableNew,
    navigate,
    t,
    dispatch,
    tableView,
    typeOfAsset,
    allTransactionsInfo,
    setAllTransactionsInfo,
    allAssetsInfo,
    setAllAssetsInfo,
    selectedIds,
    setSelectedIds,
    contactFn,
    talkToAIAssetInfo,
    setTalkToAIAssetInfo,
    talkToAi,
    setState,
    handleTableAccessPermitTypeUpdate,
    handleUpdateTable,
    createAssetVariables,
    deleteParameterDB,
    showDeleteTableModalParameter,
    setShowDeleteTableModalParameter,
    currentParameter,
    setCurrentParameter,
    updateParameter,
    reloadVariable,
    setReloadVariable,
    createTypeOfAssetVariables,
    feedBackIsOpen,
    setFeedBackIsOpen,
    isLoadingTables,
    showBeforeApproveDocumentInTable,
    setShowBeforeApproveDocumentInTable,
    showHistoryStatesNewBill,
    setShowHistoryStatesNewBill,
    showSecurityModal,
    setShowSecurityModal,
    disabledInfoBillInTable,
    setDisabledInfoBillInTable,
    setSelectedOptionState,
    selectedOptionState,
    stateOptions,
    selectedColor,
    setSelectedColor,
    infoBillInTable,
    setInfoBillInTable,
    tableHeaders,
    renderRowHistoryStatesNewBill,
    icons,
    optionsName,
    handleFinalState,
    handleSetDefaultState,
    handleEditCutomDropdownOptionState,
    handleAddState,
    handleDeleteState,
    showAddTagsInTable,
    setShowAddTagsInTable,
    selectedTagsInTable,
    setSelectedTagsInTable,
    tagsInTable,
    setTagsInTable,
    showSendEmailModalInTable,
    setShowSendEmailModalInTable,
    isAnimating,
    setIsAnimating,
    showSelectAgentInTable,
    setShowSelectAgentInTable,
    selectedAgentInTable,
    setSelectedAgentInTable,
    talkToAIAssetInfoInTable,
    setTalkToAIAssetInfoInTable,
    handleDeleteBillInTable,
    showDeleteBillInTable,
    setShowDeleteBillInTable,
    tableDataMain,
  };
}
