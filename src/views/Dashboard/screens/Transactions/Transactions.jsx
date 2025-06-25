import React, { useEffect, useRef, useState } from "react";
import styles from "./Transactions.module.css";
import optionDots from "../../assets/optionDots.svg";
import plusIcon from "../../assets/Plus Icon.svg";
import pdf from "../../assets/fileIcon.svg";
import KIcon from "../../assets/KIcon.svg";
import emptyimage from "../../assets/ImageEmpty.svg";
import { useDispatch, useSelector } from "react-redux";
import { deleteDocs, getAllDocsByContact } from "../../../../actions/docs";
import { ReactComponent as DownloadIcon } from "../../assets/downloadIconGray.svg";
import { useNavigate, useParams } from "react-router-dom";
import { clearContact } from "../../../../slices/contactsSlices";
// import PanelTemplate from "../../components/PanelTemplate/PanelTemplate";
import NewBIll from "../../components/NewBIll/NewBIll";
import SkeletonScreen from "../../components/SkeletonScreen/SkeletonScreen";
import { ReactComponent as Arrow } from "../../assets/ArrowLeftWhite.svg";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import ClientsHeader from "../../components/ClientsHeader/ClientsHeader";
import NewContact from "../../components/NewContact/NewContact";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import FiltersDropdownContainer from "../../components/FiltersDropdownContainer/FiltersDropdownContainer";
import OptionsPopup from "../../components/OptionsPopup/OptionsPopup";
import ImportContactsAndProducts from "../../components/ImportContactsAndProducts/ImportContactsAndProducts";
import PaginationTables from "../../components/PaginationTables/PaginationTables";
import { useTranslation } from "react-i18next";
import { setPaginationSlice } from "../../../../slices/paginationSlices";
import { selectDocument, setDocsTableLength, setFirstTimeDocs } from "../../../../slices/userSlices";
import { createVariable, getVariable, updateAccount } from "../../../../actions/user";
import {formatAgoDate} from "../../../../utils/agoDateUtil";

