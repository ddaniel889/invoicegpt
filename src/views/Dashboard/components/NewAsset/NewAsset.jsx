import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useRef, useState } from "react";
import styles from "./NewAsset.module.css";
import { ReactComponent as AcceptedIcon } from "../../assets/acceptedIcon.svg";
import { ReactComponent as IconAsset } from "../PanelTemplate/HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as IconContact } from "../PanelTemplate/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconFolder } from "../../assets/folderClosed.svg";
import { ReactComponent as IconTables } from "../../assets/tableDefaultIconGreen.svg";
import { ReactComponent as Lupa } from "../../assets/searchGray.svg"
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as StripePaidIcon } from "../../assets/stripePaidIcon.svg";
import { ReactComponent as SaveIcon } from "../../assets/saveIcon.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";
import ImageEmpty from "../../assets/ImageEmpty.svg";
import optionDots from "../../assets/optionDots.svg";
import { ParametersLabel } from "../ParametersLabel/ParametersLabel";
import AddDiscount from "../AddDiscount/AddDiscount";
import AddTax from "../AddTax/AddTax";
import Button from "../Button/Button";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import DynamicTable from "../DynamicTable/DynamicTable";
import EditableInput from "../EditableInput/EditableInput";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import NewTag from "../NewTag/NewTag";
import { getOneContact } from "../../../../actions/contacts";
import {
  updateAsset,
  getAsset,
} from "../../../../actions/assets";
import useCloseOnEsc from "../../../../utils/useClose";
import { getAllDocsByContact } from "../../../../actions/docs";
import { useTranslation } from "react-i18next";
import { setAsset, setFatherNewAsset, setIdFatherNewAsset } from "../../../../slices/assetsSlices";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import VariableModal from "../VariableModal/VariableModal";
import Location from "../CreateParameterPopup/types/Location";
import { useNavigate, useParams } from "react-router-dom";
import AddLocation from "../AddLocation/AddLocation";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import DeleteButton from "../DeleteButton/DeleteButton";
import NewAsset from "../NewAsset/NewAsset";
import CreateParameterPopup from "../CreateParameterPopup/CreateParameterPopup";
import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";
import VariableListModal from "../VariableListModal/VariableListModal";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import {incomeTypeOptions, expenseTypeOptions} from "../../../../utils/purchaseAndSale"
import {
  createTable, createTableData, createVariable,
  getTableDataById, getTableDataFiltered, getTables,
  getVariable, refreshTableInfo, updateTableData,
  createVariableTableData, deleteRowTable, updateVariableTableData, getTablesWithCounts
} from "../../../../actions/user";
import { setContactTableId } from "../../../../slices/contactsSlices";
import { setShowModal, setGlobalSelectedTags, setGlobalTags, setCloseTableSidebar, setTypeVariableOfAddDiscount } from "../../../../slices/userSlices";
import { getOneDocsById } from "../../../../actions/docs";


const LabelCommponent = ({ textHeader, children }) => {
  return (
    <div className={styles.ButtonLabelCommponent}>
      <div>
        {" "}
        <p>{textHeader}</p>{" "}
      </div>

      {children}
    </div>
  );
};

const CheckedInput = ({
  text,
  title,
  type,
  inputPlaceholder,
  setShowNewContact,
  showNewContact,
  setValueState,
  fieldName,
  value,
  valueChecked,
  valueCheckedName,
  titleH5,
  showEditButton,
  typeContainer,
  userData,
  setUserData
}) => {
  const { t } = useTranslation("Assets");
  const [isChecked, setIsChecked] = useState(valueChecked);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const contactsRef = useRef(null);



  useEffect(() => {
    setIsChecked(valueChecked);
  }, [valueChecked]);

  const handleContactClick = (contact) => {
    // setSelectedContact(contact);
    // setValueState(fieldName, contact?.contactName);
    const existProvider = userData?.providerDefault?.find(provider => provider._id === contact._id)
    if (existProvider) {
      return
    } else {
    setUserData((prev) => ({
      ...prev,
      providerDefault:[...prev.providerDefault || [], { name: contact?.name , _id: contact?._id, image: contact?.image }],
      provider_default: "",
    }));
    }
    setIsFocused(false);

  };

  const handleDeleteProviderDefault = (id) => {
    setUserData((prev) => ({
      ...prev,
      providerDefault: prev.providerDefault.filter(provider => provider._id !== id),
      provider_default: "",
    }));
  }
  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setIsFocused(false);
      }
    }, 100);
  };
  return (
    <div className={`${styles.CheckedInput}`}>
      {titleH5 && title && <p className={styles.titleH5}>{title}</p>}
      {title && !titleH5 && <p>{title}</p>}
      <div className={styles.checkboxAndInputContainer}>
        <div className={styles.checkboxContainer}>
          {
            showEditButton && (
              <input className={styles.checkbox}
                type="checkbox"
                checked={isChecked}
                onChange={() => {
                  setValueState(valueCheckedName, !valueChecked);
                  setIsChecked((prev) => !prev);
                }}
              />
            )
          }
          <span style={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}>{text}</span>
        </div>
        {userData?.providerDefault?.length > 0 &&
        type === "supplier"  &&
        userData?.provider_default_checked &&
        <div className={styles.providerDefaultContainer}>
       { userData?.providerDefault?.map(provider => (
                          <div key={provider._id} className={styles.tableSelectedContainer}>
                            <div className={styles.tableSelectedContainerIcon}>
                              {provider.image ? <img src={provider.image} alt={provider.name} />
                              : <div className={styles.skeletonDefaultProvider}></div>}
                            </div>
                            <div>
                              <span>{provider.name}</span>
                            </div>
                            <button onClick={() => handleDeleteProviderDefault(provider._id)} >
                              x
                            </button>
                          </div>
                        ))}

                        </div>
                        }

        {isChecked && (
          <div className={styles.inputDefaultProvider}>
            {!value && type === "supplier" && <div className={styles.searchIconContainer}>
              <Lupa />
            </div>}
            <input
              type="text"
              placeholder={inputPlaceholder || t("0.0")}
              style={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}
              onFocus={() => setIsFocused(true)}
              onBlur={handleBlur}
              value={value}
              onChange={(e) => setValueState(fieldName, e.target.value)}
            />
          </div>
        )}
      </div>
      {type === "supplier" && isFocused && value && (
        <ContactsPopup
          ref={contactsRef}
          handleContactClick={handleContactClick}
          setShowNewContact={setShowNewContact}
          fatherId={userData?._id}
          type="contact"
          father={"newAsset"}
          inputValue={value}
          customContactStyle={{borderRadius: "8px",
            backgroundColor: "var(--white-color)",
            border: "1px solid #00000024"}}
          customStyle={{bottom: "0",top: "105%", border: "none", gap: "0px"}}
        />
      )}
    </div>
  );
};

