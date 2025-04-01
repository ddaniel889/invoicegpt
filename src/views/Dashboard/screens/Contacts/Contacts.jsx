import React, { useEffect, useRef, useState } from "react";
import styles from "./Contacts.module.css";
import plusIcon from "../../assets/Plus Icon.svg";
import optionDots from "../../assets/optionDots.svg";
import { useTranslation } from "react-i18next";
import emptyImage from "../../assets/ImageEmpty.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  createContact,
  deleteContacts,
  getAllContacts,
  getOneContact,
  updateContact,
} from "@src/actions/contacts";

import { clearContact, setContact } from "@src/slices/contactsSlices";


import { useLocation, useNavigate } from "react-router-dom";
import { clearDoc } from "@src/slices/docsSlices";
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate";
import { ReactComponent as DownloadIcon } from "../../assets/downloadIconGray.svg";
import KIcon from "../../assets/KIcon.svg";
import ImportContactsAndProducts from "../../components/ImportContactsAndProducts/ImportContactsAndProducts";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import SkeletonScreen from "../../components/SkeletonScreen/SkeletonScreen";
import ContactsHeader from "../../components/ClientsHeader/ClientsHeader";
import NewContact from "../../components/NewContact/NewContact";
import FiltersDropdownContainer from "../../components/FiltersDropdownContainer/FiltersDropdownContainer";
import OptionsPopup from "../../components/OptionsPopup/OptionsPopup";
import CustomDropdown from "../../components/CustomDropdown/CustomDropdown";

const Contacts = () => {
  const { t } = useTranslation("contacts");
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [contactSelected, setContactSelected] = useState([]);
  const [showNewContact, setShowNewContact] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [selectedContactIds, setSelectedContactIds] = useState([]);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [selectTypeContact, setSelectTypeContact] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showImportContacts, setShowImportContacts] = useState(
    location.state?.showImport || false
  );
  const [selectedContact, setSelectedContact] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  // const { allContacts, allUsers } = useSelector((state) => state.user);
  const { allContacts } = useSelector((state) => state.user);

  const { contacts, loading, contact } = useSelector((state) => state.contacts);
  console.log(contacts);
  const [contactData, setContactData] = useState({
    contactName: "",
    companyEmail: "",
    companyPhoneNumber: [],
    codeCountry: "",
    webSite: "",
    billingEmail: "",
    contactZip: "",
    country: "",
    contactCif: "",
    preferredCurrency: "",
    cardNumber: "",
    companyAddress: "",
    companyCity: "",
    companyProvince: "",
    companyCountry: "",
    infoBill: [],
    paymethod: [],
  });

  const [limit, setLimit] = useState(10);