const Docs = () => {
  const [t] = useTranslation("Transctions");
  const [transactionSelected, setTransactionSelected] = useState([]);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showEditContact, setShowEditContact] = useState(false);
  const [selectedTransactionIds, setSelectedTransactionIds] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedFileS3, setSelectedFileS3] = useState(null);

  const { id } = useParams();
  const { user, tableView, docsTableLength, firstTimeDocs } = useSelector((state) => state.user);
  const { contact } = useSelector((state) => state.contacts);

  const dispatch = useDispatch();
  const { docsByContact, loading } = useSelector((state) => state.docs);
  const navigate = useNavigate();

  const selectContact = (rowIndex) => {
    setTransactionSelected((prevItem) => {
      if (prevItem.includes(rowIndex)) {
        return prevItem.filter((i) => i !== rowIndex);
      } else {
        return [...prevItem, rowIndex];
      }
    });
  };

  const [allTransactionsInfo, setAllTransactionsInfo] = useState([]);
  const selectAllContacts = () => {

    if (transactionSelected.length === mockDocs.length) {
      // Si todos los contactes están seleccionados, limpiar la selección
      setTransactionSelected([]);
      setSelectedIds(false);
      setAllTransactionsInfo([]);
    } else {
      setSelectedIds(true);
      const allContactIndexes = mockDocs.map((transaction) => transaction._id); // Crear un arreglo con los índices
      setAllTransactionsInfo(mockDocs);

      setTransactionSelected(allContactIndexes);
    }
  };

  const getStateClass = (state) => {
    switch (state.toLowerCase()) {
      case t("paid"):
        return styles.pagada;
      case t("pending"):
        return styles.pendiente;
      case t("unfulfilled"):
        return styles.incumplida;
      case t("defeated"):
        return styles.vencida;
      case t("annulled"):
        return styles.anulada;
      default:
        return "";
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && showNewContact) {
        setIsAnimating(true);
        setTimeout(() => {
          setShowNewContact(false);
          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNewContact]);

  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

  const handleActions = (rowIndex, row) => {
    // dispatch(setContact(contact));
    setSelectedRowIndex(selectedRowIndex === row._id ? null : row._id);
  };

  const handleDeleteDocs = async (e) => {
    e.preventDefault();
    await dispatch(
      deleteDocs({ docsIds: selectedRowIndex || transactionSelected })
    )
      .then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          setSelectedTransactionIds([]);
        } else {
          console.error("Error deleting transaction:", result.error);
        }
        getDocuments();
      })
      .catch((error) => {
        console.error("Unexpected error:", error);
      });
  };

  const toggleTransactionSelection = (transactionId) => {
    setSelectedTransactionIds((prev) =>
      prev.includes(transactionId)
        ? prev.filter((id) => id !== transactionId)
        : [...prev, transactionId]
    );
  };

  const [mockDocs, setMockDocs] = useState([]);
  const { pageSlice, limitSlice } = useSelector((state) => state.pagination);
  const [limit, setLimit] = useState((limitSlice && limitSlice) || 20);
  const [page, setPage] = useState((pageSlice && pageSlice) || 0);
  const [searchTerm, setSearchTerm] = useState("");
  const [totalTransactions, setTotalTransactions] = useState(null);




  const [selectedOption, setSelectedOption] = useState({
    Categoria: "Gastos Operativos", // Valor predeterminado para la categoría, por ejemplo "Gasto"
    "Moneda Preferida": "USD", // Valor predeterminado para la moneda preferida, por ejemplo "USD"
    Estado: "Todos", // Valor predeterminado para el estado, puedes usar "Todos" o el estado que desees
    Fecha: "Todos", // Valor predeterminado para la fecha, puedes usar cualquier fecha
    "Fecha de Vencimiento": "Todos", // Valor predeterminado para la fecha de vencimiento
    Activos: "Todos", // Valor predeterminado para los activos, puedes usar "Todos" o el estado que prefieras
  });

  const fnTableView = async () => { await dispatch(getVariable({ type: 'tableView' })) }
  // if(tableView?.length == 0 || !tableView ) fnTableView()

  const setOrderedTable = async (orderedColumns) => {
    //  dispatch(updateAccount({data:{...user,tableView: {...user?.tableView, docs:orderedColumns}}}))
    if (tableView) {
      await dispatch(createVariable({ variableData: { title: "tableView", type: "tableView", docs: orderedColumns } }))
      fnTableView()
    }
  }

  const setWidthColumn = async (columnWidths) => {
    await dispatch(createVariable({ variableData: { title: "tableView", type: "tableView", docsWidth: columnWidths } }))
    fnTableView()
  }



  useEffect(() => {
    if (tableView?.docs?.length > 0 && tableView?.docs?.length != docsTableLength) {
      if (docsTableLength !== 0) {
        if (tableView?.docs?.length > docsTableLength) dispatch(setFirstTimeDocs(true))
      } else dispatch(setFirstTimeDocs(false))
      dispatch(setDocsTableLength(tableView?.docs?.length))
    }
  }, [tableView])


  useEffect(() => {
    if (!tableView || tableView.length === 0) fnTableView();
  }, []);


  const getDocuments = async () => {
    const response = await dispatch(
      getAllDocsByContact({
        contactId: id,
        search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
        statusFilter: selectedOption.Estado,
        sortQuantity: selectedOption.Generado,
        sortDate: selectedOption.dateFilter,
        dateOrder:selectedOption.dateOrder
      })
    );

    if (response.payload) {
      setMockDocs(response.payload.docs);
      setTotalTransactions(response.payload.total);
    }
  };
  useEffect(() => {
    getDocuments();
  }, [loading, searchTerm, page, limit, selectedOption]);

  useEffect(() => {
    setPage(0)
  }, [limit, searchTerm, selectedOption])

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

    const [showPopupNewTransaction, setShowPopupNewTransaction] = useState(false)
    const longPressTriggeredRef = useRef(false);
    const timerRef = useRef(null);
    const [docSelected, setDocSelected] = useState(false)

  const handleClick = (row) => {
    console.log('esto es row', row)
  if (!(longPressTriggeredRef.current)) {
    setShowPopupNewTransaction(true)
      // setShowNewContact(true);
      dispatch(setPaginationSlice({ limitSlice: limit, pageSlice: page }));
      setDocSelected(row)
    }
  };
  const popupButtonRef = useRef([]);

  const inputRef = useRef(null);

  const handleDivClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleDoubleClick = (row) => {
  // dispatch(setContact(row));
   setShowPopupNewTransaction(false)
    setShowNewContact(true);
    // setNewContact(false);
    dispatch(setPaginationSlice({ limitSlice: limit, pageSlice: page }));
    navigate(`/admin/docs/${id}/${row._id}`);
  }

  const handleMouseDown = (row) => {
    longPressTriggeredRef.current = false;
    timerRef.current = setTimeout(() => {
      longPressTriggeredRef.current = true;
      inputRef.current?.click()
      toggleTransactionSelection(row._id)
      selectContact(row._id);
              setAllTransactionsInfo((prevState) => {
                const exists = prevState.some(
                  (asset) => asset._id === row._id
                );

                if (exists) {
                  // Si existe, eliminarlo
                  return prevState.filter((asset) => asset._id !== row._id);
                } else {
                  // Si no existe, agregarlo
                  return [...prevState, row];
                }
              });
              handleDivClick()


    }, 600);
  };

  const handleMouseUp = () => {
    clearTimeout(timerRef.current);
  };





  const renderRow = (row, index, onSelect, orderedColumns) => (
    <tr
      key={index}
      className={styles.optionsTr}
      onClick={() => handleClick(row)}
      onDoubleClick={() => handleDoubleClick(row)}
      onMouseDown={() => handleMouseDown(row)}
      onMouseUp={handleMouseUp}
    >
      <td>
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover}>
            <input
              ref={inputRef}
              type="checkbox"
              name="transactionSelected"
              onChange={() => { }}
              onClick={(e) => {
                e.stopPropagation();

              }}
              checked={transactionSelected.includes(row._id)}
            />
            <div className={styles.inputContainer} onClick={(e) => {
              e.stopPropagation();
              toggleTransactionSelection(row._id)
              selectContact(row._id);
              setAllTransactionsInfo((prevState) => {
                const exists = prevState.some(
                  (asset) => asset._id === row._id
                );

                if (exists) {
                  // Si existe, eliminarlo
                  return prevState.filter((asset) => asset._id !== row._id);
                } else {
                  // Si no existe, agregarlo
                  return [...prevState, row];
                }
              });
              handleDivClick()
            }}></div>
          </div>

          <div className={styles.edit}>
            <div
              ref={(el) => (popupButtonRef.current[index] = el)}
              onClick={() => {
                toggleTransactionSelection(row.id);
                handleActions(index, row);
              }}
              className={styles.dotsOptions}
            >
              <img src={optionDots} />
            </div>
            {selectedRowIndex === row._id && (
              <div className={styles.optionsPopupContainer}>
                <OptionsPopup
                  style={{
                    position: "fixed",
                    top:
                      popupButtonRef.current[index].getBoundingClientRect().top +
                      popupButtonRef.current[index].offsetHeight,
                    left: popupButtonRef.current[index].getBoundingClientRect().left,
                  }}
                  close={() => setSelectedRowIndex(null)}
                  options={[
                    {
                      label: t("edit"),
                      onClick: () => {
                        setShowNewContact(true);
                        setSelectedRowIndex(null);
                      },
                    },
                    {
                      label: t("delete"),
                      onClick: (e) => {
                        handleDeleteDocs(e);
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

      {orderedColumns.map(({ key }, index) => {
        const value = key === "id"
          ? <div className={styles.idContainer}><img src={pdf} className={styles.pdfIcon} />
            <p> {row._id}</p></div>
          : key === "createdAt"
            ? row.createdAt ? formatAgoDate({dateString: row.createdAt,t}) : ""
            : key === "description"
              ? <p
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
              : key === "tag"
                ? <div className={styles.tags}>
                  <span className={`${styles.tag} ${styles[row?.tag]}`}></span>
                </div>
                : key === "total"
                  ? <>{row?.total} {""} {user?.currency || "EUR"}</>
                  : key === "payMethod"
                    ? <>{row?.payMethod ? row?.payMethod : t("unspecified")}</>
                    : key === "state"
                      ? <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <span className={getStateClass(row.state?.[0] || "default")}>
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
                                className={getStateClass(row.state[0])}
                              >
                                {item}
                              </p>
                            ))
                          ) : (
                            <p>{row.state}</p>
                          )}
                        </div>
                      </div>
                      : key === "items"
                        ? <div className={styles.actions}>        <div className={styles.transacciones}>
                          <a
                            onClick={(e) => {
                              e.stopPropagation()
                              navigate(`/admin/panel/${row._id}`);
                            }}
                            href="#"
                          >
                            {t("seeArticles")}
                          </a>
                          <span>(2.345)</span>
                        </div> </div>
                        : key.split(".").reduce((acc, part) => acc?.[part], row) || "";

        return <td key={key} style={{ background: firstTimeDocs && index === 0 ? "var(--e4fff9-background)" : "transparent" }}>{value}</td>;
      })}


      {/* <td className={styles.idContainer}>
        <img src={pdf} className={styles.pdfIcon} />
        <p> {row._id}</p>
      </td>
      <td>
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
      </td>
      <td>
        <div className={styles.tags}>
          <span className={`${styles.tag} ${styles[row?.tag]}`}></span>
        </div>
      </td>
      <td>
        {row?.total} {""} {user?.currency || "EUR"}
      </td>
      <td>{row?.date}</td>
      <td>{row?.expirationDate}</td>
      <td>{row?.payMethod ? row?.payMethod : t("unspecified")}</td>
      <td>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <span className={getStateClass(row.state?.[0] || "default")}>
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
                  className={getStateClass(row.state[0])}
                >
                  {item}
                </p>
              ))
            ) : (
              <p>{row.state}</p>
            )}
          </div>
        </div>
      </td>
      <td className={styles.actions}>
        <div className={styles.transacciones}>
          <a
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/admin/panel/${row._id}`);
            }}
            href="#"
          >
            {t("seeArticles")}
          </a>
          <span>(2.345)</span>
        </div>
      </td> */}
    </tr>
  );
  const tableHeaders = [
    { label: t("idTransactions"), key: "id" },
    { label: t("descriptionAndCategory"), key: "description" },
    { label: t("notes"), key: "tag" },
    { label: t("total"), key: "total" },
    // { label: t("date"), key: "date" },
    { label: t("from"), key: "createdAt" },
    { label: t("maturity"), key: "expirationDate" },
    { label: t("payMethod"), key: "payMethod" },
    { label: t("state"), key: "state" },
    { label: t("articles"), key: "items" },
  ];


  const [showImportContacts, setShowImportContacts] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");
  // const [selectedOption, setSelectedOption] = useState({});


  const [swiped, setSwiped] = useState(false);

  const options = [
    {
      name: "Categoría",
      label: t("category"),
      subOptions: [
        { display: "A-Z", value: "A-Z" },
        { display: "Z-A", value: "Z-A" },
      ],
    },
    {
      name: "Moneda Preferida",
      label: t("preferredCurrency"),
      subOptions: "currencies",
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
      name: "Generado",
      label: t("generated"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "Fecha",
      label: t("date"),
      subOptions: [
        { value: "Hoy", display: t("today") },
        { value: "Ayer", display: t("yesterday") },
        { value: "Antes de ayer", display: t("dayBeforeYesterday") },
        { value: "Última semana", display: t("lastWeek") },
        { value: "Último mes", display: t("lastMonth") },
        { value: "Últimos 6 meses", display: t("last6Months") },
        { value: "Último año", display: t('lastYear') },
        { value: "Custom", display: t("Custom") },
      ],
    },
    {
      name: "Vencimiento",
      label: t("expirationDate"),
      subOptions: [
        { value: "Hoy", display: t("today") },
        { value: "Ayer", display: t("yesterday") },
        { value: "Antes de ayer", display: t("dayBeforeYesterday") },
        { value: "Última semana", display: t("lastWeek") },
        { value: "Último mes", display: t("lastMonth") },
        { value: "Últimos 6 meses", display: t("last6Months") },
        { value: "Último año", display: t('lastYear') },
        { value: "Custom", display: t("Custom") },
      ],
    },
    {
      name: "# Activos",
      label: t("assets"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "dateFilter",
      label: t("dateFilter"),
      subOptions: [
        { display: t('1month'), value: "1month" },
        { display: t('3month'), value: "3month" },
        { display: t('6month'), value: "6month" },
        { display: t('1year'), value: "1year" },

      ],
    },
    {
      name: "dateOrder",
      label: t("dateOrder"),
      subOptions: [
        { display: t('ascendant'), value: "ascendant" },
        { display: t('falling'), value: "falling" },
      ],
    },
  ];
  const handleCloseNewContact = () => {
    setIsAnimating(true);
    setTimeout(() => {
      dispatch(clearContact());
      setShowNewContact(false);
      setShowImportContacts(false);
      setIsAnimating(false);
    }, 300);
  };

  const [fileNameS3, setFileNameS3] = useState(null);

  // <PanelTemplate
  //   setSwiped={setSwiped}
  //   swiped={swiped}
  //   setSelectedFileS3={setSelectedFileS3}
  //   setFileNameS3={setFileNameS3}
  // >
  //    </PanelTemplate>

  return (
    <>
    <div className={`${styles.mainContainer} ${showPopupNewTransaction ? styles.sectionTableMore : ""}`}>

      <div className={styles.container}>
        <ClientsHeader
          ref={searchInputRef}
          additionalInfoStyles={{
            maxWidth: "100%",
          }}
          additionalInfo={
            <>
              <div className={styles.infoContact}>
                <div className={styles.leftSideTransactions}>
                  <div className={styles.arrowContainer}>
                    <div
                      className={styles.iconContainer}
                      onClick={() => navigate("/admin/contacts")}
                    >
                      <Arrow />
                    </div>
                  </div>
                  <img src={emptyimage} alt="" />
                  <div className={styles.contactInfo}>
                    <div>
                      <h3>{contact?.contactData?.contactName || "Aythen"}</h3>
                      <span>{contact?.email || "info@aythen.com"}</span>
                      <span>
                        {contact?.contactData?.codeCountry || "+34"}{" "}
                        {contact?.contactData?.numberPhone || "600 798 012"}
                      </span>
                    </div>
                    <div className={styles.info}>
                      <p>{t("taxNumber")}</p>
                      <span>
                        {contact?.contactData?.taxNumber || "Desconocido"}
                      </span>
                    </div>
                    <div className={styles.info}>
                      <p>{t("#Transactions")}</p>
                      <span>{totalTransactions ? ` (${totalTransactions})` : ''}</span>
                      <p>{t("total")}</p>
                      <span>
                        0,0 EUR {t("inThe")} 30 {t("days")}
                      </span>
                    </div>
                  </div>
                </div>
                {totalTransactions > 20 && (

                  <PaginationTables
                    totalData={totalTransactions}
                    limit={limit}
                    page={page}
                    setPage={setPage}
                    setLimit={setLimit}
                  />
                )}
              </div>
            </>
          }
          buttons={[
            {
              label: <>{t("editContact")}</>,
              type: "button",
              onClick: () => setShowEditContact(true),
            },
            {
              label: (
                <>
                  <img src={plusIcon} alt="" />
                  {t("newTransaction")}
                </>
              ),
              onClick: () => {
                dispatch(selectDocument({ item: null }));
                setShowNewContact(true)
              },
            },

            ...(transactionSelected.length >= 1
              ? [
                {
                  label: <>{t("delete")}</>,
                  headerStyle: { padding: "6px 10px" },
                  type: "white",
                  onClick: (e) => {
                    handleDeleteDocs(e);
                  },
                },
                {
                  label: <DownloadIcon />,
                  headerStyle: { padding: "6px 10px" },
                  type: "white",
                  onClick: () => {
                    setShowImportContacts(true);
                  },
                },
              ]
              : []),
          ]}
          searchChildren={
            <>
              <div
                style={{ marginLeft: "5px" }}
                className={styles.searchIconsWrappers}
              >
                <img src={KIcon} alt="kIcon" />
              </div>
              <FiltersDropdownContainer
                setSelectedFilters={setSelectedOption}
                selectedFilters={selectedOption}
                options={options}
              />
            </>
          }
          searchProps={{
            ref: searchInputRef,
            searchTerm: searchTerm,
            setSearchTerm: setSearchTerm,
          }}
        />

        {mockDocs.length == 0 ? (
          <SkeletonScreen
            labelText={t("noDocumentsFound")}
            helperText={t("allTransactionsListedHere")}
            showInput={true}
            enableLabelClick={false}
          />
        ) : (
          <DynamicTable
            columns={tableHeaders}
            data={mockDocs}
            renderRow={renderRow}
            selectedIds={transactionSelected}
            onSelectAll={selectAllContacts}
            onSelect={toggleSelection}
            path="doc.totalData."
            setOrderedTable={setOrderedTable}
            fatherOrder={'docs'}
            orderedColumnsInitial={tableView?.docs}
            setWidthColumn={setWidthColumn}
            fatherWidth={'docsWidth'}

          />
        )}
      </div>
      
  

          <div className={`${styles.popupContainer} ${showPopupNewTransaction ? styles.popupContainerVisible : ""}`} style={{ height: "91vh" }}>
            <NewBIll 
            typeContainer='popup'
              customStyleOverlay={{ width: "100%", height: "100%" }}
              customStyleNewContactContainer={{ position: "relative", height: "100%" }}
              customStylePopupNewContaier={{ flexDirection: "column", alignItems: "center" }}
              customStyleContactinfo={{ flexDirection: "column", alignItems: "center" }}
              // customStyleColumnRightContactInfo={{ alignItems: "center" }}
              customStyleModalTemplate={{ height: "100%" }}
              customStyleModalTemplateHeader={{ padding: "15px 38px 15px 25px" }}
              customStyleLeftSide={{width: "100%",height: "auto",display: "flex",
              justifyContent: "center",maxWidth: "86%" }}
              customStyleContentContainer={{ padding: "0px", height: "90%" }}
              customStyleColumnRightContactInfo={{padding:"0px"}}
              customStyleButtonContainer={{ width: "100%" }}
              customStyleButtonHeader={{ width: "100%", margin: "10px" }}
              customStyleColumnDirection={{ flexDirection: "column" }}
              customStyleNavigationPopupsContainer={{overflow: "visible", height:"100%"}}
      
            fatherDoc={docSelected}
            setShowNewBill={setShowPopupNewTransaction} 
            getDocuments={getDocuments} />
        </div>
      





        {showImportContacts && (
          <ImportContactsAndProducts
            text={t("transactions")}
            state={handleCloseNewContact}
            isAnimating={isAnimating}
            quantity={
              allTransactionsInfo.length >= 1
                ? allTransactionsInfo.length
                : mockDocs.length
            }
            data={
              allTransactionsInfo.length >= 1 ? allTransactionsInfo : mockDocs
            }
            selectedOption={selectedOption}
          />
        )}
        {showEditContact && (
          <NewContact
            setShowNewContact={setShowEditContact}
            typeTextHeader={t("edit")}
          />
        )}
        {showNewContact && <NewBIll setShowNewBill={setShowNewContact} getDocuments={getDocuments} />}
      </div>

     
    </>

  );
};

export default Docs;
