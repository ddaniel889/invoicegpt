import React, { useState, useEffect, useRef } from "react";
import styles from "./Tables.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  createTable,
  createTableData,
  createVariable,
  deleteTable,
  getTableById,
  getTableData,
  getTables,
  getTablesWithCounts,
  getVariable,
  refreshTableInfo,
  updateTableName,
  updateTableType,
} from "../../../../actions/user";
import Button from "../../components/Button/Button";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import NewContact from "../../components/NewContact/NewContact";
import NewAsset from "../../components/NewAsset/NewAsset";
import NewBIll from "../../components/NewBIll/NewBIll";
import { ReactComponent as PencilEdit } from "../../assets/pencilEdit.svg";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";
import { ReactComponent as IconContact } from "../../components/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../../components/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../../components/HomeExplorer/assets/icon-tables.svg";
import { ReactComponent as IconAsset } from "../../components/HomeExplorer/assets/icon-asset.svg";
import { useNavigate, useParams } from "react-router-dom";
const Tables = () => {
  const dispatch = useDispatch();
  // const [tables, setTables] = useState([]);
  // const [tableDataMap, setTableDataMap] = useState({});
  const dynamicTableRef = useRef(null);
  const [contactSelected, setContactSelected] = useState([]);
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
  const selectRef = useRef(null);
  const { tables, tableDataMap } = useSelector((state) => state.user);
  const navigate = useNavigate()
  const { id } = useParams()

  console.log('id', id)

  const headersTable = [
    {
      label: "Nombre",
      key: "contactName",
    },
    {
      label: "Correo",
      key: "companyEmail",
    },
    {
      label: "Teléfono",
      key: "companyPhoneNumber",
    },
    {
      label: "Dirección Física",
      key: "companyAddress",
    },
    {
      label: "Número Fiscal",
      key: "taxNumber",
    },
    {
      label: "Métodos de Pago",
      key: "cardNumber",
    },
    {
      label: "Moneda Preferida",
      key: "preferredCurrency",
    },
    {
      label: "Desde",
      key: "createdAt",
    },
    {
      label: "transacciones",
      key: "transactions",
    },
  ];

  const headersByType = {
    contacts: [
      {
        label: "Nombre",
        key: "contactName",
      },
      {
        label: "Correo",
        key: "companyEmail",
      },
      {
        label: "Teléfono",
        key: "companyPhoneNumber",
      },
      {
        label: "Dirección Física",
        key: "companyAddress",
      },
      {
        label: "Número Fiscal",
        key: "taxNumber",
      },
      {
        label: "Métodos de Pago",
        key: "cardNumber",
      },
      {
        label: "Moneda Preferida",
        key: "preferredCurrency",
      },
      {
        label: "Desde",
        key: "createdAt",
      },
      {
        label: "transacciones",
        key: "transactions",
      },
    ],
    assets: [
      {
        label: "Código",
        key: "code",
      },
      {
        label: "Nombre o Descripción",
        key: "name",
      },
      {
        label: "Proveedor",
        key: "supplier_name",
      },
      {
        label: "Categoría",
        key: "category",
      },
      {
        label: ["Cantidad", "(Último mes)"],
        key: "quantity",
      },
      {
        label: "Generado",
        key: "generated",
      },
      {
        label: "Precio máximo",
        key: "maxPrice",
      },
      {
        label: "Precio mínimo",
        key: "minPrice",
      },
      {
        label: "Precio medio",
        key: "averagePrice",
      },
      {
        label: "Desde",
        key: "createdAt",
      },
    ],
    docs: [
      {
        label: "ID Transacción",
        key: "documentTitle",
      },
      {
        label: "Descripción y Categoria",
        key: "description",
      },
      {
        label: "Notas",
        key: "tag",
      },
      {
        label: "Total",
        key: "total",
      },
      {
        label: "Fecha",
        key: "date",
      },
      {
        label: "Vencimiento",
        key: "expirationDate",
      },
      {
        label: "Método de Pago",
        key: "payMethod",
      },
      {
        label: "Estado",
        key: "state",
      },
      {
        label: "Artículos",
        key: "items",
      },
    ],
  };

  const fetchTableData = async (tableId) => {
    console.log('recogiendo data de: ', tableId)
    const res = await dispatch(getTableData(tableId));
    // if (res.payload?.data) {
    //   setTableDataMap((prev) => ({
    //     ...prev,
    //     [tableId]: res.payload.data,
    //   }));
    // }
  };

  const getAllTables = async () => {
    let res;
    let tables = [];

    if (id) {
      res = await dispatch(getTableById({ tableId: id }));
      if (res.payload?.table) {
        tables = [res.payload.table]; // Convertimos en array para iterar igual
      }
    } else {
      res = await dispatch(getTables());
      if (res.payload?.tables) {
        tables = res.payload.tables;
      }
    }

    if (tables.length > 0) {
      for (let table of tables) {
        await fetchTableData(table._id);
      }
    }
  };

  const [stats, setStats] = useState([
    { title: "Activos", total: 0 },
    { title: "Contactos", total: 0 },
    { title: "Documentos", total: 0 },
    { title: "Transacciones", total: 0 },
    { title: "newtable", total: 0 },
    {
      title: "Nueva tabla",
      action: async () => {
        const response = await dispatch(
          createTable({ headers: headersTable, name: "", type: "contacts" })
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

  //   useEffect(() => {
  //     const fetchStats = async () => {
  //       const response = await fetch(`${apiUrl}/stats`);
  //     }
  //   }, []);
  useEffect(() => {
    getAllTables();
  }, [id]);

  const createData = async (tableId, headers, data, type) => {
    const res = await dispatch(
      createTableData({ tableId, headers, data, type })
    );
    await fetchTableData(tableId);
    const response = await dispatch(refreshTableInfo({ tableId: tableId }))
    console.log('ress', response)
  };

  const renderRow = (row, index, onSelect, orderedColumns) => {
    return (
      <tr key={index}>
        <td>
          <input type="checkbox" />
        </td>
        {orderedColumns.map((column, i) => (
          <td key={i}>{row[column.key] || ""}</td>
        ))}
      </tr>
    );
  };

  const fnTableView = async () => {
    await dispatch(getVariable({ type: "tableView" }));
  };

  const setOrderedTable = async (orderedColumns, key) => {
    if (key) {
      await dispatch(
        createVariable({
          variableData: {
            title: "tableView",
            type: "tableView",
            contacts: orderedColumns,
            parametersContacts: tableView.parametersContacts.map((item, i) =>
              item.name === key
                ? (() => {
                  const { hidden, ...rest } = item;
                  return { ...rest, delete: false };
                })()
                : item
            ),
          },
        })
      );
      fnTableView();
    } else {
      await dispatch(
        createVariable({
          variableData: {
            title: "tableView",
            type: "tableView",
            contacts: orderedColumns,
          },
        })
      );
      fnTableView();
    }
  };
  const setWidthColumn = async (columnWidths) => {
    await dispatch(
      createVariable({
        variableData: {
          title: "tableView",
          type: "tableView",
          contactsWidth: columnWidths,
        },
      })
    );
    fnTableView();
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
    return diffMs >= 0 && diffMs < 5 * 60 * 1000;
  };

  const handleSaveName = async (table) => {
    await dispatch(
      updateTableName({ tableId: table._id, newName: editedTableName })
    );
    getAllTables();
    setEditingTableId(null);
    const response = await dispatch(refreshTableInfo({ tableId: table._id }))
  };
  const typeIcons = {
    contacts: <IconContact />,
    docs: <IconDocument />,
    assets: <IconAsset />,
    blank: <IconTables />,
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target)
      ) {
        setActiveSelectIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const inputRefs = useRef({});
  return (
    <div className={styles.tablesContainer}>

      {!id && (
        <div className={styles.headerInfoAccount}>
          {stats.map((stat, index) => {
            const isNewTable = stat.title === "Nueva tabla";

            return (
              <div
                key={index}
                className={`${styles.infoAccount} ${isNewTable ? styles.newTable : ""}`}
                onClick={isNewTable ? stat.action : undefined}
              >
                <h3>{stat.title}</h3>
                <p>{stat.total}</p>
              </div>
            );
          })}
        </div>
      )}
      
      {/* tablas */}

      <div className={styles.tablesContent}>
        {tables.map((table, index) => {
          return (
            <div key={index} className={styles.tableWrapper}>
              <div className={styles.tableHeader}>
                <div className={styles.tableNameEditContainer}>
                  <div className={styles.iconsTypeTable}>{typeIcons[table.type] || null}</div>
                  <input
                    ref={(el) => (inputRefs.current[table._id] = el)}
                    className={styles.editInput}
                    value={
                      editingTableId === table._id
                        ? editedTableName
                        : table.name || ""
                    }
                    disabled={editingTableId !== table._id}
                    onChange={(e) => setEditedTableName(e.target.value)}
                    onBlur={handleSaveName}
                    placeholder={table.type}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSaveName(table);
                      }
                    }}
                  />

                  <PencilEdit
                    onClick={() => {
                      if (editingTableId === table._id) {
                        setEditingTableId(null);
                        // dispatch(updateTableName(table._id, editedTableName));
                      } else {
                        setEditingTableId(table._id);
                        setEditedTableName(table.name || "");
                      }
                      setTimeout(() => {
                        inputRefs.current[table._id]?.focus();
                      }, 0);
                    }}
                    className={styles.editButton}
                  />
                </div>

                <div className={styles.editContainer}>
                  <select
                    value={table.type}
                    onChange={async (e) => {
                      const newType = e.target.value;

                      // Si no seleccionó nada, no hagas nada
                      if (!newType) return;

                      // Si hay headers definidos para ese tipo, los pasamos
                      const newHeaders =
                        headersByType[newType] || headersTable;

                      const resUpdate = await dispatch(
                        updateTableType({
                          tableId: table._id,
                          newType,
                          ...(newHeaders ? { newHeaders } : {}),
                        })
                      );

                      if (resUpdate?.payload?.success) {
                        console.log("ya se actualizo");
                        await getAllTables(); // refrescar datos
                      }
                    }}
                  >
                    <option value="">Selecciona una categoría</option>
                    <option value="contacts">Contactos</option>
                    <option value="assets">Activos</option>
                    <option value="docs">Documentos</option>
                    <option value="blank">Tabla</option>
                  </select>
                  <Button
                    action={async () => {
                      if (table.type === "contacts") {
                        setActiveTable(table); // Guarda la tabla actual
                        setShowNewContact(true);
                      } else if (table.type === "assets") {
                        setShowNewAsset(true);
                        setActiveTable(table); // Guarda la tabla actual
                      } else if (table.type === "docs") {
                        setShowNewBill(true);
                        setActiveTable(table); // Guarda la tabla actual
                      } else {
                        createData(table._id, table.headers);
                      }

                    }}
                  >
                    Nuevo Elemento
                  </Button>
                  <Button
                    type="white"
                    action={() => {
                      setActiveSelectIndex(
                        index === activeSelectIndex ? null : index
                      );
                    }}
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
                      <div onClick={async () => {
                        const res = await dispatch(deleteTable({ tableId: table._id }))
                        console.log('eliminando', res)
                        setActiveSelectIndex(null)
                        if (id) {
                          navigate('/admin/tables')
                        }
                      }}>eliminar</div>
                    </div>
                  )}
                </div>
              </div>

              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    {table.headers.map((col, idx) => (
                      <th key={idx}>
                        {Array.isArray(col.label)
                          ? col.label.join(" ")
                          : col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(tableDataMap[table._id] || [])
                    .filter((row) => row.type === table.type) // <-- filtro agregado
                    .map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        <td>
                          <input type="checkbox" />
                        </td>
                        {table.headers.map((col, colIndex) => (
                          <td key={colIndex}>
                            {row[col.key] || (
                              <span className={styles.placeholderTable}>
                                {row[col.key]}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          );
        })}

      </div>
      {showNewContact && (
        <>
          <NewContact
            setShowNewContact={setShowNewContact}
            newContactProp={true}
            //   selectedContact={selectedContact}
            //   setShowNewBill={setShowNewBill}
            isGlobalTables={true}
            createData={createData}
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
          tableId={activeTable._id}
          headers={activeTable.headers}
          fn={() => { }}
        />
      )}

      {showNewBill && (
        <NewBIll
          setShowNewBill={setShowNewBill}
          getDocuments={() => { }}
          isGlobalTables={true}
          createData={createData}
          tableId={activeTable._id}
          headers={activeTable.headers}
        />
      )}
    </div>
  );
};

export default Tables;