const [page,setPage] = useState(0)
  useEffect(() => {
    dispatch(getAllContacts({ search: searchTerm,limit,skip:page*limit }));
  
    // setContacts(data.contacts);
    // setTotalPages(data.pages);
  }, [loading, user,limit,page]);

  useEffect(() => {
    if (contact?.contactData) {
      setContactData({
        contactName: contact.contactData.contactName || "",
        companyEmail: contact.contactData.companyEmail || "",
        companyPhoneNumber: contact.contactData.companyPhoneNumber || "",
        codeCountry: contact.contactData.codeCountry || "",
        webSite: contact.contactData.webSite || "",
        billingEmail: contact.email || "",
        contactZip: contact.contactData.contactZip || "",
        country: contact.contactData.country || "",
        contactCif: contact.contactData.contactCif || "",
        preferredCurrency: contact.contactData.preferredCurrency || "",
        cardNumber: contact.contactData.cardNumber || "",
        companyAddress: contact.contactData.companyAddress || "",
        companyCity: contact.contactData.companyCity || "",
        companyProvince: contact.contactData.companyProvince || "",
        companyCountry: contact.contactData.companyCountry || "",
        infoBill: contact.contactData.infoBill || [],
        paymethod: contact.contactData.paymethod || [],
      });
    } else {
      setContactData({
        contactName: "",
        companyEmail: "",
        companyPhoneNumber: [],
        codeCountry: "",
        webSite: "",
        billingEmail: "",
        contactZip: "",
        country: "",
        contactCif: "",
        preferredCurrency: "",
        cardNumber: "",
        companyAddress: "",
        companyCity: "",
        companyProvince: "",
        companyCountry: "",
        infoBill: [],
        paymethod: [],
      });
    }
  }, [contact]);

  const handleContactData = (field, value) => {
    const formattedValue =
      field === "cardNumber" ? formatCardNumber(value) : value;

    setContactData((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };

  const [contactId, setContactId] = useState();

  const selectContact = (rowIndex, contact) => {
    setContactId(contact?.id);
    setContactSelected((prevItem) => {
      if (prevItem.includes(rowIndex)) {
        return prevItem.filter((i) => i !== rowIndex);
      } else {
        return [...prevItem, rowIndex];
      }
    });
  };
  const selectAllContacts = () => {
    if (contactSelected.length === contacts.length) {
      // Si todos los contactes están seleccionados, limpiar la selección
      setContactSelected([]);
      setSelectedIds(false);
      console.log("a");
    } else {
      // Si no todos los contactes están seleccionados, agregar todos los índices
      setSelectedIds(true);
      const allContactIndexes = contacts.map((_, index) => index); // Crear un arreglo con los índices
      console.log(allContactIndexes);
      setContactSelected(allContactIndexes);
    }
  };


  const formatCardNumber = (value) => {
    return value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const toggleContactSelection = async (contactId) => {
    setSelectedContactIds((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleDeleteContact = (e, contactID) => {
    e.preventDefault();

    dispatch(
      deleteContacts({
        contactIds: contactID ? [contactID] : selectedContactIds,
        userId: user?.id,
      })
    )
      .then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          console.log("Contacts deleted successfully");
          setSelectedContactIds([]);
        } else {
          console.error("Error deleting contacts:", result.error);
        }
      })
      .catch((error) => {
        console.error("Unexpected error:", error);
      });
  };

  const handleActions = (rowIndex, contact) => {
    dispatch(setContact(contact));
    setSelectedRowIndex(selectedRowIndex === rowIndex ? null : rowIndex);
  };

  const handleEditContact = () => {
    setShowNewContact(true);
    handleEditAll(false);
  };

  const handleGetOneContact = async (contactId) => {
    console.log("CLIENTIDDD", contactId);

    try {
     
      navigate(`/admin/contacts/${contactId}`);
    } catch (error) {
      console.error("Error al obtener el contacte:", error);
    }
  };

  const handleCloseNewContact = () => {
    setIsAnimating(true);
    setTimeout(() => {
      dispatch(clearContact());
      setShowNewContact(false);
      setShowImportContacts(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && showNewContact) {
        setIsAnimating(true);
        setTimeout(() => {
          dispatch(clearContact());
          setShowNewContact(false);
          setShowImportContacts(false);

          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNewContact]);

  const [inputsEditing, setInputsEditing] = useState({
    name: false,
    email: false,
    phone: false,
    web: false,
    info: false,
    billingDetails: [],
  });

  const [newContactProp, setNewContact] = useState(false);

  const handleEditAll = (value) => {
    setInputsEditing((prevState) => {
      const updatedState = {};
      Object.keys(prevState).forEach((key) => {
        if (Array.isArray(prevState[key])) {
          updatedState[key] = prevState[key]; // Mantiene los arrays intactos
        } else {
          updatedState[key] = value;
        }
      });
      console.log("Nuevo estado:", updatedState); // Verifica el nuevo estado aquí
      return updatedState;
    });
  };

  const handleChangePhoneNumbers = (index, field, value) => {
    const updatedNumbers = [...contactData.companyPhoneNumber];
    updatedNumbers[index][field] = value;
    handleContactData("companyPhoneNumber", updatedNumbers);
  };

  const addPhoneNumber = () => {
    handleContactData("companyPhoneNumber", [
      ...contactData.companyPhoneNumber,
      { countryCode: "+34", number: "" }, // Por defecto con España, ajusta según tus necesidades
    ]);
  };

  const removePhoneNumber = (index) => {
    const updatedNumbers = contactData.companyPhoneNumber.filter(
      (_, i) => i !== index
    );
    handleContactData("companyPhoneNumber", updatedNumbers);
  };
  const [currentPayMethod, setCurrentPayMethod] = useState({
    bank: "",
    accountNumber: "",
    swift: "",
    routingNumber: "",
    currency: "",
    default: false,
  });
  const [editingIndexPayMethod, setEditingIndexPayMethod] = useState(null);

  // Añadir un nuevo método de pago vacío
  const addPayMethod = () => {
    setContactData((prevData) => ({
      ...prevData,
      paymethod: [...prevData.paymethod, { ...currentPayMethod }],
    }));
    setCurrentPayMethod({
      bank: "",
      accountNumber: "",
      swift: "",
      routingNumber: "",
      currency: "",
      default: false,
    });
    {
      console.log(editingIndexPayMethod);
    }
  };
  // Manejar cambios en el método de pago que se está editando
  const handlePayMethodChange = (field, value) => {
    setCurrentPayMethod((prev) => {
      const updatedPayMethod = { ...prev, [field]: value };

      // Si estamos marcando un banco como predeterminado, desmarcamos los demás
      if (field === "default" && value) {
        // Desmarcar todos los métodos de pago, excepto el actual
        setContactData((prevData) => ({
          ...prevData,
          paymethod: prevData.paymethod.map((method) =>
            method === updatedPayMethod
              ? { ...method, default: true }
              : { ...method, default: false }
          ),
        }));
      }

      return updatedPayMethod;
    });
  };

  // Guardar el método de pago actualizado
  const savePayMethod = (index) => {
    setContactData((prevData) => {
      const updatedMethods = [...prevData.paymethod];
      updatedMethods[index] = currentPayMethod;
      return {
        ...prevData,
        paymethod: updatedMethods,
      };
    });
    setCurrentPayMethod({
      bank: "",
      accountNumber: "",
      swift: "",
      routingNumber: "",
      currency: "",
      default: false,
    });
  };

  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const tableHeaders = [
    { label: "Nombre", key: "contactName" },
    { label: "Correo", key: "email" },
    { label: "Teléfono", key: "number" },
    { label: "Dirección Física", key: "companyAddress" },
    { label: "Número Fiscal", key: "taxNumber" },
    { label: "Métodos de Pago", key: "cardNumber" },
    { label: "Moneda Preferida", key: "preferredCurrency" },
    { label: "Transacciones", key: "state" },
  ];

  const tableData = [
    {
      id: "1", // ID único
      img: "",
      contactName: "TechCorp",
      type: "empresa",
      email: ["contact@techcorp.com", "support@techcorp.com"],
      companyPhoneNumber: "+34123456789",
      companyAddress: "Calle Tech, Madrid",
      taxNumber: "ES987654321",
      paymethod: ["MasterCard ****5678"],
      preferredCurrency: "GBP", // Moneda preferida
      state: ["Aprobados"], // Estado basado en las opciones
    },
    {
      id: "2", // ID único
      img: "",
      contactName: "GlobalInvest",
      type: "Global Investments",
      email: ["contact@globalinvest.com"],
      companyPhoneNumber: "+34987654321",
      companyAddress: "Avenida Global, Barcelona",
      taxNumber: "ES112233445",
      paymethod: ["Visa ****1234"],
      preferredCurrency: "USD", // Moneda preferida
      state: ["Pagados"], // Estado basado en las opciones
    },
    {
      id: "3", // ID único
      img: "",
      contactName: "RetailHub",
      type: "Retail Ventures",
      email: ["info@retailhub.com"],
      companyPhoneNumber: "+34876543210",
      companyAddress: "Calle Retail, Valencia",
      taxNumber: "ES223344556",
      paymethod: ["Amex ****7890"],
      preferredCurrency: "GBP", // Moneda preferida
      state: ["Pendiente"], // Estado basado en las opciones
    },
    {
      id: "4", // ID único
      img: "",
      contactName: "Foodies",
      type: "Food Enterprises",
      email: ["support@foodies.com"],
      companyPhoneNumber: "+34987654322",
      companyAddress: "Calle Food, Sevilla",
      taxNumber: "ES334455667",
      paymethod: ["Visa ****8901"],
      preferredCurrency: "MXN", // Moneda preferida
      state: ["Aprobados"], // Estado basado en las opciones
    },
    {
      id: "5", // ID único
      img: "",
      contactName: "AutoParts",
      type: "Auto Supplies",
      email: ["info@autoparts.com"],
      companyPhoneNumber: "+34987654323",
      companyAddress: "Calle Automóvil, Madrid",
      taxNumber: "ES445566778",
      paymethod: ["MasterCard ****2345"],
      preferredCurrency: "USD", // Moneda preferida
      state: ["Anulados"], // Estado basado en las opciones
    },
  ];

  const handleClick = () => {
    // alert(1)
    setShowNewContact(true)
  }

  const renderRow = (row, index, onSelect) => (
    <tr 
    key={index} 
    className={styles.optionsTr}
    onClick={() => handleClick(row)}
    >
      <td>
       <div className={styles.optionsTd}>
       <div className={styles.inputWrapperHover}>
          <input
            type="checkbox"
            name="contactSelected"
            onChange={() => toggleContactSelection(row?.id)}
            onClick={() => selectContact(index, row)}
            checked={contactSelected.includes(index) ? true : false}
          />
          <div className={styles.inputContainer}></div>
        </div>
        <div className={styles.edit}>
          <div
            onClick={() => handleActions(index, row)}
            className={styles.dotsOptions}
          >
            <img src={optionDots} />
          </div>
          {selectedRowIndex === index && (
            <div className={styles.optionsPopupContainer}>
              <OptionsPopup
                close={() => setSelectedRowIndex(null)}
                options={[
                  {
                    label: "Editar",
                    onClick: () => {
                      handleEditContact();
                      setSelectedRowIndex(null);
                      setSelectedContact(row?.id);
                      setNewContact(false);
                    },
                  },
                  {
                    label: "Eliminar",
                    onClick: (e) => {
                      handleDeleteContact(e, row?.id);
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
      <td className={styles.name}>
        <img src={row?.img || emptyImage} alt="" />
        <div>
          <span>{row?.contactName}</span>
          <span>{row?.type}</span>
        </div>
      </td>
      <td>{row?.companyEmail || row?.email}</td>

      {/* <td>
  {Array.isArray(row.email)
    ? row.email.map((item, itemIndex) => (
        <p key={itemIndex}>{item}</p>
      ))
    : row.email}
</td> */}
      <td>{row?.companyPhoneNumber}</td>
      <td>
        {row?.companyAddress}
      </td>
      <td>{row?.taxNumber}</td>
      <td>
  {row?.paymethod?.length > 0 
    ? row?.paymethod.map((method, index) => (
        <span key={index}>
          {method}
        </span>
      ))
    : "N/A"}
</td>

      {/* <td>
  {Array.isArray(row.metodosPago)
    ? row.metodosPago.map((item, itemIndex) => (
        <p key={itemIndex}>{item}</p>
      ))
    : row.metodosPago}
</td> */}
      <td>{user?.currency}</td>
      <td className={styles.actions}>
        <div className={styles.transacciones}>
          <a
            onClick={() => {
              dispatch(clearDoc());
              handleGetOneContact(row?.id);
            }}
            // href="#"
          >
            Ver
          </a>
          <span>(2.345)</span>
        </div>
      </td>
    </tr>
  );

  // const [selectedOption, setSelectedOption] = useState({});
  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", // Subopción predeterminada
    Estado: "Todos", // Subopción predeterminada
    "Moneda Preferida": "USD", // Subopción predeterminada (puedes cambiarla si es necesario)
    "# Transacciones": "Mayor a menos", // Subopción predeterminada
    "Ingresos/Costes": "Ingresos de mayor a menor", // Subopción predeterminada
  });

  const [swiped, setSwiped] = useState(false);

  const options = [
    { name: "Orden Alfabético", subOptions: ["A-Z", "Z-A"] },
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
    { name: "Moneda Preferida", subOptions: "currencies" },
    { name: "# Transacciones", subOptions: ["Mayor a menos", "Menor a mayor"] },
    {
      name: "Ingresos/Costes",
      subOptions: [
        "Ingresos de mayor a menor",
        "Ingresos de menor a mayor",
        "Costes de mayor a menor",
        "Costes de menor a mayor",
      ],
    },
  ];
console.log(contacts)
  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}>
      <div className={styles.container} onClick={() => setShowSidebar(false)}>
        <ContactsHeader
          title={`Gestión de Contactos `}
          ref={searchInputRef}
          buttons={[
            {
              label: (
                <>
                  <img src={plusIcon} alt="Nuevo contacte" />
                  {t("buttonNewContact")}
                </>
              ),
              onClick: () => {
                handleEditAll(true);
                setShowNewContact(true);
                setNewContact(true);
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
            ...(selectedContactIds.length >= 1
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
          ]}
          searchProps={{
            ref: searchInputRef,
            searchTerm: searchTerm,
            setSearchTerm: setSearchTerm,
            // iconRight: pencilSquareIcon,
            // classNameIconRight: styles.searchContainerL,
            // onClickIconRight: () => setIsFilterOpen(true)
          }}
          searchChildren={
            <>
       <div className={styles.paginationContainer}>
        <button 
          onClick={() => setPage(page - 1)} 
          disabled={page == 0} 
          className={styles.paginationButton}
        >
          Anterior
        </button>

        <span className={styles.paginationInfo}>
          Página {page+1} 
        </span>

        <button 
          onClick={() => setPage(page + 1)} 
          // disabled={page >= totalPages} 
          className={styles.paginationButton}
        >
          Siguiente
        </button>
      </div>
        {/* <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
          <option value="5">5 por página</option>
          <option value="10">10 por página</option>
          <option value="20">20 por página</option>
        </select> */}
        <CustomDropdown
        height="25px"
                // editable={editingCurrency}
                // editing={editingCurrency}
                options={['5','10','20','30','40']}
                selectedOption={limit}
                // setSelectedOption={(option) =>
                //   handleChange({ name: "currency", newValue: option })
                // }
                setSelectedOption={(option) => {
                  console.log(option)
                  setLimit(Number(option))
                }}
              />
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
        {showImportContacts && (
          <ImportContactsAndProducts
            text="contactos"
            state={handleCloseNewContact}
            isAnimating={isAnimating}
            quantity={contacts?.length}
            data={contacts ||[]}
            selectedOption={selectedOption}
          />
        )}
          {/* {false ? ( */} 
        {contacts?.length == 0 || contacts == undefinded ? (
          <SkeletonScreen
            labelText="No se han encontrado contactos"
            helperText="Todos los contactes y proveedores estarán listados aquí."
            showInput={true}
            enableLabelClick={false}
          />
        ) : (
          <DynamicTable
            columns={tableHeaders}
            data={contacts ||[]}
            // data={tableData}
            renderRow={renderRow}
            selectedIds={contactSelected}
            onSelectAll={selectAllContacts}
            onSelect={toggleSelection}
          />
        )}
      </div>
      {showNewContact && (
        <>
          <NewContact
            setShowNewContact={setShowNewContact}
            newContactProp={newContactProp}
            selectedContact={selectedContact}
          />
        </>
      )}
    </PanelTemplate>
  );
};

export default Contacts;