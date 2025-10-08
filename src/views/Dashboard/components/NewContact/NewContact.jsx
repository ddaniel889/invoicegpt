import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./NewContact.module.css";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import DeleteButton from "../DeleteButton/DeleteButton";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import useFocusShortcut from "../../../../utils/useFocusShortcut";


import {
  getContactImage,
  getOneContact,
} from "../../../../actions/contacts";
import {
  createTableData,
  createVariable,
  getTableDataById,
  getTableDataFiltered,
  getTables,
  getVariable,
  updateTableData,
  deleteRowTable,
  updateVariableTableData,
  createVariableTableData,
  getTablesWithCounts,
  refreshTableInfo,
} from "../../../../actions/user";
import {
  clearContact,
  setContact,
  setFatherNewContact,
} from "../../../../slices/contactsSlices";
import useCloseOnEsc from "../../../../utils/useClose";
import { setCloseTableSidebar, setCurrentSidebarTable } from "../../../../slices/userSlices";
import { ReactComponent as AddBlack } from "../../assets/addBlack.svg";
import { ReactComponent as BlackCheckboxIcon } from "../../assets/blackCheckboxIcon.svg";
import { ReactComponent as CheckCircleBlack } from "../../assets/checkCircleBlack.svg";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as ContactIdentification } from "../../assets/contactIdentificationIcon.svg";
import { ReactComponent as IconContact } from "../PanelTemplate/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../../assets/tableDefaultIconGreen.svg";
import { ReactComponent as IconAsset } from "../PanelTemplate/HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as IconFolder } from "../../assets/folderClosed.svg";
import { ReactComponent as BillingDetailIcon } from "../../assets/billingDetailIcon.svg";
import { ReactComponent as DeleteIcon } from "../../assets/deleteIcon.svg";
import { ReactComponent as SaveIcon } from "../../assets/saveIcon.svg";
import EditableInput from "../EditableInput/EditableInput";
import Button, { ButtonDiferentContentScreen } from "../Button/Button";
import CreateParameterPopup from "../CreateParameterPopup/CreateParameterPopup";
import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";
import FlagPhoneDropdown from "../FlagPhoneDropdown/FlagPhoneDropdown";
import DetailsBillInputs from "../DetailsBillInputs/DetailsBillInputs";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import NewTag from "../NewTag/NewTag";
import PayMethod from "../PayMethod/PayMethod";
import { setShowModal, setGlobalSelectedTags, setGlobalTags } from "../../../../slices/userSlices";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import optionDots from "../../assets/optionDots.svg";
import ImageEmpty from "../../assets/ImageEmpty.svg";