const NewProduct = ({
  setShowNewAsset,
  showNewProduct,
  setShowNewClient,
  creatingBill,
  setShowNewContact,
  showNewContact,
  fn,
  setNewAsset,
  typeContainer,
  customStyleOverlay,
  customStyleNewContactContainer,
  customStylePopupNewContaier,
  customStyleFormNewProduct,
  customStyleContactinfo,
  customStyleColumnRightContactInfo,
  customStyleModalTemplateHeader,
  customStyleLeftSide,
  customStyleContentContainer,
  customStyleButtonContainer,
  customStyleButtonHeader,
  customStyleColumnDirection,
  customStyleModalTemplate,
  customStyleNavigationPopupsContainer,
  customStyleSectionContact,
  isGlobalTables,

  createData, tableId, headers,
  setShowPopupNewAsset,
  setShowCreateParameterFromPopup,
  tableType,
  showPopupNewAsset,
  setShowDeleteTableModalParameterPopup,
  setCurrentParameter,
  reloadVariable,
  setReloadVariable,
  father,
  canCreateTables = true,
  canDeleteTables = false,
  setShowSelectAgentInTable,
  setTalkToAIAssetInfoInTable,
}) => {
  const [showVariableModal, setShowVariableModal] = useState(false);
  const [showCreateParameter, setShowCreateParameter] = useState(false)
  const { t } = useTranslation("Assets");
  const { assetId } = useParams();
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAnimatingModal, setIsAnimatingModal] = useState(false);
  const { asset, fatherNewAsset, idFatherNewAsset } = useSelector((state) => state.assets);
  const { category, user, tableDataMap, tables, globalTags,
     globalSelectedTags, closeTableSidebar, globalLocation,
      globalTaxQuantity, globalDiscountQuantity, typeVariableOfAddDiscount, globalIsAtBottom } = useSelector(state => state.user)
  const showModal = useSelector((state) => state.user.showModal);
  const [billingDetails, setBillingDetails] = useState([]);
  const [assetState, setAssetState] = useState();
  const [typeLocation, setTypeLocation] = useState(null)
  const [locationParameter, setLocationParameter] = useState(null)
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const { contactTableId } = useSelector((state) => state.contacts);
  const [showInput, setShowInput] = useState(false);
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState("")
  const [inputValueAssetPopup, setInputValueAssetPopup] = useState("")
  const [inputValueAssetPopup2, setInputValueAssetPopup2] = useState("")
  const [focused, setFocused] = useState(false)
  const [focused2, setFocused2] = useState(false)
  const contactsRef = useRef(null);
  const contactsRef2 = useRef(null);
  const [deleteCategory, setDeleteCategory] = useState(false)
  const { tableView, typeOfAsset } = useSelector(state => state.user)
  const assetRef = useRef(null)
  const financialRef = useRef(null)
  const productsOrServicesRelatedRef = useRef(null)
  const documentsAssociatedRef = useRef(null)
  const complementaryRef = useRef(null)
  const parameterAssetRef = useRef(null)
  const [showDeleteTableModalParameter, setShowDeleteTableModalParameter] = useState(null)
  const [parametersGlobals, setParametersGlobals] = useState([])
  const [dropdownTable, setDropdownTable] = useState(null)
  const [tableSelected, setTableSelected] = useState([])
  const [tableSelectedDelete, setTableSelectedDelete] = useState([])
  const [searchTerm2, setSearchTerm2] = useState("")
  const [searchTerm3, setSearchTerm3] = useState("")
  const [searchTerm4, setSearchTerm4] = useState("")
  const [productsOrServicesRelatedHeaderShow, setProductsOrServicesRelatedHeaderShow] = useState(false)
  const searchTermRef2 = useRef(null)
  const searchTermRef3 = useRef(null)
  const searchTermRef4 = useRef(null)
  const searchTermRef = useRef(null)
  const dynamicTableRef2 = useRef(null)
  const inputCheckboxRef = useRef(null)
  const popupButtonRef = useRef([]);
  const contactsOfProductsOrServicesRelatedRef = useRef(null)
  const [showContactPopupProductsOrServicesRelated, setShowContactPopupProductsOrServicesRelated] = useState(false)
  const [productsOrServicesRelatedTable, setProductsOrServicesRelatedTable] = useState([])
  const [productsOrServicesRelatedTableBackup, setProductsOrServicesRelatedTableBackup] = useState([])
  const [showVariableListModal, setShowVariableListModal] = useState(false)
  const [showVariableModal2, setShowVariableModal2] = useState(false)
  const [selectedVariable, setSelectedVariable] = useState(null)
  const [searchTerm1, setSearchTerm1] = useState("")
  const searchTermRef1 = useRef(null)
  const [showNewAssetProductsOrServicesRelated, setShowNewAssetProductsOrServicesRelated] = useState(false)
  const [showDeleteAsset, setShowDeleteAsset] = useState(false)
  const [currentLocalParameter, setCurrentLocalParameter] = useState(null)
  const [initialParameterType, setInitialParameterType] = useState(null)
  const [showPopupNewTable, setShowPopupNewTable] = useState(false)
  const [docData, setDocData] = useState(null)
  const { currentCode } = useSelector(state => state.variables)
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

  const categoryOptions = ["other", "service", "product"]
  const typeOptions = ["purchaseAndExpense", "saleAndGenerated"]


  const updateParameter = async (parameter, tableId) => {


   const tableResponse =  await dispatch(getTableDataFiltered({ tableId: userData.tableId }))
      const tables = tableResponse?.payload?.data

await dispatch(updateVariableTableData({
      tableId: userData.tableId,
      mainId: tables?.filter(tab => tab?.hasOwnProperty("main"))[0]?._id,
      data: { editParameter: { name: parameter.name, id: parameter.id, parameter: parameter } }
    }))
    await dispatch(getTableDataFiltered({ tableId: userData.tableId }))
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
    const response = await dispatch(getTableDataById({ tableId: userData.tableId, rowId: userData._id }))
    setUserData(response.payload.data[0])


     if(userData?.tablesSelected?.length > 1){
      console.log('entra en if para actualizar de parameter con varias tablas seleccionadas')
      console.log('userData', userData)
      console.log('userData?.tablesSelected', userData?.tablesSelected)
      await dispatch(updateTableData({ tableId: userData?.tablesSelected?.[0]?.id, data: userData }));
      userData?.tablesSelected?.forEach(async (table) => {
        console.log('entra en forEach para actualizar de parameter con una tabla seleccionada')
        console.log('table', table)
        await dispatch(getTableDataFiltered({tableId: table?.id}));
            await dispatch(refreshTableInfo({ tableId: table?.id }));
      })
    }

  }

  useEffect(() => {
    if (currentLocalParameter) {
      setInitialParameterType(currentLocalParameter?.type)
    }
  }, [currentLocalParameter])

  useEffect(() => {
    if (productsOrServicesRelatedTableBackup?.length < productsOrServicesRelatedTable?.length) {
      setProductsOrServicesRelatedTableBackup(productsOrServicesRelatedTable)
    }
    if (productsOrServicesRelatedTableBackup.length > 0) {
      setProductsOrServicesRelatedTable(productsOrServicesRelatedTableBackup.filter(asset => asset.name.toLowerCase().includes(searchTerm2.toLowerCase())))
    }
  }, [searchTerm2])


  useEffect(() => {
    setSearchTerm1(t(selectedVariable?.typeOfAsset?.title))
  }, [selectedVariable])


  const updateTypeOfAssetVariables = async (allVariables) => {

    const newVariables = allVariables.map(variable => ({
      title: variable.title,
      _id: variable._id,
      type: variable.type,
      category: variable.category,
      description: variable.description
    }))

    await dispatch(
      createVariable({
        variableData: {
          category: "typeOfAsset",
          title: "typeOfAsset",
          type: "typeOfAsset",
          typesOfAssets: newVariables,

        },
      })
    );
    await dispatch(getVariable({ type: "typeOfAsset" }));
  }

  const handleContactPopupClickProductsOrServicesRelated = (asset) => {
    const isAssetAlreadyInTable = productsOrServicesRelatedTable.find(arrayAsset => arrayAsset._id === asset._id)
    if (isAssetAlreadyInTable) {
      return
    } else {
      let newAsset = asset
      if (selectedVariable?.typeOfAsset?.title) {
        newAsset = {
          ...newAsset,
          typeOfAsset: selectedVariable?.typeOfAsset?.title
        }
      }
      setProductsOrServicesRelatedTable([...productsOrServicesRelatedTable, newAsset])
    }
  }

  const handleDeleteProductsOrServicesRelated = (id) => {
    const newProductsOrServicesRelatedTable = productsOrServicesRelatedTable.filter(asset => asset._id !== id)
    setProductsOrServicesRelatedTable(newProductsOrServicesRelatedTable)
    setUserData((prev) => ({
      ...prev,
      productsOrServicesRelated: newProductsOrServicesRelatedTable
    }))


  }

  const handleEditProductsOrServicesRelated = (row) => {
    dispatch(setAsset(row));
    dispatch(setFatherNewAsset("tables"));
    dispatch(setContactTableId(row.tableId));
    navigate(`/admin/assets/${row._id}`, {
      state: { backgroundLocation: location },
    });
  }



  const handleOptionClickTable = (option) => {
    console.log('option', option)
    if (tableSelected.find(tab => tab.id === option.id)) {
      setTableSelected(tableSelected.filter(tab => tab.id !== option.id))
      setUserData((prev) => ({
        ...prev,
        tablesSelected: tableSelected.filter(tab => tab.id !== option.id)
      }))
      setTableSelectedDelete([...tableSelectedDelete, option.id])
    } else {
      setTableSelected([...tableSelected, option])
      setUserData((prev) => ({
        ...prev,
        tablesSelected: [...tableSelected, option]
      }))
    }
  }

  const typeIcons = {
    docs: <IconDocument />,
    assets: <IconAsset />,
    contacts: <IconContact />,
    blank: <IconTables />,
    folder: <IconFolder />,
  };

  const handleDeleteTable = (id) => {
    setTableSelected(tableSelected.filter(tab => tab.id !== id))
    setUserData((prev) => ({
      ...prev,
      tablesSelected: tableSelected.filter(tab => tab.id !== id)
    }))
    setTableSelectedDelete([...tableSelectedDelete, id])
  }



  const handleAssetInsumoClick = (asset) => {
    setUserData((prev) => ({
      ...prev,
      insumo: [
        ...(Array.isArray(prev.insumo) ? prev.insumo : []),
        {
          id: asset._id,
          img: asset.image,
          name: asset.name,
          description: asset.description,
          unitPrice: asset.baseImport || 0,
          sku: 0,
          tax: asset.taxQuantity || 0,
        },
      ],
    }));

  }
  const handleAssetSubstituteClick = (asset) => {
    setUserData((prev) => ({
      ...prev,
      substitute: [
        ...(Array.isArray(prev.substitute) ? prev.substitute : []),
        {
          id: asset._id,
          img: asset.image,
          name: asset.name,
          description: asset.description,
          unitPrice: asset.baseImport || 0,
          sku: 0,
          tax: asset.taxQuantity || 0,
        },
      ],
    }));

  }


  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setFocused(false);
      }
    }, 100);
  };
  const handleBlur2 = (event) => {
    setTimeout(() => {
      if (
        contactsRef2.current &&
        !contactsRef2.current.contains(event.relatedTarget)
      ) {
        setFocused2(false);
      }
    }, 100);
  };

  useEffect(() => {
    if (reloadVariable == userData._id) {
      setUserData((prev) => ({
        ...prev,
        ...tableDataMap[tableId]?.find(tab => tab._id === userData._id)
      }))


      setReloadVariable && setReloadVariable(false)

    }
  }, [reloadVariable])

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);

  const [userData, setUserData] = useState({
    category: "",
    parameters: [],
    tags: [],
    selectedtags: [],
    suppliesData: [],
    alternateData: [],
    insumo: [],
    substitute: [],
    tableId: tableId,
  });

  useEffect(() => {
    if (userData?.tablesSelected?.length > 0 && tableSelected?.length === 0) {
      setTableSelected(userData?.tablesSelected)
    }
  }, [userData])

  const [image, setImage] = useState({});

  const tableHeaders = [
    { label: t("nameOrDescription"), key: "name" },
    { label: t("unitPrice"), key: "unitPrice" },
    { label: 'SKU', key: "sku" },
    { label: t("tax"), key: "tax" },
    { label: t(""), key: "" },
  ];
  const tableHeadersDoc = [
    { label: t("IdTransaction"), key: "IdTransaction" },
    { label: t("total"), key: "total" },
    { label: t('date'), key: "date" },
  ];

  useEffect(() => {
    if ((fatherNewAsset === "docs" && idFatherNewAsset?.id && idFatherNewAsset?.tableId) || (fatherNewAsset === "tables" &&  idFatherNewAsset?.type === "tables")) {
      const fn = async () => {
        let response =  await dispatch(getTableDataById({ tableId: idFatherNewAsset.tableId, rowId: idFatherNewAsset.id }))
        if(response?.payload?.data?.length > 0) {
         const currentAsset = response?.payload?.data[0]?.localAssets?.find(asset => asset.id === assetId)
         setDocData(response.payload.data[0])
         setUserData(currentAsset)
        }

      }
      fn();
    } else if (!asset && assetId && father !== "productsOrServicesRelated") {

      const fn = async () => {
        let response
        response = await dispatch(getAsset({ id: assetId }));

        let row
        if (!response.payload) {
          const res = await dispatch(getTables())
          const tables = res?.payload?.tables

          if (tables.length > 0) {
            for (let table of tables) {
              row = await dispatch(getTableDataById({ tableId: table._id, rowId: assetId }))
              if (row.payload?.data?.length > 0) {
                response = { payload: { data: { ...row.payload?.data[0] } } }
                break;
              }
            }
          }
        }


        const responseDoc = await dispatch(
          getAllDocsByContact({
            contactId: response?.payload?.data?.contactId,
            search: "",
            limit: 10,
            skip: 0,
          })
        );
        setUserData(response?.payload?.data);
        setUserData((prev) => ({
          ...prev,
          docs: responseDoc?.payload?.docs
        }))
        response?.payload?.data &&
          response?.payload?.data?.selectedTags &&
          setSelectedTags([...response?.payload?.data?.selectedTags]);
      };
      setAssetState(true);
      fn();
    } else if (asset) {
      setAssetState(true)
    };
  }, []);

  useEffect(() => {
    if (asset && Object.keys(asset).length > 0) {
      const fn = async () => {
        setUserData(asset);

        const responseDoc = await dispatch(
          getAllDocsByContact({
            contactId: asset?.contactId,
            search: "",
            limit: 10,
            skip: 0,
          })
        );
        setUserData((prev) => ({
          ...prev,
          docs: responseDoc?.payload?.docs
        }))
      }
      fn()
    }

    asset && asset.tags && setTags([...asset.tags]);
    asset && asset.selectedtags && setSelectedTags([...asset.selectedtags]);
  }, [asset]);


  const [editingIndices, setEditingIndices] = useState([]);

  const [inputsEditing, setInputsEditing] = useState({
    name: false,
    description: false,
    unitPrice: false,
    sku: false,
    baseImport: false,
    retailPrice: false,
    parameters: false,
    image: false,
  });

  useEffect(() => {
    if (!fatherNewAsset) dispatch(setFatherNewAsset('tables'))
  }, [showNewAssetProductsOrServicesRelated])


  useEffect(() => {
    const handleEditAll = (value) => {
      setInputsEditing((prevState) => {
        const updatedState = {};
        Object.keys(prevState).forEach((key) => {
          if (Array.isArray(prevState[key])) {
            updatedState[key] = prevState[key];
          } else {
            updatedState[key] = value;
          }
        });

        return updatedState;
      });
    };

    handleEditAll(creatingBill);
  }, [creatingBill]);

  const goTo =
    fatherNewAsset === "home"
      ? `/admin/home`
      : fatherNewAsset === "assets"
        ? `/admin/assets`
        : fatherNewAsset === "panel"
          ? null
          : fatherNewAsset === "panelWithAsset"
            ? `/admin/panel/${idFatherNewAsset}`
            : fatherNewAsset === "chat"
              ? `/admin/chat`
              : fatherNewAsset === "tables"
                ? `/admin/tables`
                : fatherNewAsset === "chatId"
                  ? `/admin/chat/${idFatherNewAsset.agentId}/${idFatherNewAsset.chatId}`
                  : fatherNewAsset === "agentId"
                    ? `/admin/chat/${idFatherNewAsset}`
                    : fatherNewAsset === "docs"
                      ? `/admin/docs/undefined/${idFatherNewAsset.id}`
                    : fatherNewAsset !== null
                      ? `/admin/${fatherNewAsset}`
                      : `/admin/tables`;

  const handleCloseNewClient = () => {
    if (setNewAsset || setShowNewClient || setShowNewAsset) {
      setIsAnimating(true);
      setTimeout(() => {
        setNewAsset && setNewAsset(false);
        setShowNewClient && setShowNewClient(false);
        setShowNewAsset && setShowNewAsset(false)
        setShowNewAssetProductsOrServicesRelated && setShowNewAssetProductsOrServicesRelated(false)
        dispatch(setFatherNewAsset(""));
        dispatch(setAsset(""));
        setIsAnimating(false);
      }, 250);
    }

    else if (goTo) {
      setShowNewAssetProductsOrServicesRelated && setShowNewAssetProductsOrServicesRelated(false)
      setIsAnimating(true);
      setTimeout(() => {
        navigate(goTo);
      }, 100);
      setTimeout(() => {
        dispatch(setFatherNewAsset(""));
        dispatch(setIdFatherNewAsset(""));
        dispatch(setAsset(""));
        setIsAnimating(false);
      }, 300);
    }

  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (goTo) {
          setIsAnimating(true);
          setTimeout(() => {
            navigate(goTo);
          }, 100);
          setTimeout(() => {
            setIsAnimating(false);
            dispatch(setFatherNewAsset(""));
            dispatch(setAsset(""));
          }, 300);
        } else {
          setIsAnimating(true);
          setTimeout(() => {
            setNewAsset && setNewAsset(false);
            setShowNewClient && setShowNewClient(false);
            dispatch(setFatherNewAsset(""));
            dispatch(setAsset(""));
            setIsAnimating(false);
          }, 250);
        }

      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);


  const dispatch = useDispatch();
  const handleGetOneClient = async (clientId) => {

    try {
      const response = await dispatch(
        getOneContact({ userId: user?.id, clientId })
      ).unwrap();
      navigate(`/admin/clients/${clientId}`);
    } catch (error) {
      console.error("Error al obtener el cliente:", error);
    }
  };
  const [taxState, setTaxState] = useState(false);
  const [discountState, setDiscountState] = useState(false);
  const [locationState, setLocationState] = useState(false);
  const [type, setType] = useState(t("selectAnOption"));
  const [location, setLocation] = useState(null);

  const [editingTax, setEditingTax] = useState(false);
  const [retention, setRetention] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const handleTaxQuantityChange = (newTaxQuantity) => {
    setUserData((prev) => ({ ...prev, taxQuantity: newTaxQuantity }));
  };
  const handleDiscountQuantityChange = (newDiscountQuantity, typeVariable) => {
    if (typeVariable === "retention") setUserData((prev) => ({ ...prev, retentionQuantity: newDiscountQuantity }));
    else setUserData((prev) => ({ ...prev, DiscountQuantity: newDiscountQuantity }));
  };
  const handleCheckedInputs = (field, value) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAssetData = (key, value) => {
    setImage({ [key]: value });
    setUserData((prev) => ({ ...prev, [key]: value }));
  };


  useEffect(() => {
    if (userData?.productsOrServicesRelated?.length > 0 && productsOrServicesRelatedTable?.length == 0) {
      setProductsOrServicesRelatedTable(userData.productsOrServicesRelated)
    }
  }, [userData?.productsOrServicesRelated])

  const headerTable = [
    {
      label: "Código",
      key: "code",
      type: "number"
    },
    {
      label: "Nombre o Descripción",
      key: "name",
      type: "textBox"
    },
    {
      label: "Proveedor",
      key: "supplier_name",
      type: "textBox"
    },
    {
      label: "Categoría",
      key: "category",
      type: "textBox"
    },
    {
      label: ["Cantidad", "(Último mes)"],
      key: "quantity",
      type: "number"
    },
    {
      label: "Generado",
      key: "generated",
      type: "number"
    },
    {
      label: "Precio máximo",
      key: "maxPrice",
      type: "number"
    },
    {
      label: "Precio mínimo",
      key: "minPrice",
      type: "number"
    },
    {
      label: "Precio medio",
      key: "averagePrice",
      type: "number"
    },
    {
      label: "Desde",
      key: "createdAt",
      type: "date"
    },
  ]

  const handleCreateAsset = async () => {

    console.log('entra en handleCreateAsset')
    if ((fatherNewAsset === "docs" && idFatherNewAsset?.id && idFatherNewAsset?.tableId) || (fatherNewAsset === "tables" && idFatherNewAsset?.type === "tables")) {
      let newDocData = { ...docData, localAssets: docData.localAssets.map((asset) => asset.id === userData.id ? userData : asset) }
      await dispatch(updateTableData({ tableId: idFatherNewAsset.tableId, data: newDocData }));
      await dispatch(getTableDataFiltered({ tableId: idFatherNewAsset.tableId }));

    }else if(userData?.tablesSelected?.length > 0){

      if (isGlobalTables) {
        console.log('entra en if para crear asset con isGlobalTables')
      createData(userData?.tablesSelected?.[0]?.id, headers, userData, 'assets');
      setShowNewContact && setShowNewContact(false);
    }

    else if(userData?.tablesSelected?.length > 0 && !assetId && !asset){
      console.log('entra en else para crear asset con tablesSelected')
      const fnTableSelected = async (tableId) => {
        await dispatch(createTableData({ tableId: tableId, headers, data: userData, type: 'assets' }));
        if(userData?.tablesSelected?.length === 1){
        await dispatch(getTableDataFiltered({tableId: tableId}));
          await dispatch(refreshTableInfo({ tableId: tableId }));
        }
        else if(userData?.tablesSelected?.length > 1){
          userData?.tablesSelected?.forEach(async (table) => {
            await dispatch(getTableDataFiltered({tableId: table?.id}));
            await dispatch(refreshTableInfo({ tableId: table?.id }));
          })
        }

      }
      fnTableSelected(userData?.tablesSelected?.[0]?.id);
      setShowNewContact && setShowNewContact(false);
    }
     else{
      console.log('entra en else para actualizar')
      let action;
      if (asset && Object.keys(asset).length > 0) {

          await dispatch(updateTableData({ tableId: userData?.tablesSelected?.[0]?.id, data: userData }));
          if(userData?.tablesSelected?.length === 1){
            await dispatch(getTableDataFiltered({ tableId: userData?.tablesSelected?.[0]?.id }));
          }
          else if(userData?.tablesSelected?.length > 1){
            userData?.tablesSelected?.forEach(async (table) => {
              await dispatch(getTableDataFiltered({ tableId: table?.id }));
            })
          }
          if(tableSelectedDelete?.length > 0){
            console.log('entra en if para eliminar las tablas seleccionadas')
            console.log('tableSelectedDelete', tableSelectedDelete)
            tableSelectedDelete?.forEach(async (table) => {
              await dispatch(deleteRowTable({ tableId: table, rowId: userData?._id }));
              await dispatch(getTableDataFiltered({ tableId: table }));
            })
          }
      }
      // else {
      //   const fn = async () => {
      //     await dispatch(
      //       createTableData({ tableId: "", headers: [], data: userData, type: 'assets' })
      //     );
      //     const res = await dispatch(getTables())
      //     let assetTable = res?.payload?.tables?.find((table) => table.type === "assets")
      //     await dispatch(getTablesWithCounts())
      //     await dispatch(getTableDataFiltered({tableId: assetTable._id, }));
      //   }
      //   fn()
      // }

    }

    handleCloseNewClient();
    } else {
      alert("No se puede crear el asset porque no hay una tabla seleccionada")
    }
  };
  const handleDelete = async () => {
    if(typeContainer == "popup"){
      dispatch(setShowModal({modal: "deleteChats",
          type: "assetForPopup",
          variant: "simple",
          selectedOption: {tableId: userData.tableId, rowId: userData._id},
        }))
    }else{
      setShowDeleteAsset(true)
    }
  };
  const [mockDocs, setMockDocs] = useState([

  ]);

  const handleDeleteAsset = async () => {

    setShowDeleteAsset(false)
    try {
      await dispatch(deleteRowTable({ tableId: userData.tableId, rowId: userData._id }))
      await dispatch(getTableDataFiltered({
        tableId: userData.tableId,
      }));
      handleCloseNewClient();
    } catch (error) {
      console.error("Error eliminando assets:", error);
    }
  }

  useCloseOnEsc(handleCloseNewClient);
  // const searchDocsByAsset = async () => {
  //   const response = await dispatch(
  //     getAllDocsByContact({
  //       contactId: asset?.contactId,
  //       search: "",
  //       limit: 10,
  //       skip: 0,
  //     })
  //   );

  //   if (response.payload) {
  //     setMockDocs(response.payload.docs);
  //   }
  // };
  // useEffect(() => {
  //   searchDocsByAsset();
  // }, [asset]);

  const [selectedInsumo, setSelectedInsumo] = useState('')
  const [selectedSubtitute, setSelectedSubtitute] = useState('')


  const handleDeleteInsumo = (id) => {
    setUserData((prev) => ({
      ...prev,
      insumo: prev.insumo.filter((insumo) => insumo.id !== id),
    }));
  };

  const handleChangeInsumo = (id, field, value) => {
    setUserData((prev) => ({
      ...prev,
      insumo: prev.insumo.map((insumo) =>
        insumo.id === id ? { ...insumo, [field]: value } : insumo
      ),
    }));
  };
  const handleDeleteSubstitute = (id) => {
    setUserData((prev) => ({
      ...prev,
      substitute: prev.substitute.filter((substitute) => substitute.id !== id),
    }));
  };

  const handleChangeSubstitute = (id, field, value) => {
    setUserData((prev) => ({
      ...prev,
      substitute: prev.substitute.map((substitute) =>
        substitute.id === id ? { ...substitute, [field]: value } : substitute
      ),
    }));
  };

  const renderRowInsumo = (row, index) => {
    const isEditing = selectedInsumo === row.id;



    return (
      <tr key={row.id} className={styles.insumoRow}>
        <td style={{ minWidth: "70px", width: "70px", maxWidth: "70px" }}>
          <div className={styles.infoInsumo}>
            <img src={row.img || ImageEmpty} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => handleChangeInsumo(row.id, "name", e.target.value)}
                    placeholder={t("article")}
                  />
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleChangeInsumo(row.id, "description", e.target.value)}
                    placeholder={t("description")}
                  />
                </>
              ) : (
                <>
                  <p>{row.name || t("article")}</p>
                  <span>{row.description || t("description")}</span>
                </>
              )}
            </div>
          </div>
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.unitPrice}
              onChange={(e) => handleChangeInsumo(row.id, "unitPrice", e.target.value)}
            />
          ) : (
            row.unitPrice
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="text"
              value={row.sku}
              onChange={(e) => handleChangeInsumo(row.id, "sku", e.target.value)}
            />
          ) : (
            row.sku
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.tax}
              onChange={(e) => handleChangeInsumo(row.id, "tax", e.target.value)}
            />
          ) : (
            `${row.tax}%`
          )}
        </td>

        <td style={{ width: "30px", minWidth: "30px", maxWidth: "30px" }}>
          <div className={styles.btnInsumoinfo}>
            <div className={styles.editBtn}>
              <Button
                type="button"
                action={() =>
                  setSelectedInsumo((prev) => (prev === row.id ? "" : row.id))
                }
              >
                <Pencil />
              </Button>
            </div>
            <DeleteButton action={() => handleDeleteInsumo(row.id)} />
          </div>
        </td>
      </tr>
    );
  };


  const renderRowproductsOrServicesRelated = (row, index) => {
    const isEditing = selectedInsumo === row.id;



    return (
      <tr key={row.id} className={styles.productsOrServicesRelatedContainer}>
        <td className={styles.productsOrServicesRelatedFirstRow}>
          <div className={styles.infoInsumo}>
            <img src={row.img || iconImageDefaultProdOrServ} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => handleChangeInsumo(row.id, "name", e.target.value)}
                    placeholder={t("article")}
                  />
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleChangeInsumo(row.id, "description", e.target.value)}
                    placeholder={t("description")}
                  />
                </>
              ) : (
                <>
                  <p>{row.name || t("article")}</p>
                  <span>{row.description || t("description")}</span>
                </>
              )}
            </div>
          </div>
        </td>
        <td>
          {isEditing ? (
            <input
              type="text"
              value={row.typeOfAsset}
              onChange={(e) => handleChangeInsumo(row.id, "typeOfAsset", e.target.value)}
            />
          ) : (
            t(row.typeOfAsset) || t("asset")
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.baseImport}
              onChange={(e) => handleChangeInsumo(row.id, "baseImport", e.target.value)}
            />
          ) : (
            (row.baseImport || "00,00") + " EUR"
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="text"
              value={row.referenceCode}
              onChange={(e) => handleChangeInsumo(row.id, "referenceCode", e.target.value)}
            />
          ) : (
            row.referenceCode
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.tax}
              onChange={(e) => handleChangeInsumo(row.id, "tax", e.target.value)}
            />
          ) : (
            `${row?.taxQuantity?.quantity || "0.00"} %`
          )}
        </td>

        <td style={{ width: "30px", minWidth: "30px", maxWidth: "30px" }}>
          <div className={styles.btnInsumoinfo}>
            <div className={styles.editBtn}>
              <Button
                type="button"
                action={() => handleEditProductsOrServicesRelated(row)

                }
              >
                <Pencil />
              </Button>
            </div>
            <DeleteButton action={() => handleDeleteProductsOrServicesRelated(row._id)} />
          </div>
        </td>
      </tr>
    );
  };


  const renderRowdocumentsAssociated = (row, index, onSelect, orderedColumns, tableId, tableType, columns) => {
    const isEditing = selectedInsumo === row.id;

    return (
      <tr key={row.id} >
        <td className={styles.tdCheckBoxDocument}
          style={{
            position:
              selectedRowIndex === index &&
              currentTableId === tableId &&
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
          )}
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
                {row.state === "paid" ? <StripePaidIcon /> : <AcceptedIcon />}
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

  const renderRowSubstitute = (row, index) => {
    const isEditing = selectedSubtitute === row.id;

    return (
      <tr key={row.id} className={styles.insumoRow}>
        <td style={{ minWidth: "70px", width: "70px", maxWidth: "70px" }}>
          <div className={styles.infoInsumo}>
            <img src={row.img || ImageEmpty} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => handleChangeSubstitute(row.id, "name", e.target.value)}
                    placeholder={t("article")}
                  />
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleChange(row.id, "description", e.target.value)}
                    placeholder={t("description")}
                  />
                </>
              ) : (
                <>
                  <p>{row.name || t("article")}</p>
                  <span>{row.description || t("description")}</span>
                </>
              )}
            </div>
          </div>
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.unitPrice}
              onChange={(e) => handleChangeSubstitute(row.id, "unitPrice", e.target.value)}
            />
          ) : (
            row.unitPrice
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="text"
              value={row.sku}
              onChange={(e) => handleChangeSubstitute(row.id, "sku", e.target.value)}
            />
          ) : (
            row.sku
          )}
        </td>

        <td>
          {isEditing ? (
            <input
              type="number"
              value={row.tax}
              onChange={(e) => handleChangeSubstitute(row.id, "tax", e.target.value)}
            />
          ) : (
            `${row.tax}%`
          )}
        </td>

        <td style={{ width: "30px", minWidth: "30px", maxWidth: "30px" }}>
          <div className={styles.btnInsumoinfo}>
            <div className={styles.editBtn}>
              <Button
                type="button"
                action={() =>
                  setSelectedSubtitute((prev) => (prev === row.id ? "" : row.id))
                }
              >
                <Pencil />
              </Button>
            </div>
            <DeleteButton action={() => handleDeleteSubstitute(row.id)} />
          </div>
        </td>
      </tr>
    );
  };
  const renderRowDoc = (row, index) => {
    const isEditing = selectedSubtitute === row.id;

    return (
      <tr key={row.id} className={styles.insumoRow}>
        <td style={{ minWidth: "70px", width: "70px", maxWidth: "70px" }}>
          <div className={styles.infoInsumo}>
            <img src={row.img || ImageEmpty} alt="" />
            <div>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={row._id}
                    placeholder={t("article")}
                  />
                </>
              ) : (
                <>
                  <p>{row._id || t("article")}</p>
                </>
              )}
            </div>
          </div>
        </td>

        <td>
          {row.total}
        </td>
        <td>
          {row.date}
        </td>



      </tr>
    );
  };

  useEffect(() => {
    setType(userData?.type);
  }, [userData?.type]);


  useEffect(() => {
    setUserData((prev) => ({
      ...prev,
      selectedtags: selectedTags,
      tags: tags,
    }));
  }, [selectedTags, tags]);

  useEffect(() => {
    if (tableId || contactTableId) {
      if (userData._id) {
        const fn = async () => {
          await dispatch(updateTableData({ tableId: tableId || contactTableId, data: userData }))
          await dispatch(getTableDataFiltered({ tableId: tableId || contactTableId }))
          await dispatch(refreshTableInfo({ tableId: tableId || contactTableId }));
        }
        fn()
      }
    }
  }, [userData.selectedtags, userData.tags])

  const dynamicTableRef = useRef(null);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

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

  const [copyClipboard, setCopyclipboard] = useState(false)
  const [editingFileTitle, setEditingFileTitle] = useState(false)
  const inputTitleFile = useRef(null)


  useEffect(() => {
    if (editingFileTitle && inputTitleFile.current) {
      inputTitleFile.current.focus();
    }
  }, [editingFileTitle]);


  const handleBtnsActions = (type, individual) => {
    if (!userData) return;

    const { companyPhoneNumber, referenceUrl, companyEmail } = userData;
    switch (type) {
      case 'clipboard':
        if(typeContainer == "popup") {
          navigator.clipboard.writeText(window.location.href.replace("/tables", "/assets/" + userData._id))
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
          const { code, number } = companyPhoneNumber[0];
          window.location.href = `tel:${code}${number}`;
        }
        break;

      case 'website':
        if (typeof referenceUrl === "string" ) {
          const formattedWebsite = referenceUrl.startsWith('http://') || referenceUrl.startsWith('https://')
            ? referenceUrl
            : `https://${referenceUrl}`;
          window.open(formattedWebsite, '_blank');
        } else if (referenceUrl && typeof referenceUrl === "object") {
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
    if (payload?.data[0]?.assets?.length > 0) { }
    else {
      dispatch(
        createVariable({
          variableData: {
            title: "category",
            type: "category",
            assets: [
              "other",
              "service",
              "product",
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
      let { payload } = await dispatch(getVariable({ type: 'category' }))
      if (payload?.data[0]?.assets?.length > 0) {
        if (payload?.data[0]?.assets?.find(cat => cat == inputValue)) {
          let newCategory = payload?.data[0]?.assets?.filter(cat => cat != inputValue)
          await dispatch(createVariable({ variableData: { title: "category", type: "category", assets: newCategory } }))
        } else {
          await dispatch(createVariable({ variableData: { title: "category", type: "category", assets: [...category.assets, inputValue] } }))
        }
        await dispatch(getVariable({ type: 'category' }))
      }
    }


    fn()
    setInputValue(null)
    setShowInput(false);
  }


  const handleDeleteCategory = (category) => {
    const fn = async () => {
      let { payload } = await dispatch(getVariable({ type: 'category' }))
      if (payload?.data[0]?.assets?.length > 0) {
        let newCategory = payload?.data[0]?.assets?.filter(cat => cat != category)
        await dispatch(createVariable({ variableData: { title: "category", type: "category", assets: newCategory } }))
      }
      await dispatch(getVariable({ type: 'category' }))
    }
    fn()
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
      tableId: userData.tableId,
      mainId: tableDataMap[userData.tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      parameter: parameter,
      code: currentCode || ""
    }))
    await dispatch(getVariable({ type: 'tableView' }))
    await dispatch(getTableDataFiltered({ tableId: userData.tableId }))

  }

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

  const handleOptionClickCreateTable = () => {
    dispatch(setShowModal('newTable'))
    setShowPopupNewTable(true)
  }

  useEffect(() => {
    if(showModal?.id == userData?._id) {
      setUserData((prev) => ({
        ...prev,
        selectedtags: globalSelectedTags,
        tags: globalTags,
      }))

      dispatch(updateTableData({ tableId: userData.tableId, data: userData }))
      if(showModal?.type == '') {
        dispatch(setShowModal({type: 'cleanTags'}))
        dispatch(setGlobalSelectedTags([]))
        dispatch(setGlobalTags([]))
      }
    }
  }, [globalTags, globalSelectedTags])

  useEffect(() => {
    if(closeTableSidebar == userData._id) {
      dispatch(setCloseTableSidebar(false))
      handleCloseNewClient()
    }
  }, [closeTableSidebar])

  useEffect(() => {
    setUserData((prev) => ({
      ...prev,
      name_store: globalLocation,
      selectedLocation: globalLocation,
    }))

  }, [globalLocation])

  useEffect(() => {
    setUserData((prev) => ({
      ...prev,
      taxQuantity: globalTaxQuantity,
    }))
  }, [globalTaxQuantity])

  useEffect(() => {
    if(typeVariableOfAddDiscount === "retention") {
    setUserData((prev) => ({
      ...prev,
      retentionQuantity: globalDiscountQuantity,
    }))
  } else {
    setUserData((prev) => ({
      ...prev,
      discountQuantity: globalDiscountQuantity,
    }))
  }
  }, [globalDiscountQuantity])

  useEffect(() => {
    console.log('userData', userData)
  }, [userData])

  useEffect(() => {
    if(isGlobalTables && customTableDataMap?.length > 0 && tableSelected?.length === 0){
      const table = customTableDataMap.find(tab => tab?.id == tableId)
    setUserData((prev) => ({
      ...prev,
      tablesSelected: [table],
    }))
    setTableSelected([table])
    }
  }, [customTableDataMap])


  return (
    <div className={typeContainer !== "popup" && styles.overlay} style={{zIndex: showPopupNewTable && 2, ...customStyleOverlay}} >
      <div className={typeContainer !== "popup" && styles.bg} onClick={() => { typeContainer !== "popup" && handleCloseNewClient() }}></div>
      <div className={typeContainer !== "popup" ? styles.newProductContainer : styles.newProductContainerPopup} style={customStyleNewContactContainer}>
        <ModalTemplate
          text={t("asset")}
          typeTextHeader={
            asset && Object.keys(asset).length > 0 ? t("edit") : t("new")
          }
          reverseMobile={true}
          onClick={() => handleCloseNewClient()}
          isAnimating={isAnimating}
          newContact={!assetState}
          handleGetOneClient={handleGetOneClient}
          actionSave={handleCreateAsset}
          handleDelete={handleDelete}
          assets={true}
          type={typeContainer}
          father={"asset"}
          customStyleModalTemplateHeader={customStyleModalTemplateHeader}
          customStyleContentContainer={customStyleContentContainer}
          customStyleButtonContainer={customStyleButtonContainer}
          customStyleButtonHeader={customStyleButtonHeader}
          customStyleModalTemplate={customStyleModalTemplate}
          assetId={asset?._id || userData._id}
          tagsAndSelectedTags={{tags: userData?.tags, selectedtags: userData?.selectedtags}}
          fn={fn}
          setShowPopupNewAsset={setShowPopupNewAsset}
          tableId={tableId}

        >
          <div className={styles.popupNewContaier} style={customStylePopupNewContaier}>
            <div className={styles.leftSide} style={customStyleLeftSide}>
              <NavigationPopups
                type={"asset"}
                setParameters={setUserData}
                parameters={userData?.parameters}
                handleDelete={handleDelete}
                text={t("asset")}
                showCreateParameter={showCreateParameter}
                setShowCreateParameter={setShowCreateParameter}
                newContact={setShowNewAsset}
                data={userData}
                setImage={handleAssetData}
                handleBtnsActions={handleBtnsActions}
                setShowAddTags={setShowAddTags}
                showAddTags={showAddTags}
                copyClipboard={copyClipboard}
                setSelectedTags={setSelectedTags}
                setTypeLocation={setTypeLocation}
                setLocationState={setLocationState}
                typeContainer={typeContainer}
                customStyleNavigationPopupsContainer={customStyleNavigationPopupsContainer}
                father={'asset'}
                assetRef={assetRef}
                financialRef={financialRef}
                productsOrServicesRelatedRef={productsOrServicesRelatedRef}
                documentsAssociatedRef={documentsAssociatedRef}
                complementaryRef={complementaryRef}
                parameterAssetRef={parameterAssetRef}
                setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
                tableType={tableType ? tableType : userData.type ? userData.type : null}
                assetTableId={contactTableId ? contactTableId : userData.tableId ? userData.tableId : tableId}
                saveParameter={saveParameter}
                showPopupNewAsset={showPopupNewAsset}
                setShowDeleteTableModalParameter={setShowDeleteTableModalParameter}
                setShowDeleteTableModalParameterPopup={setShowDeleteTableModalParameterPopup}
                setCurrentParameter={setCurrentParameter}
                reloadVariable={reloadVariable}
                setReloadVariable={setReloadVariable}
                assetId={assetId || userData._id}
                setCurrentLocalParameter={setCurrentLocalParameter}
                canEdit={canCreateTables}
                canDelete={canDeleteTables}
                setShowSelectAgentInTable={setShowSelectAgentInTable}
                setTalkToAIAssetInfoInTable={setTalkToAIAssetInfoInTable}
                />
            </div>
            <div style={{ pointerEvents: "auto" }}
              className={`${styles.newClientContainer} ${isAnimating ? styles.scaleDown : styles.scaleUp} ${typeContainer === "popup" && styles.newClientContainerPopup} `}
            >
              <form className={styles.formNewProduct} id="scrollContainer" style={customStyleFormNewProduct}>


                <div ref={assetRef} className={styles.sectionContact} style={customStyleSectionContact}>
                  <h5 id="assetIdentification">{t("assetIdentification")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.label}>
                      {" "}
                      <div className={styles.row}>
                        <EditableInput
                          label={t("name")}
                          nameInput={"name"}
                          placeholder={userData?.name || t("enterANameAsset")}
                          placeholderSpan={userData?.name || t("name")}
                          customInput={{maxWidth: typeContainer !== "popup" ? "100%" : "200px",
                            fontSize: typeContainer !== "popup" ? "14px" : "12px"
                          }}
                          isEditing={inputsEditing.name}
                          value={userData?.name}
                          showEditButton={canCreateTables}
                          inputVisible={true}
                          onSave={(e) => {
                            setUserData({
                              ...userData,
                              name: e.newValue,
                            });
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              name: !prev.name,
                            }))
                          }
                          newFormat={true}
                        ></EditableInput>
                        <div className={styles.categoryContainer}>
                        <p>{t("category")}</p>
                        <div className={styles.subTitleContainer}>
                        <p style={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}>{t('other')}</p>
                        <div className={styles.pencilContainer}>
                          <Pencil  onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              category: !prev.category,
                            }))
                          } />
                        </div>
                        </div>
                        {inputsEditing.category && (
                        <CustomDropdown
                        generalStyleFilterSort={{color: "#676767"}}
                        arrowColorCustom="#676767"
                        CustomDropdownOptionStyles={{color: "#676767"}}
                          options={categoryOptions}
                          selectedOption={userData?.category || t("otherServiceProduct")}
                          setSelectedOption={(e) => {
                            setUserData({
                              ...userData,
                              category: e,
                            });
                          }}
                        />
                        )}
                        </div>

                      </div>
                    </div>
                    <div className={styles.label}>
                      <EditableInput
                        label={t("description")}
                        nameInput={"descripcion"}
                        placeholder={t("specifiesCharacteristicsArticle")}
                        type="textarea"
                        isEditing={inputsEditing.description}
                        value={userData?.description}
                        customInput={{maxWidth: typeContainer !== "popup" ? "100%" : "200px",
                          fontSize: typeContainer !== "popup" ? "14px" : "12px"
                        }}
                        placeholderSpan={t("withoutDescription")}
                        inputVisible={true}
                        showEditButton={canCreateTables}
                        onSave={(e) => {
                          setUserData({
                            ...userData,
                            description: e.newValue,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            description: !prev.description,
                          }))
                        }
                        newFormat={true}
                      />
                    </div>

                    <div className={styles.label}>
                      <EditableInput
                        label={t("referenceCode")}
                        nameInput={"referenceCode"}
                        placeholder={"#"}
                        isEditing={inputsEditing.referenceCode}
                        value={userData?.referenceCode}
                        placeholderSpan={t("autogenerated")}
                        customInput={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}
                        showEditButton={canCreateTables}
                        inputVisible={true}
                        onSave={(e) => {
                          setUserData({
                            ...userData,
                            referenceCode: e.newValue,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            referenceCode: !prev.referenceCode,
                          }))
                        }
                        newFormat={true}
                      />
                    </div>

                    <div className={styles.label}>
                      <EditableInput
                        label={t("referenceUrl")}
                        nameInput={"referenceUrl"}
                        placeholderSpan={t("autogenerated")}
                        customInput={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}
                        placeholder={"#"}
                        isEditing={inputsEditing.referenceUrl}
                        value={typeof userData?.referenceUrl === "string" ? userData?.referenceUrl : userData?.referenceUrl?.[0]}
                        showEditButton={canCreateTables}
                        inputVisible={true}
                        onSave={(e) => {
                          setUserData({
                            ...userData,
                            referenceUrl: [e.newValue],
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            referenceUrl: !prev.referenceUrl,
                          }))
                        }
                        newFormat={true}
                      />
                    </div>

                    <div className={styles.infoContact}>
                      <div className={styles.label}>
                        <div className={styles.row}>
                          <CheckedInput
                            title={t("defaultProvider")}
                            text={t("checkIfYouProvideThisAsset")}
                            inputPlaceholder={t("searchAndSelectSuppliers")}
                            type={"supplier"}
                            showEditButton={canCreateTables}
                            value={userData?.provider_default}
                            valueChecked={userData?.provider_default_checked}
                            setShowNewContact={setShowNewContact}
                            showNewContact={showNewContact}
                            setValueState={handleCheckedInputs}
                            titleH5={true}
                            fieldName="provider_default"
                            valueCheckedName={"provider_default_checked"}
                            typeContainer={typeContainer}
                            userData={userData}
                            setUserData={setUserData}
                          />


                          <div className={styles.locationContainer}>
                            <p className={styles.titleH5}>{t("location")}</p>
                            <button onClick={(e) => {
                              if (canCreateTables) {
                                e.stopPropagation()
                                e.preventDefault()

                                setTypeLocation('location')
                                if (typeContainer === "popup") {
                                  dispatch(setShowModal({type: 'addLocation', userData: {tableId: userData.tableId, selectedLocation: userData.selectedLocation},
                                  billingDetails: billingDetails}))
                                } else {
                                  setLocationState(true)
                                }
                              }
                            }}
                              disabled={!canCreateTables}>
                              {t("addLocation")}
                            </button>
                            <EditableInput
                              label={t("")}
                              nameInput={"location"}
                              customInput={{fontSize: typeContainer !== "popup" ? "14px" : "12px", maxWidth: typeContainer !== "popup" ? "100%" : "200px"}}
                              placeholder={t("location1")}
                              isEditing={inputsEditing.location}
                              value={userData?.location }
                              // value={userData?.selectedLocation ? `${userData?.selectedLocation?.address}, ${userData?.selectedLocation?.zipCode}, ${userData?.selectedLocation?.population}, ${userData?.selectedLocation?.province}, ${userData?.selectedLocation?.country}` : ""}
                              showEditButton={canCreateTables}
                              sameLine={true}
                              inputVisible={true}
                              pencilPetit={true}
                              onSave={(e) => {
                                setUserData({
                                  ...userData,
                                  location: e.newValue,
                                });
                              }}
                              onClick={() =>
                                setInputsEditing((prev) => ({
                                  ...prev,
                                  location: !prev.location,
                                }))
                              }
                              newFormat={true}
                            />
                          </div>
                        </div>
                      </div>

                    </div>

                    <div className={styles.label}>
                      <p className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("tables")}</p>
                      <div className={styles.tableSelectedMain}>
                        {tableSelected?.length > 0 && tableSelected?.map(tab => (
                          <div key={tab.id} className={styles.tableSelectedContainer}>
                            <div className={styles.tableSelectedContainerIcon}>
                              {typeIcons[tab.type]}
                            </div>
                            <div>
                              <span>{tab.name || 'No tiene nombre'}</span>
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
              options={customTableDataMap.filter(tab => tab?.type == "assets")}
              selectedOption={dropdownTable || t("selectTable")}
              setSelectedOption={setDropdownTable}
              handleOptionClickTable={handleOptionClickTable}
              editable={canCreateTables}
              handleOptionClickCreateTable={handleOptionClickCreateTable}
              father={"nameAndId"}
              colorForTypes={colorForTypes}
              tableSelected={tableSelected.map(tab => tab.id)}
              placeholder={t("selectTable")}
              customSelectedOption={{
                color:"#676767",
              }}
              textStyles={{
                fontSize:"12px",
                color:"#676767",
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
                <div ref={financialRef} className={styles.sectionContact} style={customStyleSectionContact}>
                  <h5 id="financialInformation">{t("financialInformation")}</h5>
                  <div className={`${styles.infoLabelFinancial} ${styles.infoLabelIdentification}`}>
                    <div className={styles.row}>
                    <div className={styles.categoryContainer}>
                        <p>{t("type")}</p>
                        <div className={styles.subTitleContainer}>
                        <p style={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}>{t('purchaseSaleGenerated')}</p>
                        <div className={styles.pencilContainer}>
                          <Pencil  onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              typeFinancialInformation: !prev.typeFinancialInformation,
                            }))
                          } />
                        </div>
                        </div>
                        {inputsEditing.typeFinancialInformation && (
                        <CustomDropdown
                        generalStyleFilterSort={{color: "#676767"}}
                        arrowColorCustom="#676767"
                        CustomDropdownOptionStyles={{color: "#676767"}}
                          options={typeOptions}
                          selectedOption={userData?.typeFinancialInformation || t("selectAnOption")}
                          setSelectedOption={(e) => {
                            setUserData({
                              ...userData,
                              typeFinancialInformation: e,
                            });
                          }}
                        />
                        )}
                        </div>
<div className={styles.categoryContainer}>
                        <p>{t("purchaseAndSale")}</p>
                        <div className={styles.subTitleContainer}>
                        <p style={{fontSize: typeContainer !== "popup" ? "14px" : "12px"}}>{t(userData?.typeFinancialInformation) || t("unclassified")}</p>
                        <div className={styles.pencilContainer}>
                          <Pencil  onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              [userData?.typeFinancialInformation]: !prev?.[userData?.typeFinancialInformation],
                            }))
                          } />
                        </div>
                        </div>
                        {inputsEditing?.[userData?.typeFinancialInformation] && (
                        <CustomDropdown
                        generalStyleFilterSort={{color: "#676767"}}
                        arrowColorCustom="#676767"
                        CustomDropdownOptionStyles={{color: "#676767"}}
                        father="typeIncome"

                          options={userData?.typeFinancialInformation === "purchaseAndExpense" ? expenseTypeOptions : userData?.typeFinancialInformation === "saleAndGenerated" ? incomeTypeOptions : []}
                          selectedOption={userData?.[userData?.typeFinancialInformation] ||{title:t("selectAnOption")}}
                          setSelectedOption={(e) => {
                            setUserData({
                              ...userData,
                              [userData?.typeFinancialInformation]: e,
                            });
                          }}
                        />
                        )}
                        </div>
                    </div>

                    <div className={styles.row}>
                      <EditableInput
                        label={t("baseImport")}
                        info={t("retailPriceWithoutVat")}
                        customInfo={{fontSize: "12px", color: "#666666 !important"}}
                        nameInput={"baseImport"}
                        placeholder={"0.0"}
                        isEditing={inputsEditing.baseImport}
                        rigthText={t("retailPriceWithoutVat")}
                        value={userData?.baseImport}
                        placeholderSpan={"0.00"}
                        showEditButton={canCreateTables}
                        type="number"
                        inputVisible={true}
                        onSave={(e) => {
                          setUserData({
                            ...userData,
                              baseImport: e.newValue,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            baseImport: !prev.baseImport,
                          }))
                        }
                        newFormat={true}
                      />
                      <div className={styles.taxRetentionContainer}>
                        <div className={styles.customLabel}>
                          <p className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("tax")}</p>
                          <Button
                            type="transparent"
                            disabledOption={!canCreateTables}
                            action={() => {
                              if (canCreateTables) {
                                if (typeContainer === "popup") {
                                  dispatch(setShowModal({type: "taxQuantity", father: "newAsset", taxQuantity: userData.taxQuantity}))
                                } else {
                                  setTaxState(true)
                                }
                              }
                            }}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid #ced4da",
                              background: "#fafafa",
                              width: "100%",
                              justifyContent: "start",
                              padding: "4px",
                              fontSize: "12px"
                            }}
                          >
                            {t("addTax")}
                          </Button>
                          <div className={styles.infoCustomLabel}>
                            {!editingTax ? (
                              <span className={styles.spanGrey}>{userData?.taxQuantity?.quantity || "21.00"}%</span>
                            ) : (
                              <input
                                className={styles.numberInput}
                                type="number"
                                value={userData?.taxQuantity?.quantity}
                                placeholder={"21.00"}
                                onChange={(e) => {
                                  if (
                                    e.target.value >= 0 &&
                                    e.target.value <= 100
                                  ) {
                                    setUserData({
                                      ...userData,
                                      taxQuantity: { quantity: e.target.value },
                                    });
                                  }
                                }}
                                min={0}
                                max={100}
                                disabled={!editingTax}
                              />
                            )}

                            {canCreateTables && (
                              <div className={styles.btnContainer}>
                                <Button
                                  type="button"
                                  action={() => setEditingTax((prev) => !prev)}
                                >
                                  <Pencil />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className={styles.customLabel}>
                          <p className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("retention")}</p>
                          <Button
                            type="transparent"
                            disabledOption={!canCreateTables}
                            action={() => {
                              if (canCreateTables) {
                                if (typeContainer === "popup") {
                                  dispatch(setShowModal({type: "discountQuantity", father: "newAsset", discountQuantity: userData.retentionQuantity, typeVariable: "retention"}))
                                  dispatch(setTypeVariableOfAddDiscount("retention"))
                                } else {
                                  setDiscountState(true)
                                }
                              }
                            }}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid #ced4da",
                              background: "#fafafa",
                              width: "100%",
                              justifyContent: "start",
                              padding: "4px",
                              fontSize: "12px"
                            }}
                          >
                            {t("addRetention")}
                          </Button>
                          <div className={styles.infoCustomLabel}>
                            {!retention ? (
                              <span className={styles.spanGrey}>{userData?.retentionQuantity?.quantity || "15.00"}%</span>
                            ) : (
                              <input
                                className={styles.numberInput}
                                type="number"
                                value={userData?.retentionQuantity?.quantity}
                                placeholder={"15.00"}
                                onChange={(e) => {
                                  if (
                                    e.target.value >= 0 &&
                                    e.target.value <= 100
                                  ) {
                                    setUserData({
                                      ...userData,
                                      retentionQuantity: { quantity: e.target.value },
                                    });
                                  }
                                }}

                                min={0}
                                max={100}
                                disabled={!retention}
                              />
                            )}

                            {
                              canCreateTables && (
                                <div className={styles.btnContainer}>
                                  <Button
                                    type="button"
                                    action={() => setRetention((prev) => !prev)}
                                  >
                                    <Pencil />
                                  </Button>
                                </div>
                              )
                            }
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={styles.row}>
                      <CheckedInput
                        title={t("costproduction")}
                        text={t("checkIfYouWantAddCostProduction")}
                        setValueState={handleCheckedInputs}
                        fieldName="costProduction"
                        value={userData?.costProduction}
                        valueChecked={userData?.costProduction_checked}
                        valueCheckedName={"costProduction_checked"}
                        titleH5={true}
                        showEditButton={canCreateTables}
                      />
                    </div>

                    <div className={styles.row}>
                      <CheckedInput
                        title={t("recommendedRetailPrice")}
                        text={t("checkIfYouwWantAddRecommendedPrice")}
                        setValueState={handleCheckedInputs}
                        fieldName="retail_price"
                        value={userData?.retail_price}
                        valueChecked={userData?.retail_price_checked}
                        valueCheckedName={"retail_price_checked"}
                        titleH5={true}
                        showEditButton={canCreateTables}
                      />
                      <CheckedInput
                        title={t("supplement")}
                        text={t("checkIfYouWantAddSurchage")}
                        setValueState={handleCheckedInputs}
                        fieldName="supplement"
                        value={userData?.supplement}
                        valueChecked={userData?.supplement_checked}
                        valueCheckedName={"supplement_checked"}
                        titleH5={true}
                        showEditButton={canCreateTables}
                      />
                    </div>
                  </div>
                </div>
                <div ref={productsOrServicesRelatedRef} className={`${styles.sectionContact} ${typeContainer === "popup" ? styles.sectionProductsOrServicesRelatedPopup : ""}`} style={customStyleSectionContact}>
                  <div className={styles.headerRow}>
                    <h5 id="productsOrServicesRelated">{t("productsOrServicesRelated")}</h5>
                    {!productsOrServicesRelatedHeaderShow && canCreateTables && typeContainer === "popup" && (
                        <Button headerStyle={{
                          borderRadius: "50px",
                          width: "100%",
                        }} type="white" action={() => setProductsOrServicesRelatedHeaderShow(true)}>{t("addAssetRelated")}</Button>
                      )}
                      {productsOrServicesRelatedHeaderShow && canCreateTables && typeContainer === "popup" &&
                        <Button headerStyle={{
                          borderRadius: "50px",
                          color: "white",
                          width: "100%",
                        }} action={() => {
                          setUserData({ ...userData, productsOrServicesRelated: productsOrServicesRelatedTable })
                          setProductsOrServicesRelatedHeaderShow(false)
                        }}>{t("save")}</Button>}
                    <div className={styles.headerContent}>
                      {productsOrServicesRelatedHeaderShow && (
                        <>
                          <div className={styles.inputAndVariableListContainer}>
                            <SearchIconWithIcon
                              onFocusP={() => setShowVariableListModal(true)}
                              onBlurP={() => setShowVariableListModal(false)}
                              searchTerm={searchTerm1}
                              setSearchTerm={setSearchTerm1}
                              placeholder={t("productsOrServicesRelatedDescription")}
                              ref={searchTermRef1}
                            />
                            {showVariableListModal && (
                              <VariableListModal
                                type="typeOfAsset"
                                searchTerm={searchTerm1}
                                setShowVariableListModal={setShowVariableListModal}
                                setShowVariableModal={setShowVariableModal2}
                                fromAutomateOut={false}
                                setSelectedVariable={setSelectedVariable}
                                customStyles={{
                                  left: "0", top: "inherit", minWidth: "200px", width: "100%",
                                }}
                              />
                            )}
                          </div>


                          <div className={styles.searchAndPopupContainer}>

                            <SearchIconWithIcon
                              onFocusP={() => setShowContactPopupProductsOrServicesRelated(true)}
                              onBlurP={() => setShowContactPopupProductsOrServicesRelated(false)}
                              searchTerm={searchTerm}
                              setSearchTerm={setSearchTerm}
                              placeholder={t("searchForAssetsRelated")}
                              ref={searchTermRef}
                            />
                            {showContactPopupProductsOrServicesRelated && (
                              <ContactsPopup
                                ref={contactsOfProductsOrServicesRelatedRef}
                                handleSelectItem={handleContactPopupClickProductsOrServicesRelated}
                                setShowNewContact={setShowContactPopupProductsOrServicesRelated}
                                type="asset"
                                father={"productsOrServicesRelated"}
                                currentAsset={userData?._id}
                                inputValue={searchTerm}
                                customStyle={{
                                  bottom: "inherit",
                                }}
                                setNewAsset={setShowNewAssetProductsOrServicesRelated}
                                showModal={true}
                              />
                            )}
                          </div>
                        </>
                      )}
                      {!productsOrServicesRelatedHeaderShow && canCreateTables && typeContainer !== "popup" && (
                        <Button headerStyle={{
                          borderRadius: "50px",
                        }} type="white" action={() => setProductsOrServicesRelatedHeaderShow(true)}>{t("addAssetRelated")}</Button>
                      )}
                      {productsOrServicesRelatedHeaderShow && canCreateTables && typeContainer !== "popup" &&
                        <Button headerStyle={{
                          borderRadius: "50px",
                          color: "white",
                        }} action={() => {
                          setUserData({ ...userData, productsOrServicesRelated: productsOrServicesRelatedTable })
                          setProductsOrServicesRelatedHeaderShow(false)
                        }}>{t("save")}</Button>}
                    </div>
                  </div>
                  <div className={styles.searchContainer}>
                    <SearchIconWithIcon
                      searchTerm={searchTerm2}
                      setSearchTerm={setSearchTerm2}
                      slash={true}
                      ref={searchTermRef2}

                    />
                  </div>

                  <div className={styles.infoLabelIdentification}>

                    <DynamicTable
                      columns={[
                        { label: t("nameOrDescription"), key: "nameOrDescription" },
                        { label: t("type"), key: "typeOfAsset" },
                        { label: t('baseImport'), key: "baseImport" },
                        { label: t('referenceCode'), key: "referenceCode" },
                        { label: t('tax'), key: "tax" },
                        { label: t(' '), key: "actions" },
                      ]}
                      ref={dynamicTableRef}
                      data={
                        productsOrServicesRelatedTable
                      }
                      renderRow={renderRowproductsOrServicesRelated}
                      hideCheckbox={true}
                      hideBorder={true}
                    />
                  </div>

                </div>

                <div ref={documentsAssociatedRef} className={`${styles.sectionContact} ${typeContainer === "popup" ? styles.sectionProductsOrServicesRelatedPopup : ""}`} style={customStyleSectionContact}>
                  <div className={styles.headerRow}>
                    <h5 id="productsOrServicesRelated">{t("documentsAssociated")}</h5>
                    { typeContainer !== "popup" && (
                    <div className={styles.headerContent}>
                      <input type="text" placeholder={t("productsOrServicesRelatedDescription")} />
                      <SearchIconWithIcon
                        searchTerm={searchTerm3}
                        setSearchTerm={setSearchTerm3}
                        placeholder={t("searchForAssetsRelated")}
                        ref={searchTermRef3}
                      />

                      {canCreateTables && (
                        <Button headerStyle={{
                          borderRadius: "50px",
                        }} type="white" action={() => { }}>{t("addAssetRelated")}</Button>
                      )}
                    </div>
                    )}
                  </div>
                  { typeContainer !== "popup" && (
                  <div className={styles.searchContainer}>
                    <SearchIconWithIcon
                      searchTerm={searchTerm4}
                      setSearchTerm={setSearchTerm4}
                      slash={true}
                      ref={searchTermRef4}

                    />
                  </div>
                  )}

                  { typeContainer !== "popup" && (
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
                  </div> )}
                </div>
              </form>
            </div>

          </div>
        </ModalTemplate>
        { typeContainer === "popup" && (
          <div className={styles.buttonSaveContainer} style={{bottom: typeContainer === "popup" ? `${Math.abs(globalIsAtBottom) + 5}px`: ""}}>

          <Button headerStyle={{
            borderRadius: "8px",
            width: "90%",
          }} action={() => {
            handleCreateAsset()
          }}> <SaveIcon />{t("save")}</Button>
          </div>
        )}
      </div>
      {taxState && (
        <AddTax
          setShowTaxModal={setTaxState}
          showTaxModal={taxState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setTaxQuantity={handleTaxQuantityChange}
          fatherSelectedTax={userData.taxQuantity}
        />
      )}
      {locationState && (
        <AddLocation
          setShowLocationModal={setLocationState}
          showLocationModal={locationState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setLocation={(location) => {
            typeLocation == 'parameter' ? setLocationParameter(location) :
              setUserData((prev) => ({
                ...prev,
                name_store: location,
              }))
          }}
          setUserData={setUserData}
          userData={userData}
          setBillingDetails={setBillingDetails}
          billingDetails={billingDetails}
          showButtonsOptions={false}
          setlocationParameters={setLocationParameter}
          tableDataMap={tableDataMap}
        />
      )}

      {deleteCategory &&
        <DeleteChatAgents
          user={user}
          setDeleteChats={setDeleteCategory}
          handleDeleteCategory={handleDeleteCategory}
          deleteCategory={deleteCategory}
          type={'newAsset'}
        />}
      {showDeleteAsset &&
        <DeleteChatAgents
          user={user}
          setDeleteChats={setShowDeleteAsset}
          handleDeleteCategory={handleDeleteAsset}
          deleteCategory={showDeleteAsset}
          setShowDeleteTableModal={setShowDeleteAsset}
          type={'asset'}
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
      {discountState && (
        <AddDiscount
          setShowDiscountModal={setDiscountState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setDiscountQuantity={handleDiscountQuantityChange}
          fatherSelectedDiscount={userData.retentionQuantity}
          typeVariable={"retention"}
        />
      )}
      {showVariableModal && (
        <VariableModal
          VariableModal={showVariableModal}
          setShowVariableModal={setShowVariableModal}
          type={"category"}
          uniqueVariable={true}
          setConfiguration={setUserData}
          configuration={userData}
        />
      )}
      {showVariableModal2 && (
        <VariableModal
          VariableModal={showVariableModal2}
          setShowVariableModal={setShowVariableModal2}
          type={"typeOfAsset"}
          uniqueVariable={true}
          setConfiguration={(newTypeOfAsset) => updateTypeOfAssetVariables(newTypeOfAsset)}
          configuration={userData}
        />
      )}

      {showCreateParameter && (
        <CreateParameterPopup
          saveParameter={saveParameter}
          updateParameter={updateParameter}
          setShowCreateParameter={setShowCreateParameter}
          setState={setUserData}
          setLocationState={setLocationState}
          setTypeLocation={setTypeLocation}
          locationParameter={locationParameter}
          setLocationParameter={setLocationParameter}
          initialParameterType={currentLocalParameter?.type || null}
          setInitialParameterType={setInitialParameterType}
          setCurrentParameter={setCurrentLocalParameter}
          currentParameter={currentLocalParameter}
          data={userData}
        />
      )}

      {showDeleteTableModalParameter && (
        <DeleteChatAgents
          user={user}
          variant={'confirm'}
          type={'parameterGlobal'}
          parametersGlobals={tableView?.variables || []}
          deleteParameterDB={deleteParameterDB}
          showDeleteTableModal={showDeleteTableModalParameter}
          setShowDeleteTableModal={setShowDeleteTableModalParameter}
        />
      )}
      {showNewAssetProductsOrServicesRelated && (
        <NewAsset
          setShowNewAsset={() => setShowNewAssetProductsOrServicesRelated(false)}
          father={"productsOrServicesRelated"}
        />
      )}
    </div>
  );
};

export default NewProduct;
