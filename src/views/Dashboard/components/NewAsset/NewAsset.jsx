import React, { useEffect, useRef, useState } from "react";

import styles from "./NewAsset.module.css";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import { ParametersLabel } from "../ParametersLabel/ParametersLabel";
import Button from "../Button/Button";
import NewTag from "../NewTag/NewTag";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as Lupa } from "../../assets/searchGray.svg"
import { ReactComponent as IconContact } from "../HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../../assets/tableDefaultIconGreen.svg";
import { ReactComponent as IconAsset } from "../HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as IconFolder } from "../../assets/folderClosed.svg";
import { ReactComponent as AcceptedIcon } from "../../assets/acceptedIcon.svg";
import { ReactComponent as StripePaidIcon } from "../../assets/stripePaidIcon.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";
import optionDots from "../../assets/optionDots.svg";

import ImageEmpty from "../../assets/ImageEmpty.svg";
import { getOneContact } from "../../../../actions/contacts";
import { useDispatch, useSelector } from "react-redux";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import AddTax from "../AddTax/AddTax";
import AddDiscount from "../AddDiscount/AddDiscount";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import {
  createAsset,
  deleteAssets,
  updateAsset,
  getAsset,
} from "../../../../actions/assets";
import useCloseOnEsc from "../../../../utils/useClose";
import { getAllDocsByContact } from "../../../../actions/docs";
import { useTranslation } from "react-i18next";
import { setAsset, setFatherNewAsset } from "../../../../slices/assetsSlices";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import VariableModal from "../VariableModal/VariableModal";
import Location from "../CreateParameterPopup/types/Location";
import { useNavigate, useParams } from "react-router-dom";
import AddLocation from "../AddLocation/AddLocation";
import SkeletonScreen from "../SkeletonScreen/SkeletonScreen";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import DeleteButton from "../DeleteButton/DeleteButton";
import CreateParameterPopup from "../CreateParameterPopup/CreateParameterPopup";
import { createTable, createTableData, createVariable,
   getTableDataById, getTableDataFiltered, getTables,
    getVariable, refreshTableInfo, updateTableData,
     createVariableTableData, deleteRowTable, updateVariableTableData } from "../../../../actions/user";