const NewContact = ({
  setShowNewContact,
  showNewContact,
  newContactProp,
  setShowNewBill,
  setNewContact,
  type,
  typeContainer,
  customStyleOverlay,
  customStyleNewContactContainer,
  customStylePopupNewContaier,
  customStyleContactinfo,
  customStyleModalTemplateHeader,
  customStyleLeftSide,
  customStyleContentContainer,
  customStyleButtonHeader,
  customStyleColumnDirection,
  customStyleModalTemplate,
  customStyleNavigationPopupsContainer,
  customStyleSectionContact,
  isGlobalTables,
  createData, tableId, headers,
  setShowCreateParameterFromPopup,
  fnContact,
  setShowPopupNewContact,
  tableType,
  canCreateTables,
  canDeleteTables,
  setCurrentParameter,
  reloadVariable,
  setReloadVariable,
}) => {
  const [t] = useTranslation("Contacts");
  const [showCreateParameter, setShowCreateParameter] = useState(false)
  const [selectTypeContact, setSelectTypeContact] = useState(t("contacts"));
  const [isAnimating, setIsAnimating] = useState(false);
  const [showImportContacts, setShowImportContacts] = useState(false);
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { contactId } = useParams();
  const [showInput, setShowInput] = useState(false);
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState("")
  const { tableView, tableDataMap, globalTags, 
    globalSelectedTags, closeTableSidebar, globalIsAtBottom, currentSidebarTable } = useSelector(state => state.user)
  const parametersRef = useRef(null)
  const billingRef = useRef(null)
  const contactRef = useRef(null)
  const documentsAssociatedRef = useRef(null)
  const showModal = useSelector((state) => state.user.showModal);
  const [tableSelected, setTableSelected] = useState([])
  const [tableSelectedDelete, setTableSelectedDelete] = useState([])
  const [currentPhone, setCurrentPhone] = useState("")
  const [dropdownTable, setDropdownTable] = useState(null)
  const [showDeleteContact, setShowDeleteContact] = useState(false)
  const [showPopupNewTable, setShowPopupNewTable] = useState(false)
  const [currentLocalParameter, setCurrentLocalParameter] = useState(null)
  const [typeLocation, setTypeLocation] = useState(null)
  const [locationParameter, setLocationParameter] = useState(null)
  const [initialParameterType, setInitialParameterType] = useState(null)
  const [locationState, setLocationState] = useState(null)
  const { currentCode } = useSelector(state => state.variables)
  const [searchTerm3, setSearchTerm3] = useState("")
  const [searchTerm4, setSearchTerm4] = useState("")
  const searchTermRef3 = useRef(null)
  const searchTermRef4 = useRef(null)
  const dynamicTableRef2 = useRef(null)
  const inputCheckboxRef = useRef(null)
  const popupButtonRef = useRef([]);
  const customTableDataMap = Object.keys(tableDataMap).map(table => {
    let tableFiltered = tableDataMap[table]?.filter(tab => tab?.main)
    return {
      name: tableFiltered[0]?.name,
      id: tableFiltered[0]?.tableId,
      type: tableFiltered[0]?.type,
      privacity: tableFiltered[0]?.accessPermitType
    }
  })

  const colorForTypes = {
    docs: "#0000ff",
    assets: "#10a37f",
    contacts: "#F6851b",
    blank: "#000000",
  }



  const options = [
    "España, (+34)",
    "Estados Unidos, (+1)",
    "México, (+52)",
    "Argentina, (+54)",
    "Brasil, (+55)",
    "Reino Unido, (+44)",
    "Francia, (+33)",
    "Alemania, (+49)",
  ]

  const typeIcons = {
    docs: <IconDocument />,
    assets: <IconAsset />,
    contacts: <IconContact />,
    blank: <IconTables />,
    folder: <IconFolder />,
  };

  const renderRowdocumentsAssociated = (row, index, onSelect, orderedColumns, tableId, tableType, columns) => {
    // const isEditing = selectedInsumo === row.id;

    return (
      <tr key={row.id} >
        <td className={styles.tdCheckBoxDocument}
          style={{
            position:
              // selectedRowIndex === index &&
              // currentTableId === tableId &&
              "static",
          }}
        >
          <div className={`${styles.optionsTd} ${styles.CheckBoxDocumentContent}`}>
            <div className={styles.inputWrapperHover}>
              <input
                ref={inputCheckboxRef}
                type="checkbox"
                name="contactSelected"
                onChange={() => { }}
                onClick={(e) => {
                  e.stopPropagation();
                }}
              />
              <div
                className={styles.inputContainerCheckDocument}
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

            <div className={styles.editCheckDocument}>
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
          {/* {selectedRowIndex === index && currentTableId === tableId && (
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
                      talkToAi();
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
          )} */}
        </td>
        {orderedColumns.map(({ key, createdAt }, index) => {
          const value =
            key === "document" ? (
              <div className={styles.tdDocument}>
                <div className={styles.firstRow}>
                  <IconDocument />
                  <p> {row.document}</p>
                </div>
                <Button
                  headerStyle={{
                    color: "white",
                    padding: "4px",
                    fontSize: "10px",
                  }}
                  action={() => console.log(row)}
                >
                  {t("approved")}
                </Button>
              </div>
            ) : key === "createdAt" ? (
              row.createdAt ? (
                formatAgoDate({ dateString: row.createdAt, t })
              ) : (
                ""
              )
            ) : key === "contact" ? (
              <div className={styles.tdContact}>
                <img onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = ImageEmpty;
                }} src={row?.contact?.img || ImageEmpty} alt="" />
                <div className={styles.contactInfo}>
                  <p className={styles.contactName}>{row?.contact?.name}</p>
                  <p>{row?.contact?.email}</p>
                  <p>{row?.contact?.address}</p>
                </div>
              </div>
            ) : key === "priceMax" || key === "priceMin" || key === "priceMedium" ? (
              <>
                {row[key] || "00,00"} {""} {user?.currency || "EUR"}
              </>
            ) : key === "tax" ? (
              <>{row?.tax ? `Si, ${row?.tax} %` : "No"} </>
            ) : key === "state" ? (
              <div className={styles.tdStateContainer}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <div className={styles.pointStateIcon}> </div>
                {/* {row.state === "paid" ? <StripePaidIcon /> : <AcceptedIcon />} */}
                <p>{t(row.state)}</p>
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
            >
              {value}
            </td>
          );
        })}
      </tr>
    );
  };

  const updateParameter = async (parameter, tableId) => {
    await dispatch(updateVariableTableData({
      tableId: contactData.tableId,
      mainId: tableDataMap[contactData.tableId]?.filter(tab => tab?.hasOwnProperty("main"))?.[0]?._id,
      data: { editParameter: { name: parameter.name, id: parameter.id, parameter: parameter } }
    }))
    const response = await dispatch(getTableDataFiltered({ tableId: contactData.tableId }))
    const newContactData = response.payload?.data?.find(tab => tab._id === contactData._id)
    setContactData((prev) => ({
      ...prev,
      ...newContactData
    }))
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

    if(contactData?.tablesSelected?.length > 0){
      await dispatch(updateTableData({ tableId: contactData?.tableId, data: contactData }));
      contactData?.tablesSelected?.forEach(async (table) => {

        await dispatch(getTableDataFiltered({tableId: table?.id}));
            await dispatch(refreshTableInfo({ tableId: table?.id }));
      })
    }



  }

  const handleOptionClickTable = (option) => {
    if (tableSelected.find(tab => tab.id === option.id)) {
      setTableSelected(tableSelected.filter(tab => tab.id !== option.id))
      setContactData((prev) => ({
        ...prev,
        tablesSelected: tableSelected.filter(tab => tab.id !== option.id)
      }))
      setTableSelectedDelete([...tableSelectedDelete, option.id])
    } else {
      setTableSelected([...tableSelected, option])
      setContactData((prev) => ({
        ...prev,
        tablesSelected: [...tableSelected, option]
      }))
    }
  }

  const handleDeleteTable = (id) => {
    setTableSelected(tableSelected.filter(tab => tab.id !== id))
    setContactData((prev) => ({
      ...prev,
      tablesSelected: tableSelected.filter(tab => tab.id !== id)
    }))
    setTableSelectedDelete([...tableSelectedDelete, id])
  }





  const saveParameter = async (parameter) => {
    if (parameter.hasOwnProperty("code")) {
      if (tableView?.variables?.length > 0) await dispatch(createVariable(
        {
          variableData: {
            category: "tableView", title: "tableView",
            type: "tableView",
            variables: [parameter, ...tableView.variables]
          }
        }))
      else await dispatch(createVariable({ variableData: { category: "tableView", title: "tableView", type: "tableView", variables: [parameter] } }))
    } else {
      const newParameter = {
        ...parameter,
        category: tableView?.variables?.length > 0 ? tableView?.variables?.[0]?.code : "",
      }
      if (tableView?.variables?.length > 0) await dispatch(createVariable(
        {
          variableData: {
            category: "tableView", title: "tableView",
            type: "tableView",
            variables: [tableView.variables[0], newParameter, ...tableView.variables.slice(1)]
          }
        }))
      else await dispatch(createVariable
        ({
          variableData: {
            category: "tableView", title: "tableView",
            type: "tableView", variables: [newParameter]
          }
        }))
    }

    await dispatch(createVariableTableData({
      tableId: contactData.tableId,
      mainId: tableDataMap[contactData.tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      parameter: parameter,
      code: currentCode || ""
    }))
    await dispatch(getVariable({ type: 'tableView' }))
    await dispatch(getTableDataFiltered({ tableId: contactData.tableId }))

  }





  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);
  const { contact, fatherNewContact, fatherIdNewcontact, contactTableId } = useSelector((state) => state.contacts);


  useEffect(() => {
    if (!showNewContact && contactId && !contact) {
      const fn = async () => {
        let response
        response = await dispatch(getOneContact({ clientId: contactId }));
        let row
        if (!response.payload) {
          const res = await dispatch(getTables())
          const tables = res?.payload?.tables

          if (tables.length > 0) {
            for (let table of tables) {
              row = await dispatch(getTableDataById({ tableId: table._id, rowId: contactId }))
              if (row.payload?.data?.length > 0) {
                response = { payload: { ...row.payload?.data[0] } }
                break;
              }
            }
          }
        }

        setContactData({
          ...response.payload,
          contactName: response?.payload?.contactName,
          companyEmail: response?.payload?.companyEmail,
          companyPhoneNumber: response?.payload?.companyPhoneNumber,
          codeCountry: response?.payload?.codeCountry,
          type: response?.payload?.type || "company",
          webSite: response?.payload?.webSite,
          selectedtags: response?.payload?.selectedtags,
          tags: response?.payload?.tags,
          billingEmail: response?.payload?.billingEmail,
          contactZip: response?.payload?.contactZip,
          country: response?.payload?.country,
          contactCif: response?.payload?.contactCif,
          preferredCurrency: response?.payload?.preferredCurrency,
          cardNumber: response?.payload?.cardNumber,
          dni: response?.payload?.dni,
          taxNumber: response?.payload?.taxNumber,
          companyAddress: response?.payload?.companyAddress,
          companyCity: response?.payload?.companyCity,
          companyProvince: response?.payload?.companyProvince,
          fileTitle: response?.payload?.fileTitle,
          companyCountry: response?.payload?.companyCountry,
          infoBill: response?.payload?.infoBill,
          paymethod: response?.payload?.paymethod,
          parameters: response?.payload?.parameters || [],
          totalDocs: response?.payload?.totalDocs || 0,
          image: response?.payload?.image,
          tableId: response?.payload?.tableId,
        });
        setTags(response.payload.tags || []);
        setSelectedTags(response.payload.selectedtags || []);
      };
      fn();
    }
  }, []);

  const goTo =
    fatherNewContact === "home"
      ? `/admin/home`
      : fatherNewContact === "contacts"
        ? `/admin/contacts`
        : fatherNewContact === "panel"
          ? null
          : fatherNewContact === "chat"
            ? `/admin/chat`
            : fatherNewContact === "chatId"
              ? `/admin/chat/${fatherIdNewcontact.agentId}/${fatherIdNewcontact.chatId}`
              : fatherNewContact === "agentId"
                ? `/admin/chat/${fatherIdNewcontact}`
                : fatherNewContact === "tables"
                  ? `/admin/tables`
                  : fatherNewContact !== ""
                    ? `/admin/${fatherNewContact}`
                    : `/admin/tables`;

  useEffect(() => {

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && showNewContact) {


        setIsAnimating(true);

        setTimeout(() => {
          navigate(goTo);
        }, 100);
        setTimeout(() => {
          setShowImportContacts(false);

          setShowNewContact && setShowNewContact(false);
          setNewContact && setNewContact(false);
          setShowNewContact && setShowNewContact(false);

          dispatch(setFatherNewContact(""));
          dispatch(clearContact());
          setIsAnimating(false);
        }, 300);




      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNewContact]);

  const { category, user } = useSelector(state => state.user)
  const [deleteCategory, setDeleteCategory] = useState(false)


  const [contactData, setContactData] = useState({
    contactName: "",
    companyEmail: "",
    companyPhoneNumber: [],
    codeCountry: "",
    webSite: "",
    billingEmail: "",
    contactZ: "",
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
    parameters: [],
    selectedtags: [],
    image: "",
  });
  const handleContactData = (field, value) => {
    const formattedValue =
      field === "cardNumber" ? formatCardNumber(value) :
       field === "webSite" ? formatWebSite(value) :
        field === "companyEmail" ? formatCompanyEmail(value) :
        value;
    setContactData((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };

  const formatWebSite = (value) => {
    return [value];
  };

  const formatCompanyEmail = (value) => {
    return [{email: value}];
  };

  // useEffect(() => {
  //   if (contact && contact._id) {
  //     const fetchImage = async () => {
  //       try {
  //         const response = await dispatch(
  //           getContactImage({ contactId: contact._id })
  //         );
  //         const image = response.payload.image;
  //         setContactData((prev) => ({
  //           ...prev,
  //           image: image,
  //         }));
  //       } catch (err) {
  //         console.error(
  //           `Error al cargar imagen del contacto ${contact._id}:`,
  //           err
  //         );
  //       }
  //     };

  //     fetchImage();
  //   }
  // }, [contact]);
  useEffect(() => {
    if (contact) {
      setContactData((prev) => ({
        ...prev,
        ...contact,
        contactName: contact.contactName || "",
        companyEmail: contact.companyEmail || "",
        companyPhoneNumber: contact.companyPhoneNumber || "",
        codeCountry: contact.codeCountry || "",
        type: contact.type || "company",
        webSite: contact.webSite || "",
        billingEmail: contact.billingEmail || "",
        contactZip: contact.contactZip || "",
        country: contact.country || "",
        contactCif: contact.contactCif || "",
        preferredCurrency: contact.preferredCurrency || "",
        cardNumber: contact.cardNumber || "",
        dni: contact.dni || "",
        selectedtags: contact.selectedtags || [],
        tags: contact.tags || [],
        taxNumber: contact.taxNumber || "",
        companyAddress: contact.companyAddress || "",
        companyCity: contact.companyCity || "",
        companyProvince: contact.companyProvince || "",
        fileTitle: contact.fileTitle || "",
        companyCountry: contact.companyCountry || "",
        infoBill: contact.infoBill || [],
        paymethod: contact.paymethod || [],
        parameters: contact.parameters || [],
        totalDocs: contact.totalDocs || 0,
        image: "",
      }));
      setTags(contact.tags || []);
      setSelectedTags(contact.selectedtags || []);
    } else {
      setContactData((prev) => ({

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
        selectedtags: [],
        parameters: [],
        image: "",
        ...prev,
        ...contact,
      }));
    }
  }, [contact]);

  const headerTable = [
    {
      label: "Nombre",
      key: "contactName",
      type: "contact"
    },
    {
      label: "Correo",
      key: "companyEmail",
      type: "email"
    },
    {
      label: "Teléfono",
      key: "companyPhoneNumber",
      type: "phone"
    },
    {
      label: "Dirección Física",
      key: "companyAddress",
      type: "location"
    },
    {
      label: "Número Fiscal",
      key: "taxNumber",
      type: "number"
    },
    {
      label: "Métodos de Pago",
      key: "cardNumber",
      type: "number"
    },
    {
      label: "Moneda Preferida",
      key: "preferredCurrency",
      type: "textBox"
    },
    {
      label: "Desde",
      key: "createdAt",
      type: "date"
    },
    {
      label: "transacciones",
      key: "transactions",
      type: "number"
    },
  ]


  const formatCardNumber = (value) => {
    return value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const handleCreateContact = (e) => {

    const tableValid = contactData?.tablesSelected?.find(table => table.id === contactData.tableId)

    
    e.preventDefault();

    if(contactData?.tablesSelected?.length > 0 ){


      if(tableSelectedDelete?.length > 0){
        tableSelectedDelete?.forEach(async (table) => {
          await dispatch(deleteRowTable({ tableId: table, rowId: contactData?._id, onlyDelete: true }));
          await dispatch(getTableDataFiltered({ tableId: table }));
        })
      }

    if (isGlobalTables) {
      createData(tableValid ? tableId : contactData?.tablesSelected?.[0]?.id, headers, contactData, 'contacts');
      setShowNewContact(false);
    } else if(contactData?.tablesSelected?.length > 0 && !contactId && !contact){
      const fn = async () => {
      await dispatch(createTableData({ tableId: tableValid ? contactData.tableId : contactData?.tablesSelected?.[0]?.id, headers, data: contactData, type: 'contacts' }));
      for(let table of contactData?.tablesSelected){
        await dispatch(getTableDataFiltered({tableId: table?.id}));
        await dispatch(refreshTableInfo({ tableId: table?.id }));
      }
      // await dispatch(getTableDataFiltered({tableId: tableValid ? contactData.tableId : contactData?.tablesSelected?.[0]?.id}));
      // await dispatch(refreshTableInfo({ tableId: contactData?.tablesSelected?.[0]?.id }));
      }
      fn();
      setShowNewContact(false);
    }else {

      if (contact || contactId) {

        if (fatherNewContact === 'docs') {

          const fnSaveContact = async () => {
            await dispatch(createTableData({ tableId: tableValid ? contactData.tableId : contactData?.tablesSelected?.[0]?.id, headers: [], data: contactData, type: 'contacts' }));
            // const res = await dispatch(getTables())
            // let contactTable = res?.payload?.tables?.find((table) => table.type === "contacts")
            // await dispatch(getTablesWithCounts())
            // await dispatch(getTableDataFiltered({ tableId: contactTable._id, }));

            for(let table of contactData?.tablesSelected){
              await dispatch(getTableDataFiltered({tableId: table?.id}));
              await dispatch(refreshTableInfo({ tableId: table?.id }));
            }
          }

          fnSaveContact()

          setIsAnimating(true);

          setTimeout(() => {
            setShowImportContacts(false);
            setShowNewContact && setShowNewContact(false);
            setNewContact && setNewContact(false);
            setShowNewContact && setShowNewContact(false);

            dispatch(setFatherNewContact(""));
            dispatch(clearContact());
            setIsAnimating(false);
          }, 300);
        } else {
          const id = contact?._id || contactId;


          const fn = async () => {
            await dispatch(updateTableData({ tableId: tableValid ? contactData.tableId : contactData?.tablesSelected?.[0]?.id, data: contactData }));
            for(let table of contactData?.tablesSelected){
              await dispatch(getTableDataFiltered({tableId: table?.id}));
            }


            setIsAnimating(true);

            setTimeout(() => {
              navigate(goTo);
            }, 100);
            setTimeout(() => {
              setShowImportContacts(false);
              setShowNewContact && setShowNewContact(false);
              setNewContact && setNewContact(false);
              setShowNewContact && setShowNewContact(false);

              dispatch(setFatherNewContact(""));
              dispatch(clearContact());
              setIsAnimating(false);
            }, 300);
          }
          fn()


        }
      } 
      
      // else {
      //   fnSaveContact()

      //   setIsAnimating(true);

      //   // setShowNewContact && setShowNewContact(false);
      //   if(setShowNewContact) {
      //     setShowNewContact(false);
      //   } else {
      //   setTimeout(() => {
      //     navigate(goTo);
      //   }, 100);
      //   }
      //   setTimeout(() => {
      //     setShowImportContacts(false);
          
      //     setNewContact && setNewContact(false);
      //     dispatch(setFatherNewContact(""));
      //     dispatch(clearContact());
      //     setIsAnimating(false);
      //   }, 300);


      // }
    }
    } else {
      alert("No se puede crear el contacto porque no hay una tabla seleccionada")
    }
  };

  const handleCloseNewContact = () => {


    setIsAnimating(true);

    setTimeout(() => {
      navigate(goTo);
    }, 100);
    setTimeout(() => {
      setShowImportContacts(false);

      setShowNewContact && setShowNewContact(false);
      setNewContact && setNewContact(false);
      setShowNewContact && setShowNewContact(false);

      dispatch(setFatherNewContact(""));
      dispatch(clearContact());
      setIsAnimating(false);
    }, 300);





  };


  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {

        setIsAnimating(true);

        setTimeout(() => {
          navigate(goTo);
        }, 100);
        setTimeout(() => {
          setShowImportContacts(false);
          setShowNewContact && setShowNewContact(false);
          setNewContact && setNewContact(false);
          setShowNewContact && setShowNewContact(false);

          dispatch(setFatherNewContact(""));
          dispatch(clearContact());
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
    dni: false,
    taxNumber: false,
    billingDetails: [],
  });

  const [editingIndices, setEditingIndices] = useState([]);
  const handleAddBillingDetail = () => {
    setContactData((prevData) => ({
      ...prevData,
      infoBill: [
        ...prevData.infoBill,
        {
          address: "",
          population: "",
          province: "",
          zipCode: "",
          country: "",
          default: false,
          dni: "",
          taxNumber: "",
          id: Date.now(),
        },
      ],
    }));
  };
  const [selectedBillIndex, setSelectedBillIndex] = useState(null);
  const [currentBill, setCurrentBill] = useState({
    address: "",
    population: "",
    province: "",
    zipCode: "",
    country: "",
    default: false,
    dni: "",
    taxNumber: "",
  });

  const handleDeleteBillingDetail = (id) => {
    setContactData((prev) => {
      const updatedInfoBill = prev.infoBill.filter((bill) => bill.id !== id);
      return { ...prev, infoBill: updatedInfoBill };
    });

    if (selectedBillIndex === id) {
      setSelectedBillIndex(null);
      setInputsEditing((prev) => ({ ...prev, info: false }));
    }
  };

  const handleEditBillingDetail = (id) => {
    const selectedBill = contactData.infoBill.find((bill) => bill.id === id);

    if (selectedBill) {
      setSelectedBillIndex(id);
      setCurrentBill({ ...selectedBill });
      setInputsEditing((prev) => ({ ...prev, info: true }));
    } else {
      console.warn(`No se encontró infoBill con id: ${id}`);
    }
  };

  const handleBillingDetailChange = (field, value, index, id) => {
    console.log("handleBillingDetailChange");
    console.log("field", field);
    console.log("value", value);
    console.log("index", index);
    console.log("id", id);

    setCurrentBill((prev) => {
      const updatedBill = { ...prev, [field]: value };

      if (field === "default" && value) {
        setContactData((prevData) => ({
          ...prevData,
          infoBill: prevData.infoBill.map((bill) =>
            bill.id === id
              ? { ...bill, default: true }
              : { ...bill, default: false }
          ),
        }));
      }

      return updatedBill;
    });
  };

  const handleSaveBillingDetail = () => {

    if (selectedBillIndex !== null) {
      setContactData((prev) => {
        const updatedInfoBill = prev.infoBill.map((bill) =>
          bill.id === selectedBillIndex ? { ...currentBill } : bill
        );
        return { ...prev, infoBill: updatedInfoBill };
      });

      setInputsEditing((prev) => ({ ...prev, info: false }));
      setSelectedBillIndex(null);
    }
  };


  const handleChangePhoneNumbers = async (id, field, value) => {
    const updatedNumbers = [...contactData.companyPhoneNumber];
    if (field === "default") {
      if (value === true) {
        updatedNumbers.forEach((phone, index) => {
          if (phone.id === id) {
            updatedNumbers[updatedNumbers.findIndex((phone) => phone.id === id)] = { ...phone, default: value };
          } else {
            updatedNumbers[index] = { ...phone, default: false };
          }
        });
      } else {
        let target = updatedNumbers.find((phone) => phone.id === id);
        if (target) {
          target = { ...target, default: false };
          updatedNumbers[updatedNumbers.findIndex((phone) => phone.id === id)] = target;
        }
      }
      setOrderPhoneNumbers(true);
    } else {
      let target = updatedNumbers.find((phone) => phone.id === id);
      if (target) {
        target = { ...target, [field]: value };
        updatedNumbers[updatedNumbers.findIndex((phone) => phone.id === id)] = target;
      }
      else {
        target = { id, [field]: value };
        updatedNumbers.push(target);
      }
    }
    handleContactData("companyPhoneNumber", updatedNumbers);

  };



  const addPhoneNumber = (e) => {
    e.stopPropagation()
    handleContactData("companyPhoneNumber", [
      ...contactData.companyPhoneNumber,
      { number: "", id: Date.now() },
    ]);
  };

  const removePhoneNumber = (index) => {
    const updatedNumbers = contactData.companyPhoneNumber.filter(
      (_, i) => i !== index
    );
    handleContactData("companyPhoneNumber", updatedNumbers);
  };
  const [orderPhoneNumbers, setOrderPhoneNumbers] = useState(false);
  const [currentPayMethod, setCurrentPayMethod] = useState({
    bank: "",
    accountNumber: "",
    swift: "",
    routingNumber: "",
    currency: "",
    default: false,
  });
  const [editingIndexPayMethod, setEditingIndexPayMethod] = useState(null);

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
  };
  const handlePayMethodChange = (field, value) => {
    setCurrentPayMethod((prev) => {
      const updatedPayMethod = { ...prev, [field]: value };

      if (field === "default" && value) {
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

  const searchInputRef = useRef(null);

  useFocusShortcut(searchInputRef, "k");

  useCloseOnEsc(handleCloseNewContact);
  const handleDelete = async () => {
    if(typeContainer === "popup"){
      dispatch(setShowModal({modal: "deleteChats", variant: "simple", type: "contactForPopup", selectedOption: {tableId: contactData.tableId, rowId: contactData._id}}))
    }else{
    setShowDeleteContact(true)
    }
  };

  const handleDeleteContact = async () => {
    setShowDeleteContact(false)
    try {
      await dispatch(deleteRowTable({ tableId: contactData.tableId, rowId: contactData._id }))

      for (const table of contactData.tablesSelected) {
        await dispatch(getTableDataFiltered({
          tableId: table.id,
        }));
      }

      // await dispatch(getTableDataFiltered({
      //   tableId: contactData.tableId,
      // }));
      handleCloseNewContact();
    } catch (error) {
      console.error("Error eliminando assets:", error);
    }
  }

  useEffect(() => {
    setContactData((prev) => ({
      ...prev,
      selectedtags: selectedTags,
      tags: tags,
    }));
  }, [selectedTags, tags]);

  useEffect(() => {
    if (!inputsEditing.phone && orderPhoneNumbers) {
      const orderedPhones = [...contactData.companyPhoneNumber].sort(
        (a, b) => (b.default === true ? 1 : 0) - (a.default === true ? 1 : 0)
      );
      handleContactData("companyPhoneNumber", orderedPhones);
      setOrderPhoneNumbers(false);
    }
  }, [inputsEditing.phone]);


  const [widthScreen, setWidthScreen] = useState(window.innerWidth - 200);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setWidthScreen(window.innerWidth - 200);
      else if (window.innerWidth <= 768) setWidthScreen(window.innerWidth)
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [copyClipboard, setCopyclipboard] = useState(false)
  const [editingFileTitle, setEditingFileTitle] = useState(false)
  const inputTitleFile = useRef(null)

  useEffect(() => {
    if (editingFileTitle && inputTitleFile.current) {
      inputTitleFile.current.focus();
    }
  }, [editingFileTitle]);


  const handleBtnsActions = (type, individual) => {
    if (!contactData) return;
    const { companyPhoneNumber, webSite, companyEmail } = contactData;

    switch (type) {
      case 'clipboard':
        if(typeContainer === "popup") {
          navigator.clipboard.writeText(window.location.href.replace("/tables", "/contacts/" + contactData._id))
        }else{
        navigator.clipboard.writeText(window.location.href)
          .then(() => console.log('URL copiada al portapapeles'))
          .catch((err) => console.error('Error al copiar al portapapeles:', err));
        setCopyclipboard(true)
        setTimeout(() => {
          setCopyclipboard(false)
        }, 5000);
        }
        break;

      case 'callPhoneNumber':
        if (companyPhoneNumber?.length > 0) {
          const { code, number } = individual ? individual : companyPhoneNumber[0];
          window.location.href = `tel:${code}${number}`;
        }
        break;

      case 'website':
        if (webSite && typeof webSite === "string") {
          const formattedWebsite = webSite.startsWith('http://') || webSite.startsWith('https://')
            ? webSite
            : `https://${webSite}`;
          window.open(formattedWebsite, '_blank');
        } else if (webSite && typeof webSite === "object") {
          const formattedWebsite = individual[0].startsWith('http://') || individual[0].startsWith('https://')
            ? individual[0]
            : `https://${individual[0]}`;
          window.open(formattedWebsite, '_blank');
        }
        break;

      case 'email':
        if (companyEmail) {
          window.location.href = `mailto:${companyEmail}`;
        }
        break;

      case "inputFileTitle":
        setEditingFileTitle((prev) => !prev)
        break;
      default:
        console.warn('Tipo de acción no reconocido:', type);
    }

  };




  const [localCategory, setLocalCategory] = useState(false)

  const fnCategoryFind = async () => {
    const { payload } = await dispatch(getVariable({ type: 'category' }))
    if (payload?.data[0]?.contacts?.length > 0) { }
    else {
      dispatch(
        createVariable({
          variableData: {
            title: "category",
            type: "category",
            contacts: [
              "other",
              "contact",
              "company",
              "worker",
              "client",
              "supplier",
            ],
          },
        })
      );
    }
  }
  useEffect(() => {
    if (!localCategory) {
      fnCategoryFind()
      setLocalCategory(true)
    }
  }, [])


  const handleCategory = () => {
    const fn = async () => {
      if (inputValue?.trim()) {
        let { payload } = await dispatch(getVariable({ type: 'category' }))
        if (payload?.data[0]?.contacts?.length > 0) {
          if (payload?.data[0]?.contacts?.find(cat => cat == inputValue)) {
            let newCategory = payload?.data[0]?.contacts?.filter(cat => cat != inputValue)
            await dispatch(createVariable({ variableData: { title: "category", type: "category", contacts: newCategory } }))
          } else {
            await dispatch(createVariable({ variableData: { title: "category", type: "category", contacts: [...category.contacts, inputValue] } }))
          }
          await dispatch(getVariable({ type: 'category' }))
          setContactData((prev) => ({ ...prev, type: inputValue, }));

          const scrollToEnd = (el) => {
            el.scrollLeft = el.scrollWidth;
          }

          const contenedor = document.getElementById('typeContact');
          scrollToEnd(contenedor);
        }
      }
    }


    fn()
    setInputValue(null)
    setShowInput(false);
  }


  const handleDeleteCategory = (category) => {
    const fn = async () => {
      let { payload } = await dispatch(getVariable({ type: 'category' }))
      if (payload?.data[0]?.contacts?.length > 0) {
        let newCategory = payload?.data[0]?.contacts?.filter(cat => cat != category)
        await dispatch(createVariable({ variableData: { title: "category", type: "category", contacts: newCategory } }))
      }
      await dispatch(getVariable({ type: 'category' }))
    }
    fn()
  }

  useEffect(() => {
    if (contactData?.companyPhoneNumber?.length > 0) {
      setCurrentPhone(contactData.companyPhoneNumber.find((phone) => phone.default === true))
    }
  }, [contactData?.companyPhoneNumber])


  useEffect(() => {
    if (contactData?.tablesSelected?.length > 0 && tableSelected?.length === 0) {
      setTableSelected(contactData?.tablesSelected)
    }else if (contactData?.tablesSelected?.length > 0 && currentSidebarTable && currentSidebarTable.tableId === contactData.tableId && currentSidebarTable.rowId === contactData._id) {
      setTableSelected(contactData?.tablesSelected)
      dispatch(setCurrentSidebarTable(null))
    }
  }, [contactData])

  const handleOptionClickCreateTable = () => {
    dispatch(setShowModal('newTable'))
    setShowPopupNewTable(true)
  }


  useEffect(() => {
    if(showModal?.id == contactData?._id) {
      setContactData((prev) => ({
        ...prev,
        selectedtags: globalSelectedTags,
        tags: globalTags,
      }))

      dispatch(updateTableData({ tableId: contactData.tableId, data: {...contactData, selectedtags: globalSelectedTags, tags: globalTags} }))
      if(showModal?.type == '') {
        dispatch(setShowModal({type: 'cleanTags'}))
        dispatch(setGlobalSelectedTags([]))
        dispatch(setGlobalTags([]))
      }
    }
  }, [globalTags, globalSelectedTags])

  useEffect(() => {
    if(closeTableSidebar == contactData._id) {
      dispatch(setCloseTableSidebar(false))
      handleCloseNewContact()
    }
  }, [closeTableSidebar])

  useEffect(() => {
    if (reloadVariable == contactData._id) {
      setContactData((prev) => ({
        ...prev,
        ...tableDataMap[tableId]?.find(tab => tab._id === contactData._id)
      }))
      setReloadVariable && setReloadVariable(false)
    }
  }, [reloadVariable])

  useEffect(() => {
    if(isGlobalTables && customTableDataMap?.length > 0 && tableSelected?.length === 0){
      const table = customTableDataMap.find(tab => tab?.id == tableId)
    setContactData((prev) => ({
      ...prev,
      tablesSelected: [table],
    }))
    setTableSelected([table])
    }
  }, [customTableDataMap])


  return (
    <div className={type !== "popup" && styles.overlay} style={{ zIndex: showPopupNewTable && 2, ...customStyleOverlay }} >
      <div className={type !== "popup" && styles.bg} onClick={() => { type !== "popup" && handleCloseNewContact() }}></div>
      <div className={type !== "popup" && styles.newContactContainer} style={customStyleNewContactContainer}>
        <ModalTemplate
          actionSave={handleCreateContact}
          onClick={handleCloseNewContact}
          text={t("contact")}
          isAnimating={isAnimating}
          newContact={newContactProp}
          selectedContact={contact}
          reverseMobile={true}
          setShowNewBill={setShowNewBill}
          type={type}
          customStyleModalTemplateHeader={customStyleModalTemplateHeader}
          customStyleContentContainer={customStyleContentContainer}
          customStyleButtonHeader={customStyleButtonHeader}
          customStyleModalTemplate={customStyleModalTemplate}
          contactId={contactId ? contactId : contactData?._id}
          fnContact={fnContact}
          father={'contact'}
          setShowPopupNewContact={setShowPopupNewContact}
          tableId={tableId}
          tagsAndSelectedTags={{tags: contactData.tags, selectedtags: contactData.selectedtags}}
        >
          <div className={styles.popupNewContaier} style={customStylePopupNewContaier}>
            <div className={styles.leftSide} style={customStyleLeftSide}>
              <NavigationPopups
                type={"contact"}
                setParameters={setContactData}
                parameters={contactData.parameters}
                newContact={newContactProp}
                handleDelete={handleDelete}
                text={t("contact")}
                showCreateParameter={showCreateParameter}
                setShowCreateParameter={setShowCreateParameter}
                data={contactData}
                setData={setContactData}
                setImage={handleContactData}
                handleBtnsActions={handleBtnsActions}
                setShowAddTags={setShowAddTags}
                showAddTags={showAddTags}
                copyClipboard={copyClipboard}
                setSelectedTags={setSelectedTags}
                typeContainer={type}
                father={'contact'}
                customStyleNavigationPopupsContainer={customStyleNavigationPopupsContainer}
                parametersRef={parametersRef}
                billingRef={billingRef}
                contactRef={contactRef}
                documentsAssociatedRef={documentsAssociatedRef}
                contactId={contactId ? contactId : contact?._id}
                setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
                tableType={tableType}
                contactTableId={contactTableId ? contactTableId : contactData.tableId ? contactData.tableId : tableId}
                saveParameter={saveParameter}
                canCreateTables={canCreateTables}
                canDeleteTables={canDeleteTables}
                setCurrentLocalParameter={setCurrentLocalParameter}
                setCurrentParameter={setCurrentParameter}

              />
            </div>
            <div className={`${styles.containerNewContactForm} ${type === "popup" && styles.containerNewContactFormPopup}`} style={{ width: type !== "popup" && `${widthScreen}px`, pointerEvents: "auto" }}>
              <form
                className={styles.newContactForm}
                id="scrollContainerContact"
              >

                {type !== "popup" &&
                  <div className={styles.contactinfo} style={customStyleContactinfo}>

                  </div>
                }

                <div ref={contactRef} style={customStyleSectionContact} className={`${styles.sectionContact} ${type === "popup" && styles.contactIdentificationPopup}`}>

                  <h5 id="contactIdentification" className={styles.contactIdentificationTitle}>
                    {t("contactIdentification")} {type !== "popup" && <ContactIdentification />}
                  </h5>

                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.label}>
                      <div className={styles.row}>
                          <EditableInput
                            label={t("fullName")}
                            nameInput={"nombre"}
                            customInput={{fontSize: type !== "popup" ? "14px" : "12px"}}
                            customLabel={{fontSize: type !== "popup" ? "14px" : "12px"}}
                            placeholder={
                              contactData.name || t("juanjo")
                            }
                            placeholderSpan={contactData.name || t("juanjo")}
                            isEditing={inputsEditing.name}
                            value={contactData.name}

                            inputVisible={true}
                            onSave={(e) => {
                              handleContactData("name", e.newValue);
                            }}
                            onClick={() =>
                              setInputsEditing((prev) => ({
                                ...prev,
                                name: !prev.name,
                              }))
                            }
                            newFormat={true}
                            showEditButton={canCreateTables}
                          ></EditableInput>
                        

                        <EditableInput
                          label={t("category")}
                          nameInput={"category"}
                          placeholder={contactData?.category || t("other")}
                          placeholderSpan={contactData?.category || t("other")}
                          customInput={{fontSize: type !== "popup" ? "14px" : "12px"}}
                          customLabel={{fontSize: type !== "popup" ? "14px" : "12px"}}
                          isEditing={inputsEditing.category}
                          value={contactData?.category}
                          showEditButton={canCreateTables}
                          onSave={(e) => {
                            handleContactData("category", e.newValue);
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              category: !prev.category,
                            }))
                          }
                          newFormat={true}
                          inputVisible={true}
                        ></EditableInput>
                      </div>
                    </div>

                    <EditableInput
                      label={t("email")}
                      nameInput={"email"}
                      customInput={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      customLabel={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      inputVisible={true}
                      placeholder={
                        (contactData.companyEmail && typeof contactData.companyEmail === 'object' ? contactData.companyEmail[0].email : contactData.companyEmail) || t("juanjo@gmail.com")
                      }
                      placeholderSpan={(contactData.companyEmail && typeof contactData.companyEmail === 'object' ? contactData.companyEmail[0].email : contactData.companyEmail) || t("juanjo@gmail.com")}
                      isEditing={inputsEditing.email}
                      value={typeof contactData.companyEmail === 'object' ? contactData.companyEmail[0].email : contactData.companyEmail}
                      onSave={(e) => {
                        handleContactData("companyEmail", e.newValue);
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          email: !prev.email,
                        }))
                      }
                      newFormat={true}
                      containerType={type}
                      showEditButton={canCreateTables}
                    />

                    {type === 'popup' ?
                      <div
                        className={styles.phoneNumber}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                        }}
                      >
                        <div className={styles.headerPhoneNumerPopup}>
                          {" "}
                          <div className={styles.headerPhoneNumerPopupLeft}>
                            <div className={styles.headerPhoneNumerPopupLeftFirstLine}>
                             
                                <span>{t("phone")}</span>
                              
                            </div>

                            <div className={styles.headerPhoneNumerPopupLeftSecondLine}>

                              <div className={styles.unknown}><p>{t("unknow")}</p></div>
                              <Pencil width={14} height={14} onClick={() =>
                                setInputsEditing((prev) => ({
                                  ...prev,
                                  phone: !prev.phone,
                                }))} />
                            </div>
                          </div>
                          <div className={styles.buttonPhoneContainer} >
                            <ButtonDiferentContentScreen
                              threshold={768}
                              smallContent={<AddBlack />}
                              largeContent={
                                <>
                                  <p>
                                    {t("addNumberPhone")}
                                  </p>

                                </>
                              }
                              buttonProps={{
                                type: "white",
                                action: (e) => addPhoneNumber(e),
                                headerStyle: { borderRadius: "999px", padding: "10px, 4px" },
                              }}
                            />
                          </div>
                        </div>
                        <div
                          className={
                            contactData?.companyPhoneNumber?.length >= 1
                              ? styles.phoneContainer
                              : styles.phoneContainerUnknown
                          }
                        >
                          {contactData?.companyPhoneNumber?.length >= 1 ? (
                            contactData.companyPhoneNumber.map((phone, index) => (
                              <>
                                <div key={index} className={styles.phoneRow}>

                                  <CustomDropdown
                                    typeContent={type}
                                    generalStyleFilterSort={{
                                      padding: "3px 0px 3px 0px",
                                      margin: "0px", height: "max-content", minWidth: "115px", color: "#717171", gap: "3px"
                                    }}
                                    editable={inputsEditing.phone}
                                    setSelectedOption={(option) => {
                                      handleChangePhoneNumbers(
                                        phone.id,
                                        "code",
                                        option
                                      );
                                    }}
                                    customStyles={styles.FlagsDropdown}
                                    options={options}
                                    selectedOption={contactData?.companyPhoneNumber[index]?.code || t("selectCountry")}
                                  />

                                  <input
                                    type="number"
                                    disabled={!inputsEditing.phone}
                                    placeholder={"000 000 000"}
                                    className={styles.inputPhonePopup}
                                    style={{ padding: "3px 1px", margin: "0px", }}
                                    value={phone.number || ""}
                                    onChange={(e) =>
                                      handleChangePhoneNumbers(
                                        phone.id,
                                        "number",
                                        e.target.value
                                      )
                                    }
                                  />
                                  <div className={styles.deleteIconContainer}>
                                    <DeleteIcon onClick={() => removePhoneNumber(index)} />
                                  </div>
                                </div>
                                <div
                                  className={styles.defaultPhoneNumber}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                >
                                  <input
                                    type="checkbox"
                                    disabled={!inputsEditing.phone}
                                    checked={phone.default || false}
                                    onChange={(e) =>
                                      handleChangePhoneNumbers(
                                        phone.id,
                                        "default",
                                        e.target.checked
                                      )
                                    }
                                  />
                                  <span style={{ fontSize: "12px" }}>
                                    {t("defaultPhoneNumber")}
                                  </span>
                                </div>
                              </>
                            ))
                          ) : (
                            ""
                          )}
                        </div>
                      </div>

                      :
                      <div

                        className={styles.phoneNumber}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                        }}
                      >
                        <div className={styles.headerPhoneNumer} style={customStyleColumnDirection}>
                          {" "}
                          <p>
                            <strong>{t("phone")}</strong>
                          </p>
                          <div className={styles.buttonPhoneContainer} style={customStyleColumnDirection}>
                            <ButtonDiferentContentScreen
                              threshold={768}
                              smallContent={<AddBlack />}
                              largeContent={
                                <>

                                  {t("addNumberPhone")}
                                </>
                              }
                              buttonProps={{
                                type: "white",
                                action: (e) => addPhoneNumber(e),
                                headerStyle: { borderRadius: "999px" },
                              }}
                            />

                          </div>
                        </div>
                        <div
                          className={
                            contactData?.companyPhoneNumber?.length >= 1
                              ? styles.phoneContainer
                              : styles.phoneContainerUnknown
                          }
                        >
                          {contactData?.companyPhoneNumber?.length >= 1 &&
                            <div className={styles.unknownContainer}>{currentPhone ? `${currentPhone.code} ${currentPhone.number}` : t("unknown")} <Pencil width={14} height={14} onClick={() =>
                              setInputsEditing((prev) => ({
                                ...prev,
                                phone: !prev.phone,
                              }))} />
                            </div>
                          }
                          {contactData?.companyPhoneNumber?.length >= 1 ? (
                            contactData.companyPhoneNumber.map((phone, index) => (
                              <>
                                <div key={index} className={styles.phoneRow}>
                                  <FlagPhoneDropdown
                                    options={phone.code}
                                    setSelectedOptionProp={(option) => {
                                      handleChangePhoneNumbers(
                                        phone.id,
                                        "code",
                                        option
                                      );
                                    }}
                                    editing={inputsEditing.phone}
                                  />
                                  <a
                                    href={`tel:${phone.code || ""}${phone.number || ""}`}
                                    style={{ cursor: "pointer" }}
                                  >

                                  </a>
                                  <input
                                    type="number"
                                    disabled={!inputsEditing.phone}
                                    placeholder={t("000 000 000")}
                                    className={styles.inputEdit}
                                    value={phone.number || ""}
                                    onChange={(e) =>
                                      handleChangePhoneNumbers(
                                        phone.id,
                                        "number",
                                        e.target.value
                                      )
                                    }
                                  />
                                  <DeleteButton
                                    action={() => removePhoneNumber(index)}
                                  />
                                </div>
                                <div
                                  className={styles.defaultPhoneNumber}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                >
                                  <input
                                    type="checkbox"
                                    disabled={!inputsEditing.phone}
                                    checked={phone.default || false}
                                    onChange={(e) =>
                                      handleChangePhoneNumbers(
                                        phone.id,
                                        "default",
                                        e.target.checked
                                      )
                                    }
                                  />
                                  {t("defaultPhoneNumber")}
                                </div>
                              </>
                            ))
                          ) : (
                            <div className={styles.unknown}>{t("unknow")}</div>
                          )}
                        </div>
                      </div>}

                    <EditableInput
                      label={t("corporativeWebsite")}
                      nameInput={"web"}
                      customInput={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      customLabel={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      placeholder={
                        contactData.webSite || t("www.web.com")
                      }
                      placeholderSpan={t("www.web.com")}
                      isEditing={inputsEditing.web}
                      value={typeof contactData.webSite === "string" ? contactData.webSite : contactData.webSite[0]}
                      inputVisible={true}
                      onSave={(e) => {
                          handleContactData("webSite", e.newValue);
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          web: !prev.web,
                        }))
                      }
                      newFormat={true}
                      containerType={type}
                    />

                    <EditableInput
                      label={t("identityDocument")}
                      nameInput={"DNI"}
                      inputVisible={true}
                      customInput={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      customLabel={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      placeholderSpan={t("identityNumber")}
                      placeholder={
                        contactData.dni || t("78128218A")
                      }
                      isEditing={inputsEditing.dni}
                      value={contactData.dni}
                      onSave={(e) => {
                        handleContactData("dni", e.newValue);
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          dni: !prev.dni,
                        }))
                      }
                      newFormat={true}
                      containerType={type}
                    />

                    <EditableInput
                      label={t("taxNumber")}
                      nameInput={"taxNumber"}
                      customInput={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      customLabel={{fontSize: type !== "popup" ? "14px" : "12px"}}
                      placeholder={contactData.taxNumber || t("A28937")}
                      inputVisible={true}
                      placeholderSpan={t("CIFOthers")}
                      isEditing={inputsEditing.taxNumber}
                      value={contactData.taxNumber}
                      onSave={(e) => {
                        handleContactData("taxNumber", e.newValue);
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          taxNumber: !prev.taxNumber,
                        }))
                      }
                      newFormat={true}
                      containerType={type}
                    />

                    <div className={styles.label}>
                      <h5 className={`${styles.titleH5} ${styles.titleH5Margin} ${type === "popup" ? styles.titleH5MarginPopup : ""}`}>{t("tables")}</h5>
                      <div className={styles.tableSelectedMain}>
                        {tableSelected?.length > 0 && tableSelected?.map(tab => (
                          <div key={tab.id} className={styles.tableSelectedContainer}>
                            <div className={styles.tableSelectedContainerIcon}>
                              {typeIcons[tab.type]}
                            </div>
                            <div>
                              <span>{tab.name}</span>
                            </div>
                            <button onClick={() => handleDeleteTable(tab.id)} >
                              x
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className={styles.customDropdownContainer}>
                        <CustomDropdown
                          height="25px"
                          options={customTableDataMap.filter(tab => tab?.type == "contacts")}
                          selectedOption={dropdownTable || t("selectTable")}
                          setSelectedOption={setDropdownTable}
                          handleOptionClickTable={handleOptionClickTable}
                          handleOptionClickCreateTable={handleOptionClickCreateTable}
                          editable={canCreateTables}
                          father={"nameAndId"}
                          search={true}
                          colorForTypes={colorForTypes}
                          tableSelected={tableSelected?.length > 0 ? tableSelected.map(tab => tab.id) : []}
                          placeholder={t("selectTable")}
                          customSelectedOption={{
                            color: "#676767",
                          }}
                          customStylesOptions={{
                            backgroundColor: "white",
                          }}
                          textStyles={{
                            fontSize: "12px",
                            color: "#676767",
                          }}
                          arrowSizeCustom={12}
                          arrowColorCustom={"#676767"}
                          stateStripe={false}
                          typeIcons={typeIcons}
                        />
                      </div>
                      <span className={styles.selectAtLeastOneTable}>{t("selectAtLeastOneTable")}</span>
                    </div>
                  </div>
                </div>
                {type === 'popup' ?

                  <div ref={billingRef} style={customStyleSectionContact} className={styles.sectionContactPopup}>
                    <h5 id="billingDetails">{t("billingDetails")}</h5>
                    <div className={styles.infoLabel}>
                      <div>
                        <div className={styles.detailsBill} style={{ marginBottom: "5px" }} >
                          <p>
                           {t("address")}
                          </p>
                          <div className={styles.optionsDetailsBill} style={customStyleColumnDirection}>
                            <ButtonDiferentContentScreen
                              threshold={768}
                              smallContent={<AddBlack />}
                              largeContent={
                                <>
                                  <AddBlack />
                                  {t("addAddress")}
                                </>
                              }
                              buttonProps={{
                                type: "white",
                                action: (e) => handleAddBillingDetail(e),
                                headerStyle: { borderRadius: "999px", fontSize: "12px", padding: "0px, 0px" },
                              }}
                            />

                          </div>
                        </div>

                        <div className={styles.infoBill}>
                          {contactData?.infoBill?.length > 0 ? (
                            [...contactData.infoBill]
                              .sort(
                                (a, b) =>
                                  (b.default === true) - (a.default === true)
                              )
                              .map((bill, index) => (
                                <div className={styles.billingDetailsContainer}>
                                  {" "}
                                  <div
                                    key={index}
                                    className={styles.infoBillContainer}
                                    style={{ flexDirection: "row" }}
                                  >
                                    <div className={styles.info}>
                                      <p>
                                        {/* <CheckCircleBlack /> */}
                                        {" "}
                                        {bill.default && <BlackCheckboxIcon />}
                                        <span>
                                          {" "}
                                          {bill.address || t("address")},
                                        </span>
                                        <span>
                                          {" "}
                                          {bill.population || t("population")},
                                        </span>
                                        <span>
                                          {" "}
                                          {bill.zipCode || t("initialsZipCode")}
                                        </span>
                                      </p>

                                    </div>
                                    <div
                                      onClick={() => {
                                        selectedBillIndex === bill.id
                                          ? handleSaveBillingDetail()
                                          : handleEditBillingDetail(bill.id);
                                      }}
                                      className={styles.editPencilContainer}
                                    >
                                      <Pencil />
                                    </div>
                                    <div className={styles.deleteIconContainer}>
                                      <DeleteIcon onClick={() => handleDeleteBillingDetail(currentBill.id)} />
                                    </div>
                                  </div>
                                  {selectedBillIndex === bill.id && (
                                  <div style={{ display: "flex", justifyContent: "end" }}>
                                    <Button headerStyle={{ fontSize: "12px" }} type="green" action={handleSaveBillingDetail}>
                                      {t("save")}
                                    </Button>
                                  </div>
                                  )}
                                  {selectedBillIndex === bill.id && (
                                    <>
                                      <DetailsBillInputs
                                        compressed={true}
                                        typeContainer={type}
                                        address={currentBill.address || ""}
                                        population={currentBill.population || ""}
                                        province={currentBill.province || ""}
                                        zipCode={currentBill.zipCode || ""}
                                        country={currentBill.country || ""}
                                        defaultInput={currentBill.default}
                                        selectedBillIndex={index}
                                        selectedBillId={currentBill.id}
                                        showCheckboxDefault={true}
                                        handleChange={(key, value) =>
                                          handleBillingDetailChange(
                                            key,
                                            value,
                                            index,
                                            currentBill.id
                                          )
                                        }
                                        showCheckbox={true}
                                      />
                                    </>
                                  )}
                                </div>

                              ))
                          ) : (
                            <span>{t("noBillingDetails")}</span>
                          )}
                        </div>

                        <div >
                          <Button headerStyle={{ fontSize: "14px", margin: "15px 0px 0 170px"  }} type="green" action={() => {
                                          setContactData((prev) => {
                                            const updatedPayMethods = [
                                              ...prev.paymethod,
                                            ];
                                            updatedPayMethods[
                                              editingIndexPayMethod
                                            ] = currentPayMethod;
                                            return {
                                              ...prev,
                                              paymethod: updatedPayMethods,
                                            };
                                          });

                                          setEditingIndexPayMethod(null);
                                          setCurrentPayMethod({
                                            bank: "",
                                            accountNumber: "",
                                            swift: "",
                                            routingNumber: "",
                                            currency: "",
                                            default: false,
                                          });
                                        
                                      }}>
                            {t("save")}
                          </Button>
                                   </div>
                       
                      </div>

                      <div>
                        <div className={styles.payMethodInfoBill}>
                          <div className={styles.detailsBill} >
                            <p>{t("payMethod")}</p>
                            <div className={styles.optionsDetailsBill}>
                              <ButtonDiferentContentScreen
                                threshold={768}
                                smallContent={<AddBlack />}
                                largeContent={
                                  <>
                                    <div className={ type === "popup" ? styles.AddBlackIcon : ""}>
                                    <AddBlack />
                                    </div>
                                    {t("addPayMethod")}
                                  </>
                                }
                                buttonProps={{
                                  type: "white",
                                  action: (e) => addPayMethod(e),
                                  headerStyle: { borderRadius: "8px", fontSize: "12px", padding: "0px, 0px" },
                                }}
                              />

                            </div>
                          </div>

                          {Array.isArray(contactData.paymethod) &&
                            [...contactData.paymethod]
                              .sort(
                                (a, b) =>
                                  (b.default === true) - (a.default === true)
                              )
                              .map((method, index) => (
                                <div
                                  key={index}
                                  className={styles.infoBillContainer}
                                >
                                  <div className={styles.info}>
                                    <p className={styles.infoPayMethod} style={{ width: "150px", overflow: "hidden", textOverflow: "ellipsis" }}>
                                      {method.default && <div> <BlackCheckboxIcon /></div>}
                                      <div>
                                        {/* {index == 0 && <BlackCheckboxIcon />} */}
                                      </div>
                                      <span>{method.bank || t("bank")}, </span>
                                      <span style={{ whiteSpace: "nowrap" }}>
                                        {method.accountNumber ||
                                          t("accountNumber")}
                                        ,{" "}
                                      </span>
                                      <span>
                                        {" "}
                                        {method.swift || t("swiftBic")},{" "}
                                      </span>
                                      <span>
                                        {method.routingNumber ||
                                          t("routingNumber")}
                                        ,{" "}
                                      </span>
                                      <span>
                                        {" "}
                                        {method.currency || t("currency")}
                                      </span>
                                    </p>
                                    <div
                                      onClick={() => {
                                        if (editingIndexPayMethod === index) {
                                          setContactData((prev) => {
                                            const updatedPayMethods = [
                                              ...prev.paymethod,
                                            ];
                                            updatedPayMethods[
                                              editingIndexPayMethod
                                            ] = currentPayMethod;
                                            return {
                                              ...prev,
                                              paymethod: updatedPayMethods,
                                            };
                                          });

                                          setEditingIndexPayMethod(null);
                                          setCurrentPayMethod({
                                            bank: "",
                                            accountNumber: "",
                                            swift: "",
                                            routingNumber: "",
                                            currency: "",
                                            default: false,
                                          });
                                        } else {
                                          setCurrentPayMethod(method);
                                          setEditingIndexPayMethod(index);
                                        }
                                      }}
                                      className={styles.editPencilContainer}
                                    >
                                      <Pencil />
                                    </div>
                                    <DeleteButton />
                                    
                                  </div>

                                  {editingIndexPayMethod == index && (
                                    <PayMethod
                                      containerType={type}
                                      method={currentPayMethod}
                                      onChange={handlePayMethodChange}
                                    />
                                  )}
                                </div>
                              ))}
                        </div>
                      </div>
                    </div>
                  </div>


                  :

                  <div ref={billingRef} style={customStyleSectionContact} className={styles.sectionContact}>
                    <div className={styles.billingDetailsHeaderContainer}>
                      <h5 id="billingDetails">{t("billingDetails")}</h5> <BillingDetailIcon />
                    </div>
                    <div className={styles.infoLabel}>
                      <div>
                        <div className={styles.detailsBill} style={customStyleColumnDirection}>
                          <p>
                            <strong>{t("address")}</strong>
                          </p>
                          <div className={styles.optionsDetailsBill} style={customStyleColumnDirection}>
                            <ButtonDiferentContentScreen
                              threshold={768}
                              smallContent={<AddBlack />}
                              largeContent={
                                <>
                                  <AddBlack />
                                  {t("addAddress")}
                                </>
                              }
                              buttonProps={{
                                type: "white",
                                action: (e) => handleAddBillingDetail(e),
                                headerStyle: { borderRadius: "999px" },
                              }}
                            />

                            <Button type="green" action={handleSaveBillingDetail}>
                              {t("accept")}
                            </Button>
                          </div>
                        </div>
                        <div className={styles.infoBill}>
                          {contactData?.infoBill?.length > 0 ? (
                            [...contactData.infoBill]
                              .sort(
                                (a, b) =>
                                  (b.default === true) - (a.default === true)
                              )
                              .map((bill, index) => (
                                <div className={styles.billingDetailsContainer} >
                                  {" "}
                                  <div
                                    key={index}
                                    className={styles.infoBillContainer}
                                    style={{ flexDirection: "row" }}
                                  >
                                    <div className={styles.info}>
                                      <p>
                                        {" "}
                                        {bill.default && <BlackCheckboxIcon />}
                                        <span>
                                          {" "}
                                          {bill.address || t("address")},
                                        </span>
                                        <span>
                                          {" "}
                                          {bill.population || t("population")},
                                        </span>
                                        <span>
                                          {" "}
                                          {bill.province || t("province")},
                                        </span>
                                        <span>
                                          {" "}
                                          {bill.zipCode || t("zipCode")},
                                        </span>
                                        <span>
                                          {" "}
                                          {bill.country || t("country")}
                                        </span>
                                      </p>


                                    </div>
                                    <div
                                      onClick={() => {
                                        selectedBillIndex === bill.id
                                          ? handleSaveBillingDetail()
                                          : handleEditBillingDetail(bill.id);
                                      }}
                                      className={styles.editPencilContainer}
                                    >
                                      <Pencil />
                                    </div>
                                    <DeleteButton
                                      action={(e) => {
                                        e.stopPropagation();
                                        handleDeleteBillingDetail(currentBill.id)
                                      }
                                      }
                                    />
                                  </div>
                                  {selectedBillIndex === bill.id && (
                                    <>
                                      <DetailsBillInputs
                                        type="bill"
                                        address={currentBill.address || ""}
                                        population={currentBill.population || ""}
                                        province={currentBill.province || ""}
                                        zipCode={currentBill.zipCode || ""}
                                        country={currentBill.country || ""}
                                        defaultInput={currentBill.default}
                                        selectedBillIndex={index}
                                        selectedBillId={currentBill.id}
                                        handleChange={(key, value) =>
                                          handleBillingDetailChange(
                                            key,
                                            value,
                                            index,
                                            currentBill.id
                                          )
                                        }
                                        showCheckbox={true}
                                      />
                                    </>
                                  )}
                                </div>
                              ))
                          ) : (
                            <span className={styles.noBillingDetails}>{t("noBillingDetails")}</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <div className={styles.payMethodInfoBill}>
                          <div className={styles.detailsBill} style={customStyleColumnDirection}>
                            <p>{t("payMethod")}</p>
                            <div className={styles.optionsDetailsBill} style={customStyleColumnDirection}>
                              <ButtonDiferentContentScreen
                                threshold={768}
                                smallContent={<AddBlack />}
                                largeContent={
                                  <>
                                    <AddBlack />
                                    {t("addPayMethod")}
                                  </>
                                }
                                buttonProps={{
                                  type: "white",
                                  action: (e) => addPayMethod(e),
                                  headerStyle: { borderRadius: "999px" },
                                }}
                              />
                              <Button
                                action={() => {
                                  setContactData((prev) => {
                                    const updatedPayMethods = [...prev.paymethod];
                                    if (editingIndexPayMethod !== null) {
                                      updatedPayMethods[editingIndexPayMethod] =
                                        currentPayMethod;
                                    }
                                    return {
                                      ...prev,
                                      paymethod: updatedPayMethods,
                                    };
                                  });
                                  setEditingIndexPayMethod(null);
                                  setCurrentPayMethod({
                                    bank: "",
                                    accountNumber: "",
                                    swift: "",
                                    routingNumber: "",
                                    currency: "",
                                    default: false,
                                  });
                                }}
                              >
                                {t("save")}
                              </Button>
                            </div>
                          </div>

                          {Array.isArray(contactData.paymethod) &&
                            [...contactData.paymethod]
                              .sort(
                                (a, b) =>
                                  (b.default === true) - (a.default === true)
                              )
                              .map((method, index) => (
                                <div
                                  key={index}
                                  className={styles.infoBillContainer}
                                >
                                  <div className={styles.info}>
                                    <p className={styles.infoPayMethod}>
                                      {method.default && <BlackCheckboxIcon />}

                                      <span>{method.bank || t("bank")}, </span>
                                      <span>
                                        {method.accountNumber ||
                                          t("accountNumber")}
                                        ,{" "}
                                      </span>
                                      <span>
                                        {" "}
                                        {method.swift || t("swiftBic")},{" "}
                                      </span>
                                      <span>
                                        {method.routingNumber ||
                                          t("routingNumber")}
                                        ,{" "}
                                      </span>
                                      <span>
                                        {" "}
                                        {method.currency || t("currency")}
                                      </span>
                                    </p>
                                    <div
                                      onClick={() => {
                                        if (editingIndexPayMethod === index) {
                                          setContactData((prev) => {
                                            const updatedPayMethods = [
                                              ...prev.paymethod,
                                            ];
                                            updatedPayMethods[
                                              editingIndexPayMethod
                                            ] = currentPayMethod;
                                            return {
                                              ...prev,
                                              paymethod: updatedPayMethods,
                                            };
                                          });

                                          setEditingIndexPayMethod(null);
                                          setCurrentPayMethod({
                                            bank: "",
                                            accountNumber: "",
                                            swift: "",
                                            routingNumber: "",
                                            currency: "",
                                            default: false,
                                          });
                                        } else {
                                          setCurrentPayMethod(method);
                                          setEditingIndexPayMethod(index);
                                        }
                                      }}
                                      className={styles.editPencilContainer}
                                    >
                                      <Pencil />
                                    </div>
                                    <DeleteButton />
                                  </div>

                                  {editingIndexPayMethod == index && (
                                    <PayMethod
                                      method={currentPayMethod}
                                      onChange={handlePayMethodChange}
                                    />
                                  )}
                                </div>
                              ))}
                        </div>
                      </div>
                    </div>
                  </div>

                }

                {type !== "popup" && (
                <div ref={documentsAssociatedRef} className={styles.documentsAssociated} style={customStyleSectionContact}>
                  <div className={styles.headerRow}>
                    <h5 id="productsOrServicesRelated">{t("documentsAssociated")}</h5>
                    <div className={styles.headerContent}>
                      <input type="text" placeholder={t("productsOrServicesRelatedDescription")} />
                      <SearchIconWithIcon
                        searchTerm={searchTerm3}
                        setSearchTerm={setSearchTerm3}
                        placeholder={t("searchForAssetsRelated")}
                        ref={searchTermRef3}
                      />

                      {true && (
                        <Button headerStyle={{
                          borderRadius: "50px",
                        }} type="white" action={() => { }}>{t("addAssetRelated")}</Button>
                      )}
                    </div>
                  </div>
                  <div className={styles.searchContainer}>
                    <SearchIconWithIcon
                      searchTerm={searchTerm4}
                      setSearchTerm={setSearchTerm4}
                      slash={true}
                      ref={searchTermRef4}

                    />
                  </div>

                  <div className={styles.infoLabelIdentification}>

                    <DynamicTable
                      documentAssociated={true}
                      columns={[

                        { label: t("document"), key: "document" },
                        { label: t("contact"), key: "contact" },
                        { label: t('date'), key: "date" },
                        { label: t('category'), key: "category" },
                        { label: t('quantity'), key: "quantity" },
                        { label: t('generated'), key: "generated" },
                        { label: t('priceMax'), key: "priceMax" },
                        { label: t('priceMin'), key: "priceMin" },
                        { label: t('priceMedium'), key: "priceMedium" },
                        { label: t('tax'), key: "tax" },
                        { label: t('state'), key: "state" },


                      ]}
                      ref={dynamicTableRef2}
                      data={[
                        {
                          id: 1,
                          document: "T001",
                          contact: {
                            img: "img",
                            name: "Aythen",
                            email: "email",
                            address: "address",
                          },
                          date:
                            new Date("2025-01-01T00:00:00.000Z").toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" }),
                          category: "suplemento",
                          quantity: 1,
                          generated: "10%",
                          priceMax: 0.00,
                          priceMin: 0.00,
                          priceMedium: 0.00,
                          tax: 21,
                          state: "paid",
                        },
                        {
                          id: 2,
                          document: "T001",
                          contact: {
                            img: "",
                            name: "Aythen",
                            email: "email",
                            address: "address",
                          },
                          date: new Date("2025-01-01T00:00:00.000Z").toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" }),
                          category: "suplemento",
                          quantity: 1,
                          generated: "10%",
                          priceMax: 0.00,
                          priceMin: 0.00,
                          priceMedium: 0.00,
                          tax: "",
                          state: "accepted",
                        },
                      ]}
                      renderRow={renderRowdocumentsAssociated}
                    />
                  </div>
                </div>
                )}


              </form>
            </div>
          </div>
        </ModalTemplate>

        { typeContainer === "popup" && (
          <div className={styles.buttonSaveContainer} style={{bottom: typeContainer === "popup" ? `${Math.abs(globalIsAtBottom)}px`: ""}}>
           
          <Button headerStyle={{
            borderRadius: "8px",
            width: "90%"
          }} action={(e) => {
            handleCreateContact(e)
          }}> <SaveIcon />{t("save")}</Button>
          </div>
        )}

        {deleteCategory &&
          <DeleteChatAgents
            user={user}
            setDeleteChats={setDeleteCategory}
            handleDeleteCategory={handleDeleteCategory}
            deleteCategory={deleteCategory}
            type={'newContact'}
          />}

        {showDeleteContact &&
          <DeleteChatAgents
            user={user}
            setDeleteChats={setShowDeleteContact}
            handleDeleteCategory={handleDeleteContact}
            deleteCategory={showDeleteContact}
            setShowDeleteTableModal={setShowDeleteContact}
            type={'contact'}
            variant={'simple'}
          />}

        {showAddTags && (
          <NewTag
            setShowNewTagModal={setShowAddTags}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            setTags={setTags}
            tags={tags}
          />
        )}

        {showCreateParameter && (
          <CreateParameterPopup
            saveParameter={saveParameter}
            updateParameter={updateParameter}
            setShowCreateParameter={setShowCreateParameter}
            setState={setContactData}
            setLocationState={setLocationState}
            setTypeLocation={setTypeLocation}
            locationParameter={locationParameter}
            setLocationParameter={setLocationParameter}
            initialParameterType={currentLocalParameter?.type || null}
            setInitialParameterType={setInitialParameterType}
            setCurrentParameter={setCurrentLocalParameter}
            currentParameter={currentLocalParameter}
            data={contactData}
          />
        )}
      </div>
    </div>
  );
};

export default NewContact;
