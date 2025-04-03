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
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate";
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

const Docs = () => {
  const [contactSelected, setContactSelected] = useState([]);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showEditContact, setShowEditContact] = useState(false);
  const [selectedTransactionIds, setSelectedTransactionIds] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  const { id } = useParams();
  const { user } = useSelector((state) => state.user);
  const { contact } = useSelector((state) => state.contacts);

  const dispatch = useDispatch();
  const { docsByContact, loading } = useSelector((state) => state.docs);
  const navigate = useNavigate();
  console.log("docsByContactdocsByContactdocsByContact", docsByContact);

  const selectContact = (rowIndex) => {
    setContactSelected((prevItem) => {
      if (prevItem.includes(rowIndex)) {
        return prevItem.filter((i) => i !== rowIndex);
      } else {
        return [...prevItem, rowIndex];
      }
    });
  };
  const [mockTransactions, setMockTransactions] = useState([]);

  const selectAllContacts = () => {
    console.log(contactSelected.length);
    console.log(docsByContact);
    if (contactSelected.length === mockDocs.length) {
      // Si todos los contactes están seleccionados, limpiar la selección
      setContactSelected([]);
      setSelectedIds(false);
    } else {
      setSelectedIds(true);
      const allContactIndexes = mockDocs.map((_, index) => index); // Crear un arreglo con los índices
      setContactSelected(allContactIndexes);
    }
  };

  const getStateClass = (state) => {
    switch (state.toLowerCase()) {
      case "pagada":
        return styles.pagada;
      case "pendiente":
        return styles.pendiente;
      case "incumplida":
        return styles.incumplida;
      case "vencida":
        return styles.vencida;
      case "anulada":
        return styles.anulada;
      default:
        return "";
    }
  };

  // const tableData = [
  //   {
  //     id: "T001",
  //     desc: ["Gasto 1", "Gastos Operativos"],
  //     total: "00,00",
  //     date: "25 Dec 2025",
  //     expire: "25 Dec 2025",
  //     PayMethod: "Mastercard ****5678",
  //     state: ["Pagada", "stripe"],
  //   },
  //   {
  //     id: "T001",
  //     desc: ["Gasto2", "Gastos Operativos"],
  //     total: "00,00",
  //     date: "25 Dec 2025",
  //     expire: "25 Dec 2025",
  //     PayMethod: "Mastercard ****5678",
  //     state: ["Pendiente"],
  //   },
  //   {
  //     id: "T001",
  //     desc: ["Gasto3", "Gastos Operativos"],
  //     total: "00,00",
  //     date: "25 Dec 2025",
  //     expire: "25 Dec 2025",
  //     PayMethod: "Mastercard ****5678",
  //     state: ["Incumplida"],
  //   },
  //   {
  //     id: "T001",
  //     desc: ["Gasto", "Gastos Operativos"],
  //     total: "00,00",
  //     date: "25 Dec 2025",
  //     expire: "25 Dec 2025",
  //     PayMethod: "Mastercard ****5678",
  //     state: ["Vencida"],
  //   },
  //   {
  //     id: "T001",
  //     desc: ["Gasto", "Gastos Operativos"],
  //     total: "00,00",
  //     date: "25 Dec 2025",
  //     expire: "25 Dec 2025",
  //     PayMethod: "Mastercard ****5678",
  //     state: ["Anulada"],
  //   },
  // ];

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

  const handleActions = (rowIndex) => {
    // dispatch(setContact(contact));
    setSelectedRowIndex(selectedRowIndex === rowIndex ? null : rowIndex);
  };

  const handleDeleteDocs = (e) => {
    e.preventDefault();
    console.log("IDSSSSSS EN ACTION", selectedTransactionIds);

    dispatch(
      deleteDocs({
        docsIds: selectedTransactionIds,
      })
    )
      .then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          console.log("Transaction deleted successfully");
          setSelectedTransactionIds([]);
        } else {
          console.error("Error deleting transaction:", result.error);
        }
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

  // console.log("TRANSACTIONS SELECTED IDS----", selectedTransactionIds);

  // const [mockDocs, setMockDocs] = useState([
  //   {
  //     id: "A001",
  //     doc: {
  //       totalData: {
  //         description: ["Gasto1", "Gastos Operativos"],
  //         totalAmount: 150,
  //         invoiceIssueDate: "2025-01-15",
  //         expirationDate: "2025-01-15",
  //         payMethod: "Visa ****1234",
  //         preferredCurrency: "USD",
  //         tag: "tagRed",
  //       },
  //     },
  //     state: ["Pendiente", "stripe"],
  //   },
  //   {
  //     id: "J007",
  //     doc: {
  //       totalData: {
  //         description: ["Aasto2", "Gastos Operativos"],
  //         totalAmount: 1.2,
  //         invoiceIssueDate: "2025-01-10",
  //         expirationDate: "2025-01-10",
  //         payMethod: "Transferencia bancaria",
  //         preferredCurrency: "EUR",
  //         tag: "tagYellow",
  //       },
  //     },
  //     state: ["Pagada"],
  //   },
  //   {
  //     id: "C003",
  //     doc: {
  //       totalData: {
  //         description: ["Masto3", "Gastos Operativos"],
  //         totalAmount: 3.5,
  //         invoiceIssueDate: "2024-12-01",
  //         expirationDate: "2024-12-01",
  //         payMethod: "Mastercard ****5678",
  //         preferredCurrency: "USD",
  //         tag: "tagWhite",
  //       },
  //     },
  //     state: ["Vencida"],
  //   },
  // ]);

  const [mockDocs, setMockDocs] = useState([]);

  useEffect(() => {
    const fn = async () => {
      const response = await dispatch(getAllDocsByContact({ contactId: id }));
      console.log("Resposnse", response);

      if (response.payload && response.payload.success) {
        setMockDocs(response.payload.docs);
      }
    };

    fn();
  }, [loading]);

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const renderRow = (row, index, onSelect) => (
    <tr key={index} className={styles.optionsTr}>
      <td>
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover}>
            <input
              type="checkbox"
              name="contactSelected"
              onChange={() => toggleTransactionSelection(row.id)}
              onClick={() => selectContact(index)}
              checked={contactSelected.includes(index) ? true : false}
            />
            <div className={styles.inputContainer}></div>
          </div>

          <div className={styles.edit}>
            <div
              onClick={() => {
                toggleTransactionSelection(row.id);
                handleActions(index, row);
              }}
              className={styles.dotsOptions}
            >
              <img src={optionDots} />
            </div>
            {selectedRowIndex === index && (
              // <ul className={styles.content_menu_actions}>
              //   <li
              //     onClick={() => {
              //       setShowNewContact(true);
              //       setSelectedRowIndex(null);
              //     }}
              //     className={styles.item_menu_actions}
              //   >
              //     Editar
              //   </li>
              //   <li
              //     onClick={(e) => {
              //       handleDeleteDocs(e);
              //       setSelectedRowIndex(null);
              //     }}
              //     className={styles.item_menu_actions}
              //   >
              //     Eliminar
              //   </li>
              // </ul>

              <div className={styles.optionsPopupContainer}>
                <OptionsPopup
                  close={() => setSelectedRowIndex(null)}
                  options={[
                    {
                      label: "Editar",
                      onClick: () => {
                        setShowNewContact(true);
                        setSelectedRowIndex(null);
                      },
                    },
                    {
                      label: "Eliminar",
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
      <td className={styles.idContainer}>
        <p>
          {" "}
          <img src={pdf} className={styles.pdfIcon} />
          {row._id}
        </p>
      </td>
      {/* <td>
{Array.isArray(row.desc)
 ? row.desc.map((item, itemIndex) => (
     <p key={itemIndex}>{item}</p>
   ))
 : row.desc}
</td> */}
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
            : "Sin descripción"}
        </p>
      </td>
      <td>
        <div className={styles.tags}>
          <span className={`${styles.tag} ${styles[row?.tag]}`}></span>
          {/* <span
          className={`${styles.tag} ${styles.tagRed}`}
        ></span>
        <span
          className={`${styles.tag} ${styles.tagOrange}`}
        ></span>
        <span
          className={`${styles.tag} ${styles.tagYellow}`}
        ></span>
        <span
          className={`${styles.tag} ${styles.tagGreen}`}
        ></span>
        <span
          className={`${styles.tag} ${styles.tagBlue}`}
        ></span>
        <span
          className={`${styles.tag} ${styles.tagViolet}`}
        ></span>
        <span
          className={`${styles.tag} ${styles.tagPink}`}
        ></span> */}
        </div>
      </td>
      <td>
        {row?.total} {""} {user?.currency || "EUR"}
      </td>
      <td>{row?.date}</td>
      <td>{row?.expirationDate}</td>
      <td>{row?.payMethod ? row?.payMethod : "Sin especificar"}</td>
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
            onClick={() => {
              navigate("/admin/products");
            }}
            href="#"
          >
            Ver Articulos
          </a>
          <span>(2.345)</span>
        </div>
      </td>
    </tr>
  );
  const tableHeaders = [
    { label: "ID Transacción", key: "id" },
    { label: "Descripción y Categoria", key: "description" },
    { label: "Notas", key: "tag" },
    { label: "Total", key: "totalAmount" },
    { label: "Fecha", key: "invoiceIssueDate" },
    { label: "Vencimiento", key: "expirationDate" },
    { label: "Método de Pago", key: "payMethod" },
    { label: "Estado", key: "state" },
    { label: "Artículos", key: "items" },
  ];

  console.log(mockDocs);
  const [showImportContacts, setShowImportContacts] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");
  // const [selectedOption, setSelectedOption] = useState({});
  const [selectedOption, setSelectedOption] = useState({
    Categoria: "Gastos Operativos", // Valor predeterminado para la categoría, por ejemplo "Gasto"
    "Moneda Preferida": "USD", // Valor predeterminado para la moneda preferida, por ejemplo "USD"
    Estado: "Todos", // Valor predeterminado para el estado, puedes usar "Todos" o el estado que desees
    Fecha: "Todos", // Valor predeterminado para la fecha, puedes usar cualquier fecha
    "Fecha de Vencimiento": "Todos", // Valor predeterminado para la fecha de vencimiento
    Activos: "Todos", // Valor predeterminado para los activos, puedes usar "Todos" o el estado que prefieras
  });

  const [swiped, setSwiped] = useState(false);

  const options = [
    { name: "Categoría", subOptions: ["A-Z", "Z-A"] },
    { name: "Moneda Preferida", subOptions: "currencies" },
    {
      name: "Estado",
      subOptions: [
        "Todos",
        "Aprobados",
        "No aprobados",
        "Pagados",
        "Pendiente",
        "Incumplidos",
        "Vencido",
        "Anulados",
      ],
    },
    { name: "Generado", subOptions: ["Generado 1", "Generado 2"] },
    {
      name: "Fecha",
      subOptions: [
        "Hoy",
        "Ayer",
        "Antes de ayer",
        "Última semana",
        "Último mes",
        "Últimos 6 meses",
        "Último año",
        "Custom",
      ],
    },
    {
      name: "Vencimiento",
      subOptions: [
        "Hoy",
        "Ayer",
        "Antes de ayer",
        "Última semana",
        "Último mes",
        "Últimos 6 meses",
        "Último año",
        "Custom",
      ],
    },
    {
      name: "# Activos",
      subOptions: ["Mayor a menor", "Menor a mayor"],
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
  const [assets, setAssets] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);
  const [totalAssets, setTotalTransactions] = useState(null);
  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}>
      <div className={styles.container}>
        <ClientsHeader
          ref={searchInputRef}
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
                      <p>Número Fiscal</p>
                      <span>
                        {contact?.contactData?.taxNumber || "Desconocido"}
                      </span>
                    </div>
                    <div className={styles.info}>
                      <p># Transacciones</p>
                      <span>0</span>
                      <p>Total</p>
                      <span>0,0 EUR en los últimos 30 días</span>
                    </div>
                  </div>
                </div>
                <PaginationTables
                  totalContacts={setTotalTransactions}
                  limit={limit}
                  page={page}
                  setPage={setPage}
                  setLimit={setLimit}
                />
              </div>
            </>
          }
          buttons={[
            {
              label: <>Editar Contacto</>,
              type: "button",
              onClick: () => setShowEditContact(true),
            },
            {
              label: (
                <>
                  <img src={plusIcon} alt="" />
                  Nueva transacción
                </>
              ),
              onClick: () => setShowNewContact(true),
            },
            {
              label: <DownloadIcon />,
              headerStyle: { padding: "6px 10px" },
              type: "white",
              onClick: () => {
                setShowImportContacts(true);
              },
            },
            ...(selectedTransactionIds.length >= 1
              ? [
                  {
                    label: <>Eliminar</>,
                    headerStyle: { padding: "6px 10px" },
                    type: "white",
                    onClick: () => {
                      setShowImportContacts(true);
                    },
                  },
                  {
                    label: <>Exportar</>,
                    headerStyle: { padding: "6px 10px" },
                    type: "white",
                    onClick: () => {
                      setShowImportContacts(true);
                    },
                  },
                ]
              : []),
            // {
            //   label: <DownloadIcon />,
            //   headerStyle: { padding: "6px 10px" },
            //   type: "white",
            //   onClick: () => console.log("Importar datos"),
            // },
          ]}
          searchProps={
            {
              // ref={searchInputRef}
              // searchTerm={searchTerm}
              // setSearchTerm={setSearchTerm}
              // iconRight={pencilSquareIcon}
              // classNameIconRight={styles.searchContainerL}
              // onClickIconRight={() => setIsFilterOpen(true)}
            }
          }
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
        />

        {/* <div className={styles.contactsHeader}>
          <div className={styles.infoContact}>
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
              <div className={styles.contactInfo}>
                <h3>{contact?.contactData?.contactName || "Aythen"}</h3>
                <span>{contact?.email || "info@aythen.com"}</span>
                <span>
                  {contact?.contactData?.codeCountry || "+34"}{" "}
                  {contact?.contactData?.numberPhone || "600 798 012"}
                </span>
              </div>
              <div className={styles.info}>
                <p>Número Fiscal</p>
                <span>{contact?.contactData?.taxNumber || "Desconocido"}</span>
              </div>
              <div className={styles.info}>
                <p># Transacciones</p>
                <span>0</span>
                <p>Total</p>
                <span>0,0 EUR en los últimos 30 días</span>
              </div>
            </div>
          </div>
          <div className={styles.searchContainer}>
            <div className={styles.button}>Editar Contacto</div>
            <Button action={() => setShowNewContact(true)}>
              <img src={plusIcon} alt="" />
              Nueva transacción
            </Button>

            <SearchIconWithIcon
      
            >
              <>
                <div
                  style={{ marginLeft: "5px" }}
                  className={styles.searchIconsWrappers}
                >
                  <img src={winIcon} alt="kIcon" />
                </div>
                <div
                  style={{ marginLeft: "5px" }}
                  className={styles.searchIconsWrappers}
                >
                  <img src={KIcon} alt="kIcon" />
                </div>
              </>
            </SearchIconWithIcon>
     
          </div>
        </div> */}

        {mockDocs.length == 0 ? (
          <SkeletonScreen
            labelText="No se han encontrado documentos con este contacto"
            helperText="Todas las transacciones con este contacte o proveedor estarán listadas aquí."
            showInput={true}
            enableLabelClick={false}
          />
        ) : (
          <DynamicTable
            columns={tableHeaders}
            data={mockDocs}
            renderRow={renderRow}
            selectedIds={contactSelected}
            onSelectAll={selectAllContacts}
            onSelect={toggleSelection}
            path="doc.totalData."
          />
        )}
      </div>
      <div>
        {showImportContacts && (
          <ImportContactsAndProducts
            text="transacciones"
            state={handleCloseNewContact}
            isAnimating={isAnimating}
            quantity={mockDocs.length}
            data={mockDocs}
            selectedOption={selectedOption}
          />
        )}
        {showEditContact && (
          <NewContact
            setShowNewContact={setShowEditContact}
            typeTextHeader={"Editar"}
          />
        )}
        {showNewContact && <NewBIll setShowNewBill={setShowNewContact} />}
      </div>
    </PanelTemplate>
  );
};

export default Docs;