import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import { setContactTableId } from "../../../../slices/contactsSlices";
import VariableListModal from "../VariableListModal/VariableListModal";
import NewAsset from "../NewAsset/NewAsset";
import { setShowModal } from "../../../../slices/userSlices";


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
  showEditButton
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
    setSelectedContact(contact);
    setValueState(fieldName, contact?.contactName);
    setIsFocused(false);
  };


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
      {titleH5 && title && <h5 className={styles.titleH5}>{title}</h5>}
      { title && !titleH5 && <p>{title}</p>}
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
        <span>{text}</span>
      </div>

      {isChecked && (
        <div className={styles.inputDefaultProvider}> 
       { !value && type === "supplier" && <div className={styles.searchIconContainer}>
          <Lupa />
          </div>}
        <input
          type="text"
          placeholder={inputPlaceholder || t("0.0")}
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
          type="asset"
          father={"newAsset"}
          inputValue={value}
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

}) => {
  const [showVariableModal, setShowVariableModal] = useState(false);
  const [showCreateParameter, setShowCreateParameter] = useState(false)
  const { t } = useTranslation("Assets");
  const { assetId } = useParams();
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAnimatingModal, setIsAnimatingModal] = useState(false);
  const { asset, fatherNewAsset, idFatherNewAsset } = useSelector((state) => state.assets);
  const { category, user, tableDataMap, tables } = useSelector(state => state.user)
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

  const updateParameter = async (parameter, tableId) => {


    await dispatch(updateVariableTableData({tableId: userData.tableId,
      mainId: tableDataMap[userData.tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
       data: {editParameter: {name: parameter.name, id: parameter.id, parameter: parameter}}}))
     await dispatch(getTableDataFiltered({tableId: userData.tableId}))
    //  setReloadVariable(true)
      if(parameter.name === "locations"){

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

  }

  useEffect(() => {
    if(currentLocalParameter){
      setInitialParameterType(currentLocalParameter?.type)
    }
  }, [currentLocalParameter])

  useEffect(() => {

    if(productsOrServicesRelatedTableBackup?.length < productsOrServicesRelatedTable?.length){
      setProductsOrServicesRelatedTableBackup(productsOrServicesRelatedTable)
    }
    if(productsOrServicesRelatedTableBackup.length > 0){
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
    if(isAssetAlreadyInTable){
      return
    }else{
      let newAsset = asset
      if(selectedVariable?.typeOfAsset?.title){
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
    if(tableSelected.find(tab => tab.id === option.id)){
      setTableSelected(tableSelected.filter(tab => tab.id !== option.id))
      setUserData((prev) => ({
        ...prev,
        tablesSelected: tableSelected.filter(tab => tab.id !== option.id)
      }))
    }else{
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
    folder:<IconFolder />,
  };

  const handleDeleteTable = (id) => {
    setTableSelected(tableSelected.filter(tab => tab.id !== id))
    setUserData((prev) => ({
      ...prev,
      tablesSelected: tableSelected.filter(tab => tab.id !== id)
    }))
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
    if (reloadVariable) {
      setUserData((prev) => ({
        ...prev,
        ...tableDataMap[tableId]?.find(tab => tab._id === userData._id)
      }))
      setReloadVariable(false)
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
    if(userData?.tablesSelected?.length > 0 && tableSelected?.length === 0){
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
    if (!asset && assetId && father !== "productsOrServicesRelated") {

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

        setUserData(response.payload.data);
        setUserData((prev) => ({
          ...prev,
          docs: responseDoc?.payload?.docs
        }))
        response.payload.data &&
          response.payload.data.selectedTags &&
          setSelectedTags([...response.payload.data.selectedTags]);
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
    if(!fatherNewAsset) dispatch(setFatherNewAsset('tables'))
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
    if(typeVariable === "retention") setUserData((prev) => ({ ...prev, retentionQuantity: newDiscountQuantity }));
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
    if(userData?.productsOrServicesRelated?.length > 0 && productsOrServicesRelatedTable?.length == 0){
      setProductsOrServicesRelatedTable(userData.productsOrServicesRelated)
    } 
  }, [userData.productsOrServicesRelated])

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
    if (isGlobalTables) {
      createData(tableId, headers, userData, 'assets');
      setShowNewContact(false);
    } else {
      let action;
      if (asset && Object.keys(asset).length > 0) {
        action = updateAsset({
          id: userData?._id,
          assetData: userData,
        });
        await dispatch(updateTableData({ tableId: userData.tableId,data: userData }));
        await dispatch(getTableDataFiltered({ tableId: userData.tableId }));


      } else {
        const fn = async () => {
          let filteredTable
          const res = await dispatch(getTables())
          let tables = res?.payload?.tables

          let oldestContactTable = null;

          if (tables.length === 0) {
            await dispatch(createTable({ headers: headerTable, name: "", type: "assets" }));
            const res = await dispatch(getTables())
            tables = res?.payload?.tables
          }

          for (let table of tables) {
            if (table.type === "assets") {
              if (
                !oldestContactTable ||
                new Date(table.createdAt) < new Date(oldestContactTable.createdAt)
              ) {
                oldestContactTable = table;
                filteredTable = table
              }
            }
          }


          if (!filteredTable) {
            await dispatch(createTable({ headers: headerTable, name: "", type: "assets" }));
            const res = await dispatch(getTables())
            tables = res?.payload?.tables

            for (let table of tables) {
              if (table.type === "assets") {
                if (
                  !oldestContactTable ||
                  new Date(table.createdAt) < new Date(oldestContactTable.createdAt)
                ) {
                  oldestContactTable = table;
                  filteredTable = table
                }
              }
            }
          }
          await dispatch(
            createTableData({ tableId: filteredTable._id, headers: filteredTable.headers, data: userData, type: 'assets' })
          ); await dispatch(refreshTableInfo({ tableId: filteredTable._id }))

          await dispatch(getTableDataFiltered({
            tableId: filteredTable._id,
          }));
        }
        fn()
      }

    }

    handleCloseNewClient();
  };
  const handleDelete = async () => {
    setShowDeleteAsset(true)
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
  const searchDocsByAsset = async () => {
    const response = await dispatch(
      getAllDocsByContact({
        contactId: asset?.contactId,
        search: "",
        limit: 10,
        skip: 0,
      })
    );

    if (response.payload) {
      setMockDocs(response.payload.docs);
    }
  };
  useEffect(() => {
    searchDocsByAsset();
  }, [asset]);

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
           ( row.baseImport || "00,00") + " EUR"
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
                action={() =>handleEditProductsOrServicesRelated(row)
                  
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
              onChange={() => {}}
              onClick={(e) => {
                e.stopPropagation();
              }}
              // checked={contactSelected?.[tableId]?.includes(row._id)}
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
              <IconDocument/>
              <p> {row.document}</p>
              </div>
              <Button
              headerStyle={{
                color:"white",
                padding:"4px",
                fontSize:"10px",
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
          {row.state === "paid" ? <StripePaidIcon/> : <AcceptedIcon/>}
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


  const handleBtnsActions = (type) => {
    if (!userData) return;

    const { companyPhoneNumber, webSite, companyEmail } = userData;
    switch (type) {
      case 'clipboard':
        navigator.clipboard.writeText(window.location.href)
          .then(() => console.log('URL copiada al portapapeles'))
          .catch((err) => console.error('Error al copiar al portapapeles:', err));
        setCopyclipboard(true)
        setTimeout(() => {
          setCopyclipboard(false)
        }, 5000);
        break;

      case 'callPhoneNumber':
        if (companyPhoneNumber?.length > 0) {
          const { code, number } = companyPhoneNumber[0];
          window.location.href = `tel:${code}${number}`;
        }
        break;

      case 'website':
        if (webSite) {
          const formattedWebsite = webSite.startsWith('http://') || webSite.startsWith('https://')
            ? webSite
            : `https://${webSite}`;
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
      parameter: parameter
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
          assetId={asset?._id}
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
                assetId={assetId}
                setCurrentLocalParameter={setCurrentLocalParameter}
                canEdit={canCreateTables}
                canDelete={canDeleteTables}
              />
            </div>
            <div style={{ pointerEvents: "auto" }}
              className={`${styles.newClientContainer} ${isAnimating ? styles.scaleDown : styles.scaleUp}`}
            >
              <form className={styles.formNewProduct} id="scrollContainer" style={customStyleFormNewProduct}>
                {/* <div className={styles.contactinfo} style={customStyleContactinfo}>

                  <div className={styles.columnRightContactInfo} style={customStyleColumnRightContactInfo}>



                    <div className={`${styles.typeClient}`}>
                      {category?.assets ? (
                        category?.assets?.map((cat, index) => (
                          <React.Fragment key={cat}>
                            <button
                              className={`${styles.categoryButton} ${type == cat && styles.selected}`}
                              onClick={() => {
                                setUserData((prev) => ({
                                  ...prev,
                                  type: cat,
                                }));
                                setType(cat);
                                if (cat === "other") {
                                  setShowInput(true);
                                } else {
                                  setShowInput(false);
                                }
                              }}
                              type="button"
                            >
                              {t(cat)}

                              {cat !== "other" &&
                                cat !== "service" &&
                                cat !== "product" && (
                                  <div className={styles.deleteButtonContainer}>
                                    <DeleteButton
                                      action={(e) => {
                                        e.stopPropagation();
                                        setDeleteCategory(cat)
                                      }}
                                    />
                                  </div>
                                )}
                            </button>

                            {index === 0 && showInput && (
                              <input
                                value={inputValue}
                                ref={inputRef}
                                type="text"
                                onChange={(event) =>
                                  setInputValue(event.target.value)
                                }
                                placeholder="Nueva categoria"
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    handleCategory();
                                  }
                                }}
                                style={{
                                  marginLeft: "8px",
                                  background: "white",
                                  width: "fit-content",
                                  outline: "none",
                                  border: "none",
                                }}
                              />
                            )}
                          </React.Fragment>
                        ))
                      ) : (
                        <>
                          <button
                            className={type == t("other") && styles.selected}
                            onClick={() => {
                              setUserData((prev) => ({
                                ...prev,
                                type: t("other"),
                              }));
                              setType(t("other"));
                            }}
                            type="button"
                          >
                            {t("other")}
                          </button>

                          <button
                            className={type == t("service") && styles.selected}
                            onClick={() => {
                              setUserData((prev) => ({
                                ...prev,
                                type: t("service"),
                              }));
                              setType(t("service"));
                            }}
                            type="button"
                          >
                            {t("service")}
                          </button>
                          <button
                            className={type == t("product") && styles.selected}
                            onClick={() => {
                              setUserData((prev) => ({
                                ...prev,
                                type: t("product"),
                              }));
                              setType(t("product"));
                            }}
                            type="button"
                          >
                            {t("product")}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div> */}

                <div ref={assetRef} className={styles.sectionContact} style={customStyleSectionContact}>
                  <h5 id="assetIdentification">{t("assetIdentification")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.label}>
                      {" "}
                        <div className={styles.row}>
                        <EditableInput
                          label={t("name")}
                          nameInput={"name"}
                          placeholderInput={userData?.name || t("enterANameAsset")}
                          placeholderSpan={userData?.name || t("name")}
                          isEditing={inputsEditing.name}
                          value={userData?.name}
                          showEditButton={canCreateTables}
                          inputVisible={true}
                          onChange={(e) => {
                            setUserData({
                              ...userData,
                              name: e.target.value,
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
                          <EditableInput
                          label={t("category")}
                          nameInput={"category"}
                          placeholderInput={userData?.category || t("otherServiceProduct")}
                          placeholderSpan={userData?.category || t("other")}
                          isEditing={inputsEditing.category}
                          value={userData?.category}
                          showEditButton={canCreateTables}
                          onChange={(e) => {
                            setUserData({
                              ...userData,
                              category: e.target.value,
                            });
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
                    <div className={styles.label}>
                      <EditableInput
                        label={t("description")}
                        nameInput={"descripcion"}
                        placeholderInput={t("specifiesCharacteristicsArticle")}
                        type="textarea"
                        isEditing={inputsEditing.description}
                        value={userData?.description}
                        placeholderSpan={t("withoutDescription")}
                        inputVisible={true}
                        showEditButton={canCreateTables}
                        onChange={(e) => {
                          setUserData({
                            ...userData,
                            description: e.target.value,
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
                        placeholderInput={"#"}
                        isEditing={inputsEditing.referenceCode}
                        value={userData?.referenceCode}
                        placeholderSpan={t("autogenerated")}
                        showEditButton={canCreateTables}
                        inputVisible={true}
                        onChange={(e) => {
                          setUserData({
                            ...userData,
                            referenceCode: e.target.value,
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
                        placeholderInput={"#"}
                        isEditing={inputsEditing.referenceUrl}
                        value={userData?.referenceUrl}
                        showEditButton={canCreateTables}
                        inputVisible={true}
                        onChange={(e) => {
                          setUserData({
                            ...userData,
                            referenceUrl: e.target.value,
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
                            inputPlaceholder={ t("searchAndSelectSuppliers")}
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
                          />

                          {/* <div className={styles.customLabel}>
                            <p>{t("storeOrWarehouse")}</p>
                            <Button
                              type="transparent"
                              action={() => {
                                setTypeLocation('location')
                                setLocationState(true)
                              }}
                              headerStyle={{
                                borderRadius: "3.2px",
                                border: " 1px solid var(--ced4da-border)",
                                background: "var(--fa-background)",
                                width: "100%",
                                justifyContent: "start",
                              }}
                            >
                              {t("addLocation")}
                            </Button>
                            <div className={styles.infoCustomLabel}>
                              {!editingLocation ? (
                                <span>
                                  {typeof userData?.name_store === "object"
                                    ? userData?.name_store?.email
                                    : userData?.name_store || t("nameStore")}
                                </span>
                              ) : (
                                <input
                                  type="text"
                                  value={
                                    typeof userData?.name_store === "object"
                                      ? userData.name_store.email
                                      : userData.name_store
                                  }
                                  placeholder={t("nameStore")}
                                  onChange={(e) => {
                                    setUserData({
                                      ...userData,
                                      name_store: e.target.value,
                                    });
                                  }}
                                  disabled={!editingLocation}
                                />
                              )}

                              <div className={styles.btnContainer}>
                                <Button
                                  type="button"
                                  action={() =>
                                    setEditingLocation((prev) => !prev)
                                  }
                                >
                                  <Pencil />
                                </Button>
                              </div>
                            </div>
                          </div> */}
        <div className={styles.locationContainer}>
                        <h5 className={styles.titleH5}>{t("location")}</h5>
                        <button onClick={(e) => {
                          if(canCreateTables){
                          e.stopPropagation()
                          e.preventDefault()
                          setTypeLocation('location')
                          setLocationState(true)
                          }
                        }}
                        disabled={!canCreateTables}>
                         {t("addLocation")}
                        </button>
                        <EditableInput
                        label={t("")}
                        nameInput={"location"}
                        placeholderInput={t("location1")}
                        isEditing={inputsEditing.location}
                        value={userData?.location}
                        showEditButton={canCreateTables}
                        pencilPetit={true}
                        onChange={(e) => {
                          setUserData({
                            ...userData,
                            location: e.target.value,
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
                        <h5 className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("tables")}</h5>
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
              options={customTableDataMap}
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
              // generalStyleFilterSort={{
              //   background: "transparent",
              //   minWidth: "10px",
              //   color: "var(--black)",
              // }}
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
{/* {userData?.financialInformation && */}
 <div ref={financialRef} className={styles.sectionContact} style={customStyleSectionContact}>
                  <h5 id="financialInformation">{t("financialInformation")}</h5>
                  <div className={`${styles.infoLabelFinancial} ${styles.infoLabelIdentification}`}>
                    <div className={styles.row}>
                      <EditableInput
                        label={t("type")}
                        nameInput={"type"}
                        placeholderInput={t("purchaseSale")}
                        type="dropdown"
                        isEditing={inputsEditing.typeFinancialInformation}
                        value={userData?.typeFinancialInformation}
                        inputVisible={true}
                        showEditButton={canCreateTables}
                        onChange={(option) => {
                          setUserData({
                            ...userData,
                            typeFinancialInformation: option,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            typeFinancialInformation:
                              !prev.typeFinancialInformation,
                          }))
                        }
                        optionsDropdown={[t("purchase"), t("sale")]}
                        newFormat={true}
                      />

                      <EditableInput
                        label={t("typeOfExpense2")}
                        nameInput={"typeOfExpense2"}
                        placeholderInput={t("sale")}
                        type="dropdown"
                        isEditing={inputsEditing.typeOfExpense}
                        value={userData?.typeOfExpense}
                        showEditButton={canCreateTables}
                        inputVisible={true}
                        onChange={(option) => {
                          setUserData({
                            ...userData,
                            typeOfExpense: option,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            typeOfExpense: !prev.typeOfExpense,
                          }))
                        }
                        optionsDropdown={[t("purchase"), t("sale")]}
                        newFormat={true}
                      />
                    </div>

                    <div className={styles.row}>
                      <EditableInput
                        label={t("baseImport")}
                        nameInput={"baseImport"}
                        placeholderInput={"0.0"}
                        isEditing={inputsEditing.baseImport}
                        rigthText={t("retailPriceWithoutVat")}
                        value={userData?.baseImport}
                        placeholderSpan={"0.00"}
                        showEditButton={canCreateTables}
                        type="number"
                        inputVisible={true}
                        onChange={(e) => {
                          setUserData({
                            ...userData,
                            baseImport: e.target.value,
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
                          <h5 className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("tax")}</h5>
                          <Button
                            type="transparent"
                            disabledOption={!canCreateTables}
                            action={() => {
                              if(canCreateTables){
                              setTaxState(true)
                              }
                            }}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid #ced4da",
                              background: "#fafafa",
                              width: "100%",
                              justifyContent: "start",
                              padding:"4px",
                              fontSize:"12px"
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
                                      taxQuantity:{ quantity: e.target.value},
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
                          <h5 className={`${styles.titleH5} ${styles.titleH5Margin}`}>{t("retention")}</h5>
                          <Button
                            type="transparent"
                            disabledOption={!canCreateTables}
                            action={() => {
                              if(canCreateTables){
                              setDiscountState(true)
                              }
                            }}
                            headerStyle={{
                              borderRadius: "3.2px",
                              border: " 1px solid #ced4da",
                              background: "#fafafa",
                              width: "100%",
                              justifyContent: "start",
                              padding:"4px",
                              fontSize:"12px"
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
                                      retentionQuantity: {quantity: e.target.value},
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
{/* } */}
                <div ref={productsOrServicesRelatedRef} className={styles.sectionContact} style={customStyleSectionContact}>
                  <div className={styles.headerRow}>
                  <h5 id="productsOrServicesRelated">{t("productsOrServicesRelated")}</h5>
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
                  {/* <input type="text" placeholder={t("productsOrServicesRelatedDescription")}
                   onFocus={() => setShowVariableListModal(true)} 
                   onBlur={() => setShowVariableListModal(false)} /> */}
                  {showVariableListModal && (
                  <VariableListModal
                    type="typeOfAsset"
                    searchTerm={searchTerm1}
                    setShowVariableListModal={setShowVariableListModal}
                    setShowVariableModal={setShowVariableModal2}
                    fromAutomateOut={false}
                    setSelectedVariable={setSelectedVariable}
                    customStyles={{
                      left: "0",top: "inherit", minWidth: "200px", width: "100%",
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
        />
      )}
                  </div>
                  </>
)}
                     {!productsOrServicesRelatedHeaderShow && canCreateTables && (
                  <Button headerStyle={{
                    borderRadius: "50px",
                  }} type="white" action={() => setProductsOrServicesRelatedHeaderShow(true)}>{t("addAssetRelated")}</Button>
)}
                  {productsOrServicesRelatedHeaderShow && canCreateTables && 
                  <Button headerStyle={{
                    borderRadius: "50px",
                    color: "white",
                  }} action={() => {setUserData({...userData, productsOrServicesRelated: productsOrServicesRelatedTable})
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
                  {/* <div className={styles.infoLabelIdentification}>
                    <div className={styles.inputContainer}>
                      <Lupa />
                      <input
                        type="text"
                        placeholder={t("searchForAssetsRelated")}
                        onFocus={() => setFocused(true)}
                        onBlur={handleBlur}
                        onChange={(e) =>
                          setInputValueAssetPopup(e.target.value)
                        }
                        value={inputValueAssetPopup}
                        className={styles.searchContactInput}
                      />
                      {focused && inputValueAssetPopup.length > 0 && (
                        <ContactsPopup
                          ref={contactsRef}
                          handleAssetClick={handleAssetInsumoClick}
                          type={"asset"}
                          inputValue={inputValueAssetPopup}
                          father={"newAsset"}
                        />
                      )}
                    </div>
                    <Button
                      type="white"
                      action={() => {
                        setUserData((prev) => ({
                          ...prev,
                          insumo: [
                            ...(Array.isArray(prev.insumo) ? prev.insumo : []),
                            {
                              id: Date.now(),
                              img: "",
                              name: "",
                              description: "",
                              unitPrice: 0,
                              sku: 0,
                              tax: 0,
                            },
                          ],
                        }));
                      }}
                    >
                      {t("addInsumo")}
                    </Button>
                  </div> */}
                </div>

                <div ref={documentsAssociatedRef} className={styles.sectionContact} style={customStyleSectionContact}>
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
                            
                {canCreateTables && (
                    <Button headerStyle={{
                      borderRadius: "50px",
                    }} type="white" action={() => {}}>{t("addAssetRelated")}</Button>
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
                            date: //dame el formate de un createdAt
                            // "2025-01-01T00:00:00.000Z",
                            // 01/01/2025
                            new Date("2025-01-01T00:00:00.000Z").toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" }),
                            category:"suplemento",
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

                {/* <div ref={complementaryRef} className={styles.sectionContact} style={customStyleSectionContact}>
                  <h3 id="complementaryAndSubstitute">
                    {t("complementaryAndSubstitute")}
                  </h3>
                  <div className={styles.infoLabelIdentification}>
                    <div
                      className={styles.inputContainer}
                    >
                      <Lupa />
                      <input
                        type="text"
                        placeholder={t("searchForAssets")}
                        onFocus={() => setFocused(true)}
                        onBlur={handleBlur}
                        onChange={(e) =>
                          setInputValueAssetPopup(e.target.value)
                        }
                        value={inputValueAssetPopup}
                        className={styles.searchContactInput}
                      />
                      {focused && inputValueAssetPopup.length > 0 && (
                        <ContactsPopup
                          ref={contactsRef}
                          handleAssetClick={handleAssetInsumoClick}
                          type={"asset"}
                          inputValue={inputValueAssetPopup}
                          father={"newAsset"}
                        />
                      )}
                    </div>
                    <Button
                      type="white"
                      action={() => {
                        setUserData((prev) => ({
                          ...prev,
                          insumo: [
                            ...(Array.isArray(prev.insumo) ? prev.insumo : []),
                            {
                              id: Date.now(),
                              img: "",
                              name: "",
                              description: "",
                              unitPrice: 0,
                              sku: 0,
                              tax: 0,
                            },
                          ],
                        }));
                      }}
                    >
                      {t("addInsumo")}
                    </Button>

                    {userData?.insumo?.length == 0 || !userData?.insumo ? (
                      ""
                    ) : (
                      <DynamicTable
                        columns={tableHeaders}
                        ref={dynamicTableRef}
                        data={userData?.insumo || []}
                        renderRow={renderRowInsumo}
                        hideCheckbox={true}
                      />
                    )}
                  </div>

                  <div className={styles.infoLabelIdentification}>
                    <div
                      className={styles.inputContainer}
                    >
                      <Lupa />
                      <input
                        type="text"
                        placeholder={t("searchForAssets")}
                        onFocus={() => setFocused2(true)}
                        onBlur={handleBlur2}
                        onChange={(e) =>
                          setInputValueAssetPopup2(e.target.value)
                        }
                        value={inputValueAssetPopup2}
                        className={styles.searchContactInput}
                      />
                      {focused2 && inputValueAssetPopup2.length > 0 && (
                        <ContactsPopup
                          ref={contactsRef2}
                          handleAssetClick={handleAssetSubstituteClick}
                          type={"asset"}
                          inputValue={inputValueAssetPopup2}
                          father={"newAsset"}
                        />
                      )}
                    </div>
                    <Button
                      type="white"
                      action={() => {
                        setUserData((prev) => ({
                          ...prev,
                          substitute: [
                            ...(Array.isArray(prev.substitute)
                              ? prev.substitute
                              : []),
                            {
                              id: Date.now(),
                              img: "",
                              name: "",
                              description: "",
                              unitPrice: 0,
                              sku: 0,
                              tax: 0,
                            },
                          ],
                        }));
                      }}
                    >
                      {t("addsubstitute")}
                    </Button>

                    {userData?.substitute?.length == 0 ||
                      !userData?.substitute ? (
                      ""
                    ) : (

                      <DynamicTable
                        columns={tableHeaders}
                        ref={dynamicTableRef}
                        data={userData?.substitute || []}
                        renderRow={renderRowSubstitute}
                        hideCheckbox={true}
                      />
                    )}
                  </div>
                </div> */}
                {/* <div className={styles.infoContact}>
                  <div ref={parameterAssetRef} className={styles.label} >

                    {" "}
                    <ParametersLabel
                      parameters={userData?.parameters}
                      setContactDataInputs={setUserData}
                      editingIndices={editingIndices}
                      setEditingIndices={setEditingIndices}
                      showCreateParameter={showCreateParameter}
                      setShowCreateParameter={setShowCreateParameter}
                      customStyleColumnDirection={customStyleColumnDirection}
                    />
                  </div>
                </div> */}
                {/* <div className={styles.sectionContact}>
                  <h3 id="transactions">
                    {t("transactions")}{" "}
                    {userData?.docs?.length > 0 &&
                      `(${userData?.docs?.length})`}
                  </h3>
                  <div className={styles.infoLabelIdentification}>
                    {userData?.docs?.length == 0 || !userData?.docs ? (
                      <SkeletonScreen
                        labelText={t("thisAssetNotHaveDoc")}
                        helperText={t("assetsListeredHere")}
                        showInput={true}
                        enableLabelClick={false}
                      />
                    ) : (
                      <DynamicTable
                        columns={tableHeadersDoc}
                        ref={dynamicTableRef}
                        data={userData?.docs || []}
                        renderRow={renderRowDoc}
                        hideCheckbox={true}
                      />
                    )}
                  </div>
                </div> */}
              </form>
            </div>

          </div>
        </ModalTemplate>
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
