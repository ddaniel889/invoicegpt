import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from "uuid";
import React, { useEffect, useRef, useState } from "react";
import styles from "./NewBIll.module.css";
import { ReactComponent as AddBlack } from "../../assets/addBlack.svg";
import { ReactComponent as DocumentBlackIcon } from "../../assets/documentsBlack.svg";
import { ReactComponent as Lupa } from "../../assets/searchMagnify.svg";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as CheckIconGreen } from "../../assets/checkIconGreen.svg";
import { ReactComponent as ButtonCircle } from "../../assets/buttonCircle.svg";
import { ReactComponent as LittleIconStateStripeDefaulted2 } from "../../assets/littleIconStateStripeDefaulted2.svg";
import { ReactComponent as LittleIconStateStripeDue } from "../../assets/littleIconStateStripeDue.svg";
import { ReactComponent as LittleIconStateStripePaid2 } from "../../assets/littleIconStateStripePaid2.svg";
import { ReactComponent as LittleIconStateStripePending } from "../../assets/littleIconStateStripePending.svg";
import { ReactComponent as LittleIconStateStripeVoided2 } from "../../assets/littleIconStateStripeVoided2.svg";
import { ReactComponent as ApproveDocument } from "../../assets/approveDocument.svg";
import { ReactComponent as CancelDocument } from "../../assets/canceledDocument.svg";
import { ReactComponent as SaveIcon } from "../../assets/saveIcon.svg";
import AddDiscount from "../AddDiscount/AddDiscount";
import AddTax from "../AddTax/AddTax";
import Button, { ButtonDiferentContentScreen } from "../Button/Button";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import CreateNotePopup from "../CreateNotePopup/CreateNotePopup";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import DeleteButton from "../DeleteButton/DeleteButton";
import EditableInput from "../EditableInput/EditableInput";
import InputComponent from "../InputComponent/InputComponent";
import LogoSelector from "../LogoSelector/LogoSelector";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import NewBillSortableItem from "./NewBillSortableItem";
import NewTag from "../NewTag/NewTag";
import PayMethod from "../PayMethod/PayMethod";
import QRCodeGenerator from "../QRCodeGenerator/QRCodeGenerator";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import SearchSVG from "../../screens/Automate/svgs/SearchSVG";
import SelectLocation from "../SelectLocation/SelectLocation";
import { createTableData, getTableDataById, getTableDataFiltered,
   getTables, refreshTableInfo, deleteRowTable, getTablesWithCounts,
    createVariableTableData,createVariable,getVariable,updateVariableTableData, updateTableData } from "../../../../actions/user";
import { getOneDocsById } from "@src/actions/docs";
import { getUserFiles } from "../../../../actions/scaleway";
import { handleFileUpload } from "../../../../utils/pdfUtils";
import useCloseOnEsc from "../../../../utils/useClose";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import { setFatherNewAsset, setIdFatherNewAsset } from "../../../../slices/assetsSlices";
import { countryFlags } from "../../../../utils/flags";
import { currencies } from "../../../../utils/currency";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import emptyImage from "../../assets/ImageEmpty.svg";
import NewContact from "../NewContact/NewContact";
import { CalendarContextProvider } from '../../screens/CalendarView/CalendarContext';
import { InputCalendar } from '../../screens/CalendarView/Calendar/components/InputCalendar';
import BeforeApprovingPopup from "../BeforeApprovingPopup/BeforeApprovingPopup.jsx";
import ModalStatesDoc from "../modalStatesDoc/ModalStatesDoc.jsx";
import { formatAgoDate } from "../../../../utils/agoDateUtil";
import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";
import CreateParameterPopup from "../CreateParameterPopup/CreateParameterPopup";
import { setShowModal, setGlobalSelectedTags, setGlobalTags } from "../../../../slices/userSlices.js";


import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

const NewBIll = ({ setShowNewBill,
  getDocuments,
  typeContainer,
  customStyleOverlay,
  customStyleNewContactContainer,
  customStylePopupNewContaier,
  customStyleColumnRightContactInfo,
  customStyleModalTemplateHeader,
  customStyleLeftSide,
  customStyleContentContainer,
  customStyleButtonHeader,
  customStyleColumnDirection,
  customStyleModalTemplate,
  customStyleNavigationPopupsContainer,
  fatherDoc,

  isGlobalTables,
  createData, tableId, headers,
  tableType,
  idDOcument,
  canCreateTables,
  canDeleteTables,
  setShowBeforeApproveDocumentInTable,
  setInfoBillInTable,
  currentDocument,
  setShowAddTagsInTable,
  setSelectedTagsInTable,
  setShowSendEmailModalInTable,
  setShowSelectAgentInTable,
  setTalkToAIAssetInfoInTable,
  setShowDeleteBillInTable,
  setShowLocationModalInTable,
  setShowCreateParameterFromPopup,
  setCurrentParameter,
  reloadVariable,
  setReloadVariable,
  setShowDeleteTableModalParameterPopup

}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation("navbarAdmin");
  const { contact,contactTableId } = useSelector((state) => state.contacts); 
  const { tableView, tableDataMap } = useSelector(state => state.user)
  const { currentCode } = useSelector(state => state.variables)
  const { globalInfoBill, isLoadingLocationNewBill, existCreateFolderNewBill } = useSelector((state) => state.docs);

  const navigate = useNavigate();
  const { user, fatherNewBill, fatherIdNewBill, globalTags, globalSelectedTags, showModal, globalIsAtBottom } = useSelector((state) => state.user);
  const [hasNote, setHasNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [beforeApproveDocument, setBeforeApproveDocument] = useState(false)
  const [seeBill, setSeeBill] = useState(false);
  const [isClosing, setIsClosing] = useState(false)
  const currentLocation = useLocation();
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [updatingDoc, setUpdatingDoc] = useState(fatherDoc ? true : false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const [selectedOptionState, setSelectedOptionState] = useState();
  const [inputValue2, setInputValue2] = useState("");
  const searchInputRefInvoice = useRef(null);
  const { id, contactId, docsId } = useParams();
  const [clientShow, setClientShow] = useState("search");
  const [showContactPopup, setShowContactPopup] = useState(false);
  const contactsRef = useRef(null);
  const searchTermRef = useRef(null);
  const [showClientSelected, setShowClientSelected] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [selectedColor, setSelectedColor] = useState("");
  const [showBeforeApproveDocument, setShowBeforeApproveDocument] = useState(false);
  const [showHistoryStatesNewBill, setShowHistoryStatesNewBill] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [copyClipboard, setCopyclipboard] = useState(false)
  const identificationRef = useRef(null);
  const clientRef = useRef(null);
  const invoicesLinesRef = useRef(null);
  const detailsFinancialRef = useRef(null);
  const payMethodsRef = useRef(null);
  const [showDeleteBill, setShowDeleteBill] = useState(false);
  const [showCreateParameter, setShowCreateParameter] = useState(false)
  const [initialParameterType, setInitialParameterType] = useState(null)
  const [locationState, setLocationState] = useState(null)
  const [typeLocation, setTypeLocation] = useState(null)
  const [locationParameter, setLocationParameter] = useState(null)
  const [currentLocalParameter, setCurrentLocalParameter] = useState(null)
  const [editingExpensesCovered, setEditingExpensesCovered] = useState(false)

  const [stateDoc, setStateDoc] = useState(fatherDoc ? { ...fatherDoc } : {
    _id: uuidv4(),
    type: 'bill',
    status: 'draft'
  });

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


  const renderRow = (row, index) => (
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

  const documentTypeOptions = [
    {
      title: t("invoice"),
      id: "invoice"
    },
    {
      title: t("proforma"),
      id: "proforma"
    },
    {
      title: t("budget"),
      id: "budget"
    },
    {
      title: t("salesOrder"),
      id: "salesOrder"
    },
    {
      title: t("purchaseOrder2"),
      id: "purchaseOrder2"
    },
    {
      title: t("deliveryNote"),
      id: "deliveryNote"
    },
  ];


  const countryOptions = countryFlags.map((country) => country.country);
  const currencyOptions = currencies.map((currency) => currency.name + " (" + currency.symbol + ") ");

  const incomeTypeOptions = [
    {
      title: t("unclassified"),
      description: ""
    },
    {
      title: t("salesOfProducts"),
      description: t("salesOfProductsDescription")
    },
    {
      title: t("salesOfServices"),
      description: t("salesOfServicesDescription")
    },
    {
      title: t("subscriptions"),
      description: t("subscriptionsDescription")
    },
    {
      title: t("implementationAndConfiguration"),
      description: t("implementationAndConfigurationDescription")
    },
    {
      title: t("supportAndMaintenance"),
      description: t("supportAndMaintenanceDescription")
    },
    {
      title: t("training"),
      description: t("trainingDescription")
    },
    {
      title: t("commissions"),
      description: t("commissionsDescription")
    },
    {
      title: t("soldAdvertisingAndSponsorships"),
      description: t("soldAdvertisingAndSponsorshipsDescription")
    },
    {
      title: t("licenses, royalties and IP"),
      description: t("licenses, royalties and IPDescription")
    },
    {
      title: t("rented"),
      description: t("rentedDescription")
    },
    {
      title: t("otherExploitation"),
      description: t("otherExploitationDescription")
    },
    {
      title: t("subsidiesAndReceivedAid"),
      description: t("subsidiesAndReceivedAidDescription")
    },
    {
      title: t("financial"),
      description: t("financialDescription")
    },
    {
      title: t("extraordinary"),
      description: t("extraordinaryDescription")
    },
    {
      title: t("salesAdjustments"),
      description: t("salesAdjustmentsDescription")
    }
  ];


  useEffect(() => {
    if (docsId || idDOcument) {
      const fn = async () => {
        let response
        response = await dispatch(
          getOneDocsById({
            docId: docsId || idDOcument,
          })
        );
        let row
        if (!response.payload) {
          const res = await dispatch(getTables())
          const tables = res?.payload?.tables

          if (tables?.length > 0) {
            for (let table of tables) {

              row = await dispatch(getTableDataById({ tableId: table._id, rowId: docsId }))
              if (row.payload?.data?.length > 0) {
                response = { payload: { doc: { ...row.payload?.data[0] } } }
                break;
              }
            }
          }
        }

        if (response?.payload?.doc) {
          setStateDoc(response.payload.doc);
          setUpdatingDoc(true);
          const { parameters, ...rest } = response.payload.doc

          setInfoBill((prev) => ({
            ...prev,
            ...rest
          }));
        }
      };
      fn();
    }
  }, [docsId, dispatch, id]);


  
  

  useEffect(() => {
    if (currentDocument) {
      const { parameters, ...rest } = currentDocument
      setInfoBill((prev) => ({
        ...prev,
        ...rest
      }));
    }
  }, [currentDocument])

  useEffect(() => {
    if (reloadVariable == infoBill._id) {
      const { parameters, ...rest } = tableDataMap[infoBill.tableId]?.find(tab => tab._id === infoBill._id)
      setInfoBill((prev) => ({
        ...prev,
        ...rest
      }))
      setReloadVariable(false)
    }
  }, [reloadVariable])

  const handleAddNote = () => {
    setHasNote(true);
    setNoteText("");
  };

  const [activeId, setActiveId] = useState(null);


  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = infoBill.localAssets.findIndex((p) => p.id === active.id);
      const newIndex = infoBill.localAssets.findIndex((p) => p.id === over.id);
      const activeItem = infoBill.localAssets[oldIndex];
      const overItem = infoBill.localAssets[newIndex];

      let reordered = arrayMove(infoBill.localAssets, oldIndex, newIndex);

      if (activeItem.type === "title") {
        const assetsWithFatherTitleId = infoBill.localAssets.filter(
          (item) => item.fatherTitleId === activeItem.id
        );

        if (assetsWithFatherTitleId.length > 0) {
          const newTitleIndex = reordered.findIndex((item) => item.id === activeItem.id);

          reordered = reordered.filter((item) => item.fatherTitleId !== activeItem.id);

          reordered.splice(newTitleIndex + 1, 0, ...assetsWithFatherTitleId);
        }
      }
      else if (activeItem.fatherTitleId) {
        const newActiveIndex = reordered.findIndex((item) => item.id === activeItem.id);

        const previousItem = reordered[newActiveIndex - 1];

        if (previousItem && previousItem.type === "title") {
          reordered[newActiveIndex] = {
            ...reordered[newActiveIndex],
            fatherTitleId: previousItem.id
          };
        } else {
          reordered[newActiveIndex] = {
            ...reordered[newActiveIndex],
            fatherTitleId: undefined
          };
        }
      }

      setInfoBill((prev) => ({
        ...prev,
        localAssets: reordered
      }));
    }
  };

  const [editingNote, setEditingNote] = useState(false);
  const [editorContentFinal, setEditorContentFinal] = useState("");


  const [createdNote, setCreatedNote] = useState(false);
  const [noteColor, setNoteColor] = useState("tagGreen");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [approveDocument, setApproveDocument] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showNewContactPopup, setShowNewContactPopup] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);


  const handleCloseAnimation = () => {
    setIsClosing(true);
    setTimeout(() => {
      if (setShowNewBill) {
        setShowNewBill(false);
      } else {
        fatherNewBill == "tables"
          ? navigate(`/admin/tables`)
          : fatherNewBill == "chat"
            ? navigate(`/admin/chat`)
            : fatherNewBill === "chatId"
              ? navigate(`/admin/chat/${fatherIdNewBill.agentId}/${fatherIdNewBill.chatId}`)
              : fatherNewBill === "agentId"
                ? navigate(`/admin/chat/${fatherIdNewBill}`)
                : fatherNewBill === "home"
                  ? navigate(`/admin/home`)
                  : fatherNewBill !== null
                    ? navigate(`/admin/${fatherNewBill}`)
                    : navigate(`/admin/tables`)
      }
    }, 300);
  };

  useCloseOnEsc(handleCloseAnimation, `/admin/tables`);

  const [infoBill, setInfoBill] = useState(fatherDoc ? { ...fatherDoc } : {
    _id: uuidv4(),
    stateStripe: t("Paid"),
    location: user?.id,
    contactId: id,
    corporativeLogos: [],
    signatureImages: [],
  });


  const [location, setLocation] = useState(user?.id + "/");
  const [pdfUrl, setPdfUrl] = useState(null);

  const [selectedPdf, setSelectedPdf] = useState(null);

  const handleCreateBill = () => { };
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
  });

  const [startDate, setStartDate] = useState("");
  const startDateInputRef = useRef(null);
  const [showStartDate, setShowStartDate] = useState(false);
  const handleLabelClickStartDate = () => {
    if (startDateInputRef.current) {
      startDateInputRef.current.showPicker();
    }
  };

  const [endDate, setEndDate] = useState("");
  const endDateInputRef = useRef(null);
  const [showEndDate, setShowEndDate] = useState(false);
  const handleLabelClickEndDate = () => {
    if (endDateInputRef.current) {
      endDateInputRef.current.showPicker();
    }
  };
  const corporativeFileInputRef = useRef(null);
  const signatureFileInputRef = useRef(null);
  const profileFileInputRef = useRef(null);

  const handleConfigurationChange = (key, value) => {
    setInfoBill((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleAddImageClick = (type) => {
    if (type === "corporativeLogos" && corporativeFileInputRef.current) {
      corporativeFileInputRef.current.click();
    }
    if (type === "signatureImages" && signatureFileInputRef.current) {
      signatureFileInputRef.current.click();
    }
    if (type === "profileImage" && profileFileInputRef.current) {
      profileFileInputRef.current.click();
    }
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    const name = file.name;

    setInfoBill((prev) => ({
      ...prev,
      ...(type === "corporativeLogos"
        ? {
          corporativeLogos: [...(prev.corporativeLogos || []), { logo: imageUrl, id: uuidv4(), name: name }],
        }
        : {
          signatureImages: [...(prev.signatureImages || []), { logo: imageUrl, id: uuidv4(), name: name }],
        }),
    }));
  };

  const handleDeleteLogo = (urlToRemove, type) => {
    setInfoBill((prev) => ({
      ...prev,
      ...(type === "corporativeLogos"
        ? {
          corporativeLogos: prev.corporativeLogos?.filter(
            (url) => url.logo !== urlToRemove
          ),
        }
        : {
          signatureImages: prev.signatureImages?.filter(
            (url) => url.logo !== urlToRemove
          ),
        }),
    }));
  };

  const handleChange = ({ name, newValue }) => {
    setInfoBill({ ...infoBill, [name]: newValue });
  };
  const [editingPaymethod, setEditingPayMethod] = useState(false);

  const [inputsEditing, setInputsEditing] = useState({
    invoiceNumber: false,
    reference: false,
  });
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
    setInfoBill((prevData) => ({
      ...prevData,
      paymethod: [...(prevData.paymethod || []), { ...currentPayMethod }],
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
        setInfoBill((prevData) => ({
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

  const [searchTermTitle, setSearchTermTitle] = useState("");
  const [searchTermAsset, setSearchTermAsset] = useState("");

  const searchInputRefAsset = useRef(null);
  useFocusShortcut(searchInputRefAsset, "k");

  const searchInputRefTitle = useRef(null);
  useFocusShortcut(searchInputRefTitle, "k");

  const [editableIndexes, setEditableIndexes] = useState([]);

  const [disabledTitles, setDisabledTitles] = useState([]);
  const [disabledAssets, setDisabledAssets] = useState([]);

  const toggleTitleEdit = (index) => {
    setDisabledTitles((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const toggleAssetEdit = (index) => {
    setDisabledAssets((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const deleteTitle = (index) => {
    setInfoBill((prev) => ({
      ...prev,
      titles: prev.titles.filter((_, i) => i !== index),
    }));
    setDisabledTitles((prev) => prev.filter((_, i) => i !== index));
  };

  const deleteAssetLine = (index) => {
    setInfoBill((prev) => ({
      ...prev,
      assetLines: prev.assetLines.filter((_, i) => i !== index),
    }));
    setDisabledAssets((prev) => prev.filter((_, i) => i !== index));
  };

  const [newAsset, setNewAsset] = useState(false);
  const [parametersEditing, setParametersEditing] = useState({});
  const [articlesEditing, setArticlesEditing] = useState({});
  const [editBaseImport, setEditBaseImport] = useState({});
  const [editQuantity, setEditQuantity] = useState({});
  const [editTotal, setEditTotal] = useState({});
  const [showTaxModal, setShowTaxModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showTaxModalNavigation, setShowTaxModalNavigation] = useState(false);
  const [showDiscountModalNavigation, setShowDiscountModalNavigation] =
    useState(false);
  const [taxQuantity, setTaxQuantity] = useState();
  const [editingTax, setEditingTax] = useState(false);
  const [discountQuantity, setDiscountQuantity] = useState();
  const [editingDiscount, setEditingDiscount] = useState(false);
  const [existCreateFolder, setExistCreateFolder] = useState(false);


  const toggleArticleEditing = (id) => {
    setArticlesEditing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleEditBaseImport = (id) => {
    setEditBaseImport((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  const handleEditQuantity = (id) => {
    setEditQuantity((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  const handleEditTotal = (id) => {
    setEditTotal((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleDeleteActivo = (id) => {
    setInfoBill((prev) => prev.filter((param) => param.id !== id));
  };

  const handleInputChange = (id, field, value) => {
    setInfoBill((prev) => ({
      ...prev,
      localAssets: prev?.localAssets?.map((article) =>
        article.id === id ? { ...article, [field]: value } : article
      ),
    }));
  };

  const handleInputChangeDiscount = (id, value) => {
    setInfoBill((prev) =>
    ({
      ...prev,
      localAssets: prev.localAssets.map((article) =>
        article._id === id
          ? { ...article, DiscountQuantity: { quantity: value } }
          : article
      ),
    })
    );
  };

  const handleDeleteAsset = async (id) => { };

  const addAssetsLine = () => {
    setInfoBill((prev) => ({
      ...prev,
      assetLines: [
        ...(prev.assetLines || []),
        {
          id: Date.now(),
          name: "",
          description: "",
          image: "",
          quantity: 0,
          baseImport: 0,
          tax: 0,
          discount: 0,
          total: 0,
          parameters: [],
        },
      ],
    }));
  };


  const headerTable = [
    {
      label: "ID Transacción",
      key: "documentTitle",
      type: "number"
    },
    {
      label: "Descripción y Categoria",
      key: "description",
      type: "textBox"
    },
    {
      label: "Notas",
      key: "tag",
      type: "textBox"
    },
    {
      label: "Total",
      key: "total",
      type: "number"
    },
    {
      label: "Fecha",
      key: "date",
      type: "date"
    },
    {
      label: "Vencimiento",
      key: "expirationDate",
      type: "number"
    },
    {
      label: "Método de Pago",
      key: "payMethod",
      type: "number"
    },
    {
      label: "Estado",
      key: "state",
      type: "textBox"
    },
    {
      label: "Artículos",
      key: "items",
      type: "textBox"
    },
  ]

  const fileInputRef = useRef(null);
  const [selectedAssetLine, setSelectedAssetLine] = useState();
  const saveDocument = async (data) => {

    const currentInfoBill = data || infoBill;

    if (isGlobalTables) {
      createData(tableId, headers, currentInfoBill, 'docs');

      handleCloseAnimation()
    } else {

      if (!currentInfoBill.documentTitle) {
        setShowCorporativeModal(true);
        setCorporativeTitle(t("nameAndFileIsRequired"));
        setCorporativeMessage(t("nameFileRequiredCreateTransaction"));
        return;
      }

      setIsLoading(true);

      try {

        const fn = async () => {
          await dispatch(
            createTableData({ tableId: "", headers: [], data: currentInfoBill, type: 'docs' })
          );

          const res = await dispatch(getTables())
          let docTable = res?.payload?.tables?.find((table) => table.type === "docs")
          await dispatch(getTablesWithCounts())
          await dispatch(getTableDataFiltered({ tableId: docTable._id, }));

        }
        fn()



      } catch (error) {
        console.error("Error en saveDocument:", error);
      } finally {
        setIsLoading(false);
        if (setShowNewBill) {
          if (getDocuments) {
            getDocuments();
          }
          handleCloseAnimation()
        } else {
          handleCloseAnimation()
        }
      }
    }

  };

  const saveDocumentUnclosed = async (data) => {
    const currentInfoBill = data || infoBill;

    if (isGlobalTables) {
      createData(tableId, headers, currentInfoBill, 'docs');
    } else {
      if (!currentInfoBill.documentTitle) {
        setShowCorporativeModal(true);
        setCorporativeTitle(t("nameAndFileIsRequired"));
        setCorporativeMessage(t("nameFileRequiredCreateTransaction"));
        return;
      }

      setIsLoading(true);

      try {
        const fn = async () => {
          await dispatch(
            createTableData({ tableId: currentInfoBill.tableId || "", headers: [], data: currentInfoBill, type: 'docs' })
          );

          const res = await dispatch(getTables())
          let docTable = res?.payload?.tables?.find((table) => table.type === "docs")
          await dispatch(getTablesWithCounts())
          await dispatch(getTableDataFiltered({ tableId: docTable._id, }));

        }
        fn()



      } catch (error) {
        console.error("Error en saveDocument:", error);
      }
    }

  };

  const saveDraft = () => {
    saveDocument('defaulted')
  }


  const handlePercentageChange = async (value, field, isPercentage = false) => {
    setInfoBill((prev) => {
      const subtotal = prev.subtotal || 0;
      const parsedValue = parseFloat(value);


      if (!value || isNaN(parsedValue)) {
        return prev;
      }

      const updatedDoc = { ...prev };
      let computedValue;
      let computedPercentage;

      if (isPercentage) {
        computedValue = Number(((parsedValue / 100) * subtotal).toFixed(2));
        computedPercentage = Number(parsedValue.toFixed(2));
      } else {
        computedValue = Number(parsedValue.toFixed(2));
        computedPercentage = Number(
          ((parsedValue / subtotal) * 100).toFixed(2)
        );
      }
      updatedDoc[field] = computedValue;


      if (field === "discount") {
        updatedDoc.discountPercentage = computedPercentage;
      } else if (field === "tax") {
        updatedDoc.taxPercentage = computedPercentage;
      }


      const discount =
        field === "discount" ? computedValue : prev.discount || 0;
      const tax = field === "tax" ? computedValue : prev.tax || 0;
      const effectiveSubtotal = field === "subtotal" ? computedValue : subtotal;
      const total = field === "total" ? computedValue : prev.total || 0;
      if (field === "total") {
        updatedDoc.subtotal = Number((total + discount - tax).toFixed(2));
      } else if (["discount", "tax", "subtotal"].includes(field)) {
        updatedDoc.total = Number(
          (effectiveSubtotal - discount + tax).toFixed(2)
        );
      }

      return updatedDoc;
    });
  };

  const handleBtnsActions = (type) => {
    if (!infoBill) return;

    switch (type) {
      case 'clipboard':
        if(currentDocument){
          navigator.clipboard.writeText(window.location.href.replace("/tables", "/docs/undefined/" + currentDocument._id))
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
      default:
        console.warn('Tipo de acción no reconocido:', type);
    }
   };


  useEffect(() => {
    setInfoBill((prev) => ({
      ...prev,
      selectedtags: selectedTags,
      tags: tags,
    }));
  }, [selectedTags, tags]);

  useEffect(() => {
    if(infoBill?.tags && tags.length == 0){
    setSelectedTags(infoBill?.selectedtags || []);
    setTags(infoBill?.tags || []);
    }
  }, [infoBill?.selectedtags, infoBill?.tags]);


  const handleUploadFile = async (nameDoc, id, type, infoBill) => {
    const userLocalStorage = localStorage.getItem("user");
    const parsedUser = userLocalStorage
      ? JSON.parse(userLocalStorage)
      : null;


    if (parsedUser) {
      const res = await handleFileUpload(infoBill.pdfFile, user?.id + "/", nameDoc, id, type, infoBill);

      if (res && !res.error && res.status === 200) {
        if (getDocuments) {
          getDocuments()
        }
        const response = await dispatch(
          getUserFiles({})
        ).unwrap();
      } else {
        console.error("No se pudo subir el archivo. No se actualizarán los archivos del usuario.");
      }
    }
  };

  const handleContactPopupClick = (asset) => {
  };
  const handleAddAssetWithTitle = (id) => {
    const index = infoBill.localAssets.findIndex((item) => item.id === id);

    const newAsset = {
      id: uuidv4(), type: "asset", asset: "load", fatherTitleId: id
    }
    setInfoBill({
      ...infoBill,
      localAssets: [...infoBill.localAssets.slice(0, index + 1), newAsset, ...infoBill.localAssets.slice(index + 1)],
    });


  };


  const handleAddAsset = () => {
    setInfoBill((prev) => ({
      ...prev,
      localAssets: [{ id: uuidv4(), type: "asset", asset: "load" }, ...(prev.localAssets || [])],
    }));
  };

  const handleAddTitle = () => {
    setInfoBill((prev) => ({
      ...prev,
      localAssets: [{ title: "sectionTitle", description: "billingDetails", id: uuidv4(), type: "title" }, ...(prev.localAssets || [])],
    }));
  };

  const handleOpenAsset = (asset, type) => {
    navigate(`/admin/assets/${asset.id}`)

    dispatch(setFatherNewAsset(type || "docs"));
    dispatch(setIdFatherNewAsset({ id: infoBill._id, tableId: infoBill.tableId, type: type}));
  }

  useEffect(() => {
    if (!infoBill?.localAssets || infoBill.localAssets.length === 0) return;

    const allImport = infoBill.localAssets.reduce((acc, item) => {
      const total = Number(item?.total) || 0;
      return acc + total;
    }, 0);

    const allTaxes = infoBill.localAssets.reduce((acc, item) => {
      const tax = Number(item?.taxQuantity?.quantity) || 0;
      const baseImport = Number(item?.baseImport) || 0;
      const taxAmount = (baseImport * tax) / 100;
      return acc + taxAmount;
    }, 0);

    const allIPercentageTax = infoBill.localAssets.reduce((acc, item) => {
      const total = Number(item?.taxQuantity?.quantity) || 0;
      return acc + total;
    }, 0);


    setInfoBill((prev) => ({
      ...prev,
      totalBaseImport: allImport - allTaxes,
      totalTaxes: allTaxes,
      totalIPercentageTax: allIPercentageTax,
    }));
  }, [infoBill?.localAssets]);

  useEffect(() => {
    const allExpensesCovered = infoBill?.expensesCovered?.reduce((acc, item) => {
      const total = Number(item?.import || 0);
      return acc + total;
    }, 0);

    setInfoBill((prev) => ({
      ...prev,
      totalExpensesCovered: allExpensesCovered,
    }));
  }, [infoBill?.expensesCovered]);

  useEffect(() => {
    const allSubtotal = (infoBill?.totalBaseImport + (infoBill?.equivalenceSurchargeChecked ? (infoBill?.totalBaseImport * infoBill?.equivalenceSurcharge / 100 || 0) : 0)
      + infoBill?.totalTaxes
      - (infoBill?.retentionChecked ? (infoBill?.totalBaseImport * infoBill?.retention / 100 || 0) : 0)
      - (infoBill?.expensesCoveredChecked ? (infoBill?.totalExpensesCovered || 0) : 0)).toFixed(2) || 0
    setInfoBill((prev) => ({
      ...prev,
      subtotal: Number(allSubtotal),
    }));
  }, [infoBill?.totalBaseImport, infoBill?.equivalenceSurcharge, infoBill?.retention, infoBill?.totalExpensesCovered, infoBill?.equivalenceSurchargeChecked, infoBill?.retentionChecked, infoBill?.expensesCoveredChecked]);

  useEffect(() => {
    const totalToPay = infoBill?.subtotal - (infoBill?.discountGlobalChecked ? (infoBill?.totalBaseImport * infoBill?.discountGlobal / 100 || 0) : 0)
      - (infoBill?.amountAlreadyPaidChecked ? (infoBill?.amountAlreadyPaid || 0) : 0)
    setInfoBill((prev) => ({
      ...prev,
      totalToPay: Number(totalToPay),
    }));
  }, [infoBill?.subtotal, infoBill?.discountGlobal, infoBill?.amountAlreadyPaid, infoBill?.discountGlobalChecked, infoBill?.amountAlreadyPaidChecked, infoBill?.expensesCoveredChecked, infoBill?.equivalenceSurchargeChecked, infoBill?.retentionChecked]);


  useEffect(() => {
    if (!infoBill?.language) {
      setInfoBill((prev) => ({
        ...prev,
        language: countryOptions[0]
      }));
    }
  }, [infoBill?.language]);


  const handleClientPopupClick = (contact) => {
    const repeatedImage = infoBill?.corporativeLogos?.find((item) => item.id === contact._id);
    const repeatedSignatureImage = infoBill?.signatureImages?.find((item) => item.id === user._id);

    setShowContactPopup(true);
    setInputValue("");
    setInfoBill((prev) => ({
      ...prev,
      contacts: [...(prev.contacts || []), contact],
      corporativeLogos: [
        ...(contact.image && !repeatedImage ? [{ logo: contact.image, id: contact._id }] : []),
        ...(prev.corporativeLogos || []),
      ],
      signatureImages: [
        ...(user?.signatureImages?.length > 0 && !repeatedSignatureImage ? [{ logo: user.signatureImages[0], id: user._id, name: contact.name }] : []),
        ...(prev.signatureImages || []),
      ],
    }));
    setShowClientSelected(true);

  };

  const handleDeleteClient = (id) => {
    setShowClientSelected(false);
    setInfoBill((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((item) => item._id !== id),
      clientSelected: null,
    }));
  };


  const handleEmissionDate = (date) => {

    const dateFormatted = new Date(date);
    const dateString = dateFormatted.toLocaleDateString("es-ES");

    setInfoBill((prev) => ({
      ...prev,
      issueDate: dateString,
    }));
  }
  const handleExpirationDate = (date) => {
    const dateFormatted = new Date(date);
    const dateString = dateFormatted.toLocaleDateString("es-ES");

    setInfoBill((prev) => ({
      ...prev,
      expirationDate: dateString,
    }));
  }

  const handleEditCutomDropdownOption = (value, index) => {
    if (infoBill?.documentTypeArray?.length === 0 || !infoBill?.documentTypeArray) {
      const newDocumentTypeArray = documentTypeOptions.map((item, i) => i === index ? { ...item, title: value } : item)
      setInfoBill((prev) => ({
        ...prev,
        documentTypeArray: newDocumentTypeArray,
      }));
    } else {
      setInfoBill((prev) => ({
        ...prev,
        documentTypeArray: prev.documentTypeArray.map((item, i) => i === index ? { ...item, title: value } : item),
      }));
    }
  }

  const handleEditCutomDropdownOptionState = (value, index) => {
    if (infoBill?.stateArray?.length === 0 || !infoBill?.stateArray) {
      const newStateArray = stateOptions.map((item, i) => i === index ? { ...item, title: value } : item)
      setInfoBill((prev) => ({
        ...prev,
        stateArray: newStateArray,
      }));
    } else {
      setInfoBill((prev) => ({
        ...prev,
        stateArray: prev.stateArray.map((item, i) => i === index ? { ...item, title: value } : item),
      }));
    }
  }


  const handleSetDefaultDocumentType = () => {
    if (!infoBill?.documentTypeArray) {
      setInfoBill((prev) => ({
        ...prev,
        documentTypeArray: documentTypeOptions,
      }));
    }
  }
  const handleSetDefaultState = () => {
    if (!infoBill?.stateArray) {
      setInfoBill((prev) => ({
        ...prev,
        stateArray: stateOptions,
      }));
    }
  }

  const handleAddDocumentType = () => {
    setInfoBill((prev) => ({
      ...prev,
      documentTypeArray: [...(prev.documentTypeArray || []), { title: "", id: Date.now(), canDelete: true }],
    }));
  }

  const handleAddState = () => {
    setInfoBill((prev) => ({
      ...prev,
      stateArray: [...(prev.stateArray || []), { title: "", id: Date.now(), canDelete: true, color: "#10A37F" }],
    }));
  }

  const handleDeleteDocumentType = (index) => {
    setInfoBill((prev) => ({
      ...prev,
      documentTypeArray: prev.documentTypeArray.filter((_, i) => i !== index),
    }));
  }
  const handleDeleteState = (index) => {
    setInfoBill((prev) => ({
      ...prev,
      stateArray: prev.stateArray.filter((_, i) => i !== index),
    }));
  }

  useEffect(() => {
    if (selectedOptionState?.title) {
      setInfoBill((prev) => ({
        ...prev,
        historyStateArray: [{ ...selectedOptionState, createdAt: new Date().toISOString() }, ...(prev.historyStateArray || []),],
        state: selectedOptionState,
      }));
    }
  }, [selectedOptionState]);

  const handleFinalState = (type) => {
    setShowSecurityModal(false);
    setInfoBill((prev) => ({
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
      ...infoBill,
      historyStateArray: [
        {
          icon: type === "cancelDocument" ? 1 : type === "noApproveDocument" ? 1 : 0,
          title: type, id: uuidv4(), createdAt: new Date().toISOString()
        },
        ...(infoBill?.historyStateArray || [])],
      finalState: type,
    }

    saveDocument(data);


  }

  useEffect(() => {
    if (infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [infoBill]);

  const handleDelete = async () => {
    if(setShowDeleteBillInTable){
      setShowDeleteBillInTable(true)
    }else{
      setShowDeleteBill(true)
    }
  };

  const handleDeleteBill = async () => {
    setShowDeleteBill(false)
    try {
      await dispatch(deleteRowTable({ tableId: infoBill.tableId, rowId: infoBill._id, onlyDelete: true }))
      await dispatch(getTableDataFiltered({
        tableId: infoBill.tableId,
      }));
      handleCloseAnimation();
    } catch (error) {
      console.error("Error eliminando assets:", error);
    }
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
      tableId: infoBill.tableId,
      mainId: tableDataMap[infoBill.tableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      parameter: parameter,
      code: currentCode || ""
    }))
    await dispatch(getVariable({ type: 'tableView' }))
    await dispatch(getTableDataFiltered({ tableId: infoBill.tableId }))

  }

  const updateParameter = async (parameter, tableId) => {

    const tableData = await dispatch(getTableDataFiltered({ tableId: infoBill.tableId }))
    const tableDataMap = tableData.payload.data

    await dispatch(updateVariableTableData({
      tableId: infoBill.tableId,
      mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))?.[0]?._id,
      data: { editParameter: { name: parameter.name, id: parameter.id, parameter: parameter } }
    }))
    const response = await dispatch(getTableDataFiltered({ tableId: infoBill.tableId }))
    const newInfoBillData = response.payload?.data?.find(tab => tab._id === infoBill._id)
    setInfoBill((prev) => ({
      ...prev,
      ...newInfoBillData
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

  }

  useEffect(() => {
   setInfoBillInTable &&  setInfoBillInTable(infoBill);
  }, [infoBill])

  useEffect(() => {
    if(globalInfoBill){
      setInfoBill(globalInfoBill);
    }
  }, [globalInfoBill])

  useEffect(() => {
    if(isLoadingLocationNewBill){
      setIsLoading(isLoadingLocationNewBill);
    }
  }, [isLoadingLocationNewBill])
  useEffect(() => {
    if(existCreateFolderNewBill){
      setExistCreateFolder(existCreateFolderNewBill);
    }
  }, [existCreateFolderNewBill])

  useEffect(() => {
    if(showModal?.id == infoBill?._id) {
      setInfoBill((prev) => ({
        ...prev,
        selectedtags: globalSelectedTags,
        tags: globalTags,
      }))

      dispatch(updateTableData({ tableId: infoBill.tableId, data: {...infoBill, selectedtags: globalSelectedTags, tags: globalTags} }))
      if(showModal?.type == '') {
        dispatch(setShowModal({type: 'cleanTags'}))
        dispatch(setGlobalSelectedTags([]))
        dispatch(setGlobalTags([]))
      }
    }
  }, [globalTags, globalSelectedTags])


  return (
    <div style={customStyleOverlay}>
      <div
        className={typeContainer !== "popup" && styles.bg}
        onClick={() => { if (typeContainer !== "popup") { handleCloseAnimation() } }}
      ></div>
      <div className={`${typeContainer !== "popup" && styles.newContactContainer} ${isClosing ? styles.closing : ''}`} style={customStyleNewContactContainer}>
        <ModalTemplate
          disabled={disabled}
          actionSave={handleCreateBill}
          onClick={() => { handleCloseAnimation() }}
          text={t("bill")}
          isAnimating={isAnimating}
          newContact={true}
          selectedContact={contact}
          reverseMobile={true}
          setShowNewBill={setShowNewBill}
          bill={true}
          saveDocument={saveDocument}
          saveDraft={saveDraft}
          type={typeContainer}
          father={"transaction"}
          customStyleModalTemplateHeader={customStyleModalTemplateHeader}
          customStyleContentContainer={customStyleContentContainer}
          customStyleButtonHeader={customStyleButtonHeader}
          customStyleModalTemplate={customStyleModalTemplate}
          setSeeBill={setSeeBill}
          docId={fatherDoc ? fatherDoc?._id : stateDoc?._id || infoBill._id}
          saveOrUpdate={docsId}
          tableId={tableId}
          tagsAndSelectedTags={{tags: infoBill.tags, selectedtags: infoBill.selectedtags}}
          stateOptions={stateOptions}
          selectedOptionState={selectedOptionState}
          setSelectedOptionState={setSelectedOptionState}
          setShowBeforeApproveDocument={setShowBeforeApproveDocument}
          handleSetDefaultState={handleSetDefaultState}
          handleEditCutomDropdownOptionState={handleEditCutomDropdownOptionState}
          handleAddState={handleAddState}
          handleDeleteState={handleDeleteState}
          stateArrayOptions={infoBill?.stateArray}
          state={infoBill?.state}
        >
          <div
            className={`${styles.loading} ${isLoading ? styles.active : ""}`}
          />
          <div className={styles.popupNewContaier} style={customStylePopupNewContaier}>
            <div className={styles.leftSide} style={customStyleLeftSide}>
              <NavigationPopups
                type={"bill"}
                setParameters={setInfoBill}
                parameters={infoBill.parameters}
                newContact={true}
                handleDelete={handleDelete}
                text={t("bill")}
                setInfoBill={setInfoBill}
                infoBill={infoBill}
                addAssetsLine={addAssetsLine}
                setShowNewBill={setShowNewBill}
                setShowDiscountModalNavigation={setShowDiscountModalNavigation}
                setShowTaxModalNavigation={setShowTaxModalNavigation}
                docsId={docsId || infoBill._id}
                beforeApproveDocument={beforeApproveDocument}
                setBeforeApproveDocument={setBeforeApproveDocument}
                handleBtnsActions={handleBtnsActions}
                setShowAddTags={setShowAddTags}
                showAddTags={showAddTags}
                setSelectedTags={setSelectedTags}
                fileInputRef={fileInputRef}
                typeContainer={typeContainer}
                customStyleNavigationPopupsContainer={customStyleNavigationPopupsContainer}
                setSeeBill={setSeeBill}
                seeBill={seeBill}
                tableType={tableType}
                canCreateTables={canCreateTables}
                canDeleteTables={canDeleteTables}
                identificationRef={identificationRef}
                clientRef={clientRef}
                invoicesLinesRef={invoicesLinesRef}
                detailsFinancialRef={detailsFinancialRef}
                payMethodsRef={payMethodsRef}
                newBillTableId={ infoBill.tableId ? infoBill.tableId : tableId }
                showCreateParameter={showCreateParameter}
                setShowCreateParameter={setShowCreateParameter}
                setCurrentLocalParameter={setCurrentLocalParameter}
                setShowBeforeApproveDocument={setShowBeforeApproveDocumentInTable}
                setShowAddTagsInTable={setShowAddTagsInTable}
                setSelectedTagsInTable={setSelectedTagsInTable}
                setShowSendEmailModalInTable={setShowSendEmailModalInTable}
                setShowSelectAgentInTable={setShowSelectAgentInTable}
                setTalkToAIAssetInfoInTable={setTalkToAIAssetInfoInTable}
                setShowCreateParameterFromPopup={setShowCreateParameterFromPopup}
                setCurrentParameter={setCurrentParameter}
                setShowDeleteTableModalParameterPopup={setShowDeleteTableModalParameterPopup}
              />
            </div>
            <div className={styles.containerNewContactForm} style={customStyleColumnRightContactInfo}>
              <form
                className={styles.newContactForm}
                id="scrollContainerBill"
              >
                <div className={styles.sectionContact} ref={identificationRef}>
                  <h5 id="identification">{t("identification")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.documentTitle}>
                      <div className={styles.documentTitleIcon}>
                        <DocumentBlackIcon />
                      </div>
                      <EditableInput
                        disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                        nameInput={"documentTitle"}
                        inputVisible={true}
                        placeholder={infoBill?.documentTitle || t("documentTitle")}
                        isEditing={inputsEditing.documentTitle}
                        value={infoBill?.documentTitle}
                        canEdit={canCreateTables}
                        sameLine={true}
                        onSave={(e) => {
                          setInfoBill({
                            ...infoBill,
                            documentTitle: e.newValue,
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            documentTitle: !prev.documentTitle,
                          }))
                        }
                        newFormat={true}
                        placeholderCustom={true}
                      ></EditableInput>

                    </div>
                    <div className={`${styles.rowContainer} ${typeContainer === "popup" && styles.rowContainerPopup}`}>
                      <div className={styles.type}>
                        <p>{t("documentType")}</p>
                        <div className={styles.dropdownContainer}>
                          <CustomDropdown
                            disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                            height="32px"
                            options={infoBill?.documentTypeArray || documentTypeOptions}
                            placeholder={t("personalized")}
                            arrowColorCustom={"#757575"}
                            father={"documentTypeNewBill"}
                            infoBill={infoBill}
                            setFeedBackIsOpen={handleSetDefaultDocumentType}
                            handleEditOption={handleEditCutomDropdownOption}
                            addOption={handleAddDocumentType}
                            handleDeleteOption={handleDeleteDocumentType}
                            generalStyleFilterSort={{ color: "#757575", maxWidth: "90%" }}
                            customStylesOptions={{ backgroundColor: "white" }}
                            selectedOption={infoBill?.documentType || []}
                            setSelectedOption={(selected) =>
                              setInfoBill((prev) => ({
                                ...prev,
                                documentType: selected,
                              }))
                            }
                          />

                        </div>
                      </div>

                      <div className={styles.contentInnerContainer}>
                        <span className={styles.titleContentInput}>
                          {t("ubication")} <p>{t("whereSaveDocument")}</p>
                        </span>
                        <InputComponent
                          disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                          readOnly={true}
                          customInputValueDefaultStyle={{ color: "#1E0045", fontWeight: "600" }}
                          value={infoBill?.location?.replace(user.id, "/" + t('accountName'))}
                          textButton={
                            true === "dont show" ? "" : t("selectUbication")
                          }
                          placeholder={"/" + t('accountName')}
                          icon={<SearchSVG />}
                          action={() => dispatch(setShowModal('locationNewBill'))}
                          graySelectLocationBtn={true}

                        />

                      </div>

                      <div className={styles.stateContainer}>
                        <p>{t("state")}</p>
                        <CustomDropdown
                          disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                          height="32px"
                          options={infoBill?.stateArray || stateOptions}
                          placeholder={'onlyState'}
                          setSelectedOption={setSelectedOptionState}
                          selectedOption={infoBill?.state || selectedOptionState}
                          setFeedBackIsOpen={handleSetDefaultState}
                          handleEditOption={handleEditCutomDropdownOptionState}
                          addOption={handleAddState}
                          handleDeleteOption={handleDeleteState}
                          father={"stateNewBill"}
                          customSelectedOption={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                          generalStyleFilterSort={{ borderRadius: "8px", maxWidth: "90%" }}
                          arrowColorCustom={"#757575"}
                          CustomDropdownOptionStyles={{ padding: "4px " }}
                        />
                      </div>
                    </div>

                    <div className={`${styles.rowContainer} ${typeContainer === "popup" && styles.rowContainerPopup}`}>
                      <div className={styles.stateContainer}>
                        <p>{t("issueDate2")}</p>
                        <CalendarContextProvider>
                          <InputCalendar
                            disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                            handleDateTask={handleEmissionDate}
                            customCalendarPopup={{ right: "auto" }}
                            fromKanban={true}
                            taskDate={infoBill?.issueDate}
                            father={"EmissionDateNewBill"}
                            customInput={{ color: "#6e6e80", fontWeight: "550", background: "#f4f4f4", fontSize: "13px" }}
                            customInputWrapper={{ background: "#f4f4f4" }}
                            customInputContainer={{ zIndex: "0" }}
                          />
                        </CalendarContextProvider>
                      </div>
                      <div className={styles.stateContainer}>
                        <p>{t("expirationDate2")}</p>
                        <CalendarContextProvider>
                          <InputCalendar
                            disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                            handleDateTask={handleExpirationDate}
                            customCalendarPopup={{ right: "auto" }}
                            fromKanban={true}
                            taskDate={infoBill?.expirationDate}
                            father={"ExpirationDateNewBill"}
                            customInput={{ color: "#6e6e80", fontWeight: "550", background: "#f4f4f4", fontSize: "13px" }}
                            customInputWrapper={{ background: "#f4f4f4" }}
                            customInputContainer={{ zIndex: "0" }}
                          />
                        </CalendarContextProvider>
                      </div>
                      <div className={styles.stateContainer}>
                        <EditableInput
                          disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                          label={t("purchaseOrder")}
                          purchaseOrder={true}
                          nameInput={"invoiceNumber"}
                          placeholder={
                            infoBill?.invoiceNumber || t("optional")
                          }
                          isEditing={inputsEditing.invoiceNumber}
                          value={infoBill?.invoiceNumber}
                          onSave={(e) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              invoiceNumber: e.newValue,
                            }));
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              invoiceNumber: !prev.invoiceNumber,
                            }))
                          }
                          newFormat={true}
                        />

                      </div>
                    </div>


                    <div className={`${styles.rowContainer} ${typeContainer === "popup" && styles.rowContainerPopup}`}>
                      <div className={`${styles.logoSelectorContainer} ${typeContainer === "popup" && styles.logoSelectorContainerPopup}`}>
                        <LogoSelector
                          disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                          text={t("logo")}
                          flexBetWeen={true}
                          logos={infoBill?.corporativeLogos || []}
                          selectedLogo={infoBill?.selectedCorporativeLogo}
                          onAddLogo={() =>
                            handleAddImageClick("corporativeLogos")
                          }
                          onDeleteLogo={(logo) =>
                            handleDeleteLogo(logo, "corporativeLogos")
                          }
                          onSelectLogo={(logo) =>
                            handleChange({
                              name: "selectedCorporativeLogo",
                              newValue: logo,
                            })
                          }
                          fileInputRef={corporativeFileInputRef}
                          onFileChange={(e) =>
                            handleFileChange(e, "corporativeLogos")
                          }
                          buttonDown={true}
                        />

                        <LogoSelector
                          disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                          text={t("signature")}
                          flexBetWeen={true}
                          logos={infoBill?.signatureImages || []}
                          selectedLogo={infoBill?.selectedSignatureImage}
                          onAddLogo={() => handleAddImageClick("signatureImages")}
                          onDeleteLogo={(logo) =>
                            handleDeleteLogo(logo, "signatureImages")
                          }
                          onSelectLogo={(logo) =>
                            handleChange({
                              name: "selectedSignatureImage",
                              newValue: logo,
                            })
                          }
                          fileInputRef={signatureFileInputRef}
                          onFileChange={(e) =>
                            handleFileChange(e, "signatureImages")
                          }
                          buttonDown={true}
                        />
                      </div>

                      <div className={styles.addNote}>
                        {createdNote && (
                          <div className={`${styles.note} ${styles[noteColor]}`}>
                            <div className={styles.text}>
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: editorContentFinal,
                                }}
                              ></span>
                            </div>
                            <div
                              className={styles.button}
                              onClick={() => {
                                handleAddNote();
                                setEditingNote(true);
                              }}
                            >
                              {t("editNote")}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className={styles.qrCodeContainer}>
                        <div className={styles.qrCodeHeader}>
                          <p>{t("QR")}</p>
                        </div>
                        <QRCodeGenerator disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true} littleSize={true} url={`https://facturagpt.com${currentLocation?.pathname}`} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.sectionContact} ref={clientRef}>
                  <h5 id="client">{t("client")}</h5>
                  <div className={styles.infoLabelIdentification}>
                     {typeContainer === "popup" && infoBill?.contacts?.length > 0 && infoBill?.contacts?.map((contact) => {

                      let currentClientInfoBill = contact?.infoBill?.find((item) => item.default);
                      if(!currentClientInfoBill) currentClientInfoBill = contact?.infoBill[0];
                      return (
                        <div className={`${styles.clientContent} ${typeContainer === "popup" && styles.clientContentPopup}`}>
                          <div className={styles.clientContentleftSide}>
                            <img src={contact?.image || emptyImage} alt="contact" />
                            <div className={styles.contactInfo}>
                              <p>{contact?.name || t('name')}</p>
                              <div className={styles.contactInfoDetails}>
                                <span>{contact?.companyEmail || t("email")}{", "}</span>
                                <span>{currentClientInfoBill?.address || t("address")}{", "}</span>
                                <span>{currentClientInfoBill?.zipCode || t("zipCodeOrPostCode")}{", "}</span>
                                <span>{currentClientInfoBill?.country || t("countryOfResidence")}</span>
                              </div>
                            </div>
                          </div>
                          <div className={styles.clientContentrightSide}>
                            <ButtonCircle onClick={() => !disabled ? handleDeleteClient(contact._id) : undefined} />
                          </div>
                        </div>
                      )
                    })}
                    <div className={`${	styles.ClientRow1} ${typeContainer === "popup" && styles.ClientRow1Popup}`}>
                      <p>{t("client")}</p>
                      <div className={styles.ClientRow1Buttons}>
                        <Button disabledOption={disabled} action={() => !disabled ? setClientShow("search") : undefined} type="white" headerStyle={{ fontSize: "14px" }}> <Lupa /> {t("search")}</Button>
                        <Button disabledOption={disabled} action={() => !disabled ? setClientShow("text") : undefined} type="white" headerStyle={{ fontSize: "14px" }}> <Pencil /> {t("text")}</Button>
                      </div>
                    </div>
                    {clientShow === "search" && (
                      <>
                        <div className={styles.ClientRow2}>
                          <SearchIconWithIcon
                            disabled={disabled}
                            onFocusP={() => setShowContactPopup(true)}
                            onBlurP={() => setShowContactPopup(false)}
                            searchTerm={inputValue}
                            setSearchTerm={setInputValue}
                            placeholder={t("searchContact")}
                            father="clientNewBill"
                            ref={searchTermRef}

                          />

                          {showContactPopup && (
                            <ContactsPopup
                              ref={contactsRef}
                              handleContactClick={handleClientPopupClick}
                              type="contact"
                              slice={3}
                              father={"clientNewBill"}
                              setNewContact={(e) => {
                                if(typeContainer === "popup") {
                                  dispatch(setShowModal('newContact'));
                                } else {
                                  setShowNewContact(e);
                                }
                              }}
                              inputValue={inputValue}
                              customStyle={{
                                bottom: "inherit",
                              }}
                            />
                          )}
                        </div>

                        <div className={styles.ClientRow3}>
                          <p>{t("searchContact3")}</p>
                        </div>
                      </>
                    )}
                    {typeContainer !== "popup" && infoBill?.contacts?.length > 0 && infoBill?.contacts?.map((contact) => {

                      let currentClientInfoBill = contact?.infoBill?.find((item) => item.default);
                      if(!currentClientInfoBill) currentClientInfoBill = contact?.infoBill[0];
                      return (
                        <div className={styles.clientContent}>
                          <div className={styles.clientContentleftSide}>
                            <img src={contact?.image || emptyImage} alt="contact" />
                            <div className={styles.contactInfo}>
                              <p>{contact?.name || t('name')}</p>
                              <div className={styles.contactInfoDetails}>
                                <span>{contact?.companyEmail || t("email")}{", "}</span>
                                <span>{currentClientInfoBill?.address || t("address")}{", "}</span>
                                <span>{currentClientInfoBill?.zipCode || t("zipCodeOrPostCode")}{", "}</span>
                                <span>{currentClientInfoBill?.country || t("countryOfResidence")}</span>
                              </div>
                            </div>
                          </div>
                          <div className={styles.clientContentrightSide}>
                            <ButtonCircle onClick={() => !disabled ? handleDeleteClient(contact._id) : undefined} />
                          </div>
                        </div>
                      )
                    })}

                    {clientShow === "text" && (
                      <div className={styles.ClientRow4}>
                        <textarea type="text" placeholder={t("billingAddressRecipient")}
                          value={infoBill?.billingAddressRecipient}
                          onChange={(e) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              billingAddressRecipient: e.target.value,
                            }));
                          }} />
                      </div>
                    )}
                    <div className={styles.ClientRow5}>
                      <p>{t("language")} :</p>
                      <div className={styles.dropdownContainer}>
                        <CustomDropdown
                          disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                          options={countryOptions}
                          selectedOption={infoBill?.language === t("España") ?
                            `${t("default")} (${countryOptions[0]})` : infoBill?.language ? infoBill?.language : `${t("default")} (${countryOptions[0]})`}
                          height="31px"
                          setSelectedOption={(selected) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              language: selected,
                            }));
                          }}
                          placeholder={t("defaultLanguage")}
                          customdropdownContainerStyles={{ maxWidth: typeContainer === "popup" ? "150px" : "200px" }}
                          generalStyleFilterSort={{
                            maxWidth: "200px", minWidth: "50px", width: "fit-content",
                            backgroundColor: "transparent", color: "#264F88", fontSize: "14px"
                          }}
                          textStyles={{
                            fontWeight: 700,
                            color: "#264F88",
                            fontSize: "14px",
                            marginLeft: "6px",
                            userSelect: "none",
                            textDecoration: "underline",
                          }}
                          arrowColorCustom={"#264F88"}
                        />
                      </div>
                    </div>
                    <div className={styles.ClientRow5}>
                      <p>{t("currency")} :</p>
                      <CustomDropdown
                        disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                        options={currencyOptions}
                        selectedOption={infoBill?.currency || []}
                        setSelectedOption={(selected) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            currency: selected,
                          }));
                        }}
                        height="31px"
                        placeholder={t("euro")}
                        customdropdownContainerStyles={{ maxWidth: "300px", display: "flex", justifyContent: "end" }}
                        generalStyleFilterSort={{
                          maxWidth: "300px", width: "fit-content", minWidth: "50px",
                          backgroundColor: "transparent", color: "#264F88", fontSize: "14px"
                        }}
                        textStyles={{
                          fontWeight: 700,
                          color: "#264F88",
                          fontSize: "14px",
                          marginLeft: "6px",
                          userSelect: "none",
                          textDecoration: "underline",
                        }}
                        arrowColorCustom={"#264F88"}
                      />
                    </div>
                  </div>
                </div>

                <div className={`${styles.invoicesLinesContainer} ${typeContainer === "popup" && styles.invoicesLinesContainerPopup}`} ref={invoicesLinesRef}>
                  <div className={styles.invoicesLinesHeader}>

                    <h5 id="invoicesLines">{t("invoicesLines")}</h5>
                  {typeContainer === "popup" && <div className={styles.invoiceRow1Search}>
                        <SearchIconWithIcon
                          disabled={disabled}
                          ref={searchInputRefInvoice}
                          searchTerm={inputValue2}
                          setSearchTerm={setInputValue2}
                          placeholder={t("searchAssetsInDocument")}
                          father="InvoiceNewBill"
                        >
                          <div className={styles.slash} onClick={() => { setInputValue2(""); searchInputRefInvoice.current.focus(); }}>
                            /
                          </div>
                        </SearchIconWithIcon>
                      </div>}
                    <div className={styles.invoicesLinesButtons}>
                      <Button disabledOption={disabled} type="white"
                        headerStyle={{ fontSize: "14px", borderRadius: "999px" }} action={!disabled ? () => {
                          handleAddTitle();
                        } : undefined}>
                        <AddBlack /> {t("addSectionTitle2")}</Button>
                      <Button disabledOption={disabled} action={!disabled ? () => {
                        handleAddAsset();
                      } : undefined} type="white" headerStyle={{ fontSize: "14px", borderRadius: "999px" }}> <AddBlack /> {t("addAssetsLine")}</Button>
                    </div>

                  </div>
                  <div className={styles.infoLabelIdentification}>
                   {typeContainer !== "popup" && <div className={styles.invoiceRow1}>
                      <div className={styles.invoiceRow1Search}>
                        <SearchIconWithIcon
                          disabled={disabled}
                          ref={searchInputRefInvoice}
                          searchTerm={inputValue2}
                          setSearchTerm={setInputValue2}
                          placeholder={t("search")}
                          father="InvoiceNewBill"
                        >
                          <div className={styles.slash} onClick={() => { setInputValue2(""); searchInputRefInvoice.current.focus(); }}>
                            /
                          </div>
                        </SearchIconWithIcon>
                      </div>
                      <p> X {t("results")}</p>
                    </div>}

                  </div>

                  <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={infoBill?.localAssets?.map(p => p.id) || []} strategy={verticalListSortingStrategy}>
                      <ul className={styles.displayList}>
                        {infoBill?.localAssets?.filter(p =>
                          inputValue2 === "" ? true :
                            (p?.name?.toLowerCase()?.includes(inputValue2.toLowerCase()) ||
                              p?.description?.toLowerCase()?.includes(inputValue2.toLowerCase()))).map((item, index) =>
                              (
                                <NewBillSortableItem
                                  disabled={disabled}
                                  key={item.id}
                                  parameter={item}
                                  index={index}
                                  setInputsEditing={setInputsEditing}
                                  inputsEditing={inputsEditing}
                                  setInfoBill={setInfoBill}
                                  infoBill={infoBill}
                                  setShowDiscountModal={setShowDiscountModal}
                                  showDiscountModal={showDiscountModal}
                                  setShowTaxModal={setShowTaxModal}
                                  showTaxModal={showTaxModal}
                                  setSelectedAssetLine={setSelectedAssetLine}
                                  handleOpenAsset={handleOpenAsset}
                                  handleAddAssetWithTitle={handleAddAssetWithTitle}
                                  saveDocumentUnclosed={saveDocumentUnclosed}
                                  typeContainer={typeContainer}

                                />
                              ))}
                      </ul>
                    </SortableContext>
                  </DndContext>

                </div>

                <div className={styles.sectionContact} ref={detailsFinancialRef}>
                  <h5 id="detailsFinancial">{t("detailsFinancial")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={`${styles.detailsFinancialContainer} ${typeContainer === "popup" && styles.detailsFinancialContainerPopup}`}>
                      <div className={styles.detailsContainer}>
                        <div className={styles.textAndImport}>
                          <p>{t("taxBase")}</p>
                          <p>{t(infoBill?.totalBaseImport || "0,00")} €</p>
                        </div>
                        <div className={styles.textAndImport}>
                          <p>{t("tax")}</p>
                          <p>{t((infoBill?.totalTaxes || 0)?.toFixed(2) || "0,00")} €</p>
                        </div>
                        {infoBill?.equivalenceSurchargeChecked && (
                          <div className={styles.textAndImport}>
                            <p>{t("equivalenceSurcharge")} (0%)</p>
                            <p>{t((infoBill?.totalBaseImport * infoBill?.equivalenceSurcharge / 100 || 0)?.toFixed(2) || "0,00 ")} €</p>
                          </div>)}
                        {infoBill?.retentionChecked && (
                          <div className={styles.textAndImport}>
                            <p>{t("retention")} (0%)</p>
                            <p>- {t((infoBill?.totalBaseImport * infoBill?.retention / 100 || 0)?.toFixed(2) || "0,00 ")} €</p>
                          </div>)}
                        {infoBill?.expensesCoveredChecked && (
                          <div className={styles.textAndImport}>
                            <p>{t("expensesCovered")}</p>
                            <p>-{t((infoBill?.totalExpensesCovered || 0)?.toFixed(2) || "0,00")} €</p>
                          </div>)}
                        <div className={styles.textAndImportBlack}>
                          <p>{t("subtotal")}</p>
                          <p>{t((infoBill?.subtotal || 0)?.toFixed(2) || "0,00")} €</p>
                        </div>
                        {infoBill?.discountGlobalChecked && (
                          <div className={styles.textAndImport}>
                            <p>{t("discount")}</p>
                            <p> - {t(infoBill?.totalBaseImport * infoBill?.discountGlobal / 100 || "0,00 ")} €</p>
                          </div>)}
                        {infoBill?.amountAlreadyPaidChecked && (
                          <div className={styles.textAndImport}>
                            <p>{t("amountAlreadyPaid")}</p>
                            <p> - {t((infoBill?.amountAlreadyPaid || 0) || "0,00 €")}</p>
                          </div>)}
                        <div className={styles.totalToPay}>
                          <p>{t("totalToPay")}</p>
                          <p>{t((infoBill?.totalToPay || 0)?.toFixed(2) || "0,00")} €</p>
                        </div>
                      </div>
                      <div className={styles.checkboxTextContainer}>
                        <div className={styles.textAndInputContainer}>
                          <p>{t("incomeType")}</p>

                          <CustomDropdown
                            disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                            options={incomeTypeOptions}
                            selectedOption={infoBill?.incomeType || ""}
                            setSelectedOption={(selected) => setInfoBill((prev) => ({
                              ...prev,
                              incomeType: selected,
                            }))}
                            height="31px"
                            father="typeIncome"
                            placeholder={t("unclassified")}
                            customdropdownContainerStyles={{ width: "100%" }}
                            customStylesOptions={{
                              background: "white", height: "230px",
                              overflowY: "scroll", scrollbarWidth: "none",
                              msOverflowStyle: "none", 
                              WebkitScrollbar: "none" 
                            }}
                            generalStyleFilterSort={{
                              width: "auto",
                              color: "#757575",
                            }}
                            textStyles={{
                              color: "#757575",
                              fontSize: typeContainer === "popup" ? "12px" : "14px",
                              userSelect: "none",
                            }}
                            arrowColorCustom={"#757575"}
                          />

                        </div>
                        <div className={styles.textAndInputContainer}>
                          <div className={styles.checkBoxAndText}>
                            <input className={styles.checkbox} disabled={disabled} type="checkbox" checked={infoBill?.discountGlobalChecked}
                              onChange={(e) => {
                                setInfoBill((prev) => ({
                                  ...prev,
                                  discountGlobalChecked: e.target.checked,
                                }));
                              }}
                            />
                            <p>{t("discountGlobal")} (%)</p>
                          </div>
                          {infoBill?.discountGlobalChecked && (
                            <div className={styles.inputAndText}>
                              <div className={styles.inputContainer}>
                                <EditableInput
                                  disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                                  symbol={"%"}
                                  placeholder={t(infoBill.discountGlobal) || t("percentage")}
                                  isEditing={inputsEditing.discountGlobal}
                                  value={t(infoBill.discountGlobal)}
                                  showEditButton={true}
                                  inputVisible={true}
                                  sameLine={true}
                                  customInput={{ fontSize: typeContainer === "popup" ? "12px" : "14px", color: "#71717a", width: "100%" }}
                                  customSpan={{ fontSize: "14px", color: "#222222" }}
                                  customLabelEditableInput={{ gap: "0" }}
                                  placeholderColor="#71717a"
                                  onSave={(e) => {
                                    setInfoBill({
                                      ...infoBill,
                                      discountGlobal: e.newValue,
                                    });
                                  }}
                                  onClick={() =>
                                    setInputsEditing((prev) => ({
                                      ...prev,
                                      discountGlobal: !prev.discountGlobal,
                                    }))
                                  }
                                  newFormat={true}
                                ></EditableInput>
                              </div>
                              <div className={styles.textContainer}>
                                <p>- {t(infoBill?.totalBaseImport * infoBill?.discountGlobal / 100 || "0,00 ")} €</p>
                              </div>
                            </div>
                          )}

                        </div>
                        <div className={styles.textAndInputContainer}>
                          <div className={styles.checkBoxAndText}>
                            <input disabled={disabled} type="checkbox" checked={infoBill?.equivalenceSurchargeChecked}
                              onChange={(e) => {
                                setInfoBill((prev) => ({
                                  ...prev,
                                  equivalenceSurchargeChecked: e.target.checked,
                                }));
                              }}
                            />
                            <p>{t("equivalenceSurcharge")} (%)</p>
                          </div>
                          {infoBill?.equivalenceSurchargeChecked && (
                            <div className={styles.inputAndText}>
                              <div className={styles.inputContainer}>
                                <EditableInput
                                  disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                                  symbol={"%"}
                                  placeholder={t(infoBill.equivalenceSurcharge) || t("percentage")}
                                  isEditing={inputsEditing.equivalenceSurcharge}
                                  value={t(infoBill.equivalenceSurcharge)}
                                  showEditButton={true}
                                  inputVisible={true}
                                  sameLine={true}
                                  customInput={{ fontSize: typeContainer === "popup" ? "12px" : "14px", color: "#71717a" }}
                                  customSpan={{ fontSize: "14px", color: "#222222" }}
                                  customLabelEditableInput={{ gap: "0" }}
                                  placeholderColor="#71717a"
                                  onSave={(e) => {
                                    setInfoBill({
                                      ...infoBill,
                                      equivalenceSurcharge: e.newValue,
                                    });
                                  }}
                                  onClick={() =>
                                    setInputsEditing((prev) => ({
                                      ...prev,
                                      equivalenceSurcharge: !prev.equivalenceSurcharge,
                                    }))
                                  }
                                  newFormat={true}
                                ></EditableInput>
                              </div>
                              <div className={styles.textContainer}>
                                <p>{t(infoBill?.totalBaseImport * infoBill?.equivalenceSurcharge / 100 || "0,00 ")} €</p>
                              </div>
                            </div>
                          )}

                        </div>
                        <div className={styles.textAndInputContainer}>
                          <div className={styles.checkBoxAndText}>
                            <input disabled={disabled} type="checkbox" checked={infoBill?.retentionChecked}
                              onChange={(e) => {
                                setInfoBill((prev) => ({
                                  ...prev,
                                  retentionChecked: e.target.checked,
                                }));
                              }}
                            />
                            <p>{t("retention")}</p>
                          </div>
                          {infoBill?.retentionChecked && (
                            <div className={styles.inputAndText}>
                              <div className={styles.inputContainer}>
                                <EditableInput
                                  disabled={(infoBill?.finalState === "cancelDocument" || infoBill?.finalState === "approveDocument") && true}
                                  symbol={"%"}
                                  placeholder={t(infoBill.retention) || t("percentage")}
                                  isEditing={inputsEditing.retention}
                                  value={t(infoBill.retention)}
                                  showEditButton={true}
                                  inputVisible={true}
                                  sameLine={true}
                                  customInput={{ fontSize: typeContainer === "popup" ? "12px" : "14px", color: "#71717a" }}
                                  customSpan={{ fontSize: "14px", color: "#222222" }}
                                  customLabelEditableInput={{ gap: "0" }}
                                  placeholderColor="#71717a"
                                  onSave={(e) => {
                                    setInfoBill({
                                      ...infoBill,
                                      retention: e.newValue,
                                    });
                                  }}
                                  onClick={() =>
                                    setInputsEditing((prev) => ({
                                      ...prev,
                                      retention: !prev.retention,
                                    }))
                                  }
                                  newFormat={true}
                                ></EditableInput>
                              </div>
                              <div className={styles.textContainer}>
                                <p>- {t(infoBill?.totalBaseImport * infoBill?.retention / 100 || "0,00 ")} €</p>
                              </div>
                            </div>
                          )}

                        </div>
                        <div className={styles.textAndInputContainer}>
                          <div className={styles.checkBoxAndText}>
                            <input disabled={disabled} type="checkbox" checked={infoBill?.expensesCoveredChecked}
                              onChange={(e) => {
                                setInfoBill((prev) => ({
                                  ...prev,
                                  expensesCoveredChecked: e.target.checked,
                                }));
                              }}
                            />
                            <p>{t("expensesCovered")}</p>
                          </div>
                          {infoBill?.expensesCoveredChecked && (
                            <div className={styles.expensesCoveredContainer}>
                              {infoBill?.expensesCovered?.length > 0 && infoBill?.expensesCovered?.map((expense, index) => (
                                <div className={styles.inputAndText}>
                                  <div className={styles.inputContainer}>
                                    <div className={styles.doubleInputContainer}>
                                      <div className={styles.textContainer}>
                                        <div className={styles.textContainerLeft}>
                                        <p>{expense.expensesCovered || t("expensesCovered")  }</p>
                                        </div>
                                        <div className={styles.textContainerRight}>
                                        <p>- {expense.import || t("0,00")} €</p>
                                        <Pencil onClick={() => setEditingExpensesCovered( editingExpensesCovered === expense.id ? null : expense.id)}/>
                                        <div className={styles.deleteButtonContainer}>
                                    <DeleteButton disabled={disabled}
                                      customStyleAssetLine={{ padding: "2px", backgroundColor: "#C5221F" }}
                                      action={() => {
                                        if (!disabled) {
                                          setInfoBill((prev) => ({
                                            ...prev,
                                            expensesCovered: prev.expensesCovered.filter((_, i) => i !== index),
                                          }));
                                        }
                                      }}
                                    />
                                  </div>
                                  </div>
                                        </div>
                                        {editingExpensesCovered === expense.id && (
                                          <div className={`${styles.inputContainer} ${typeContainer !== "popup" && styles.inputContainerModal}`} >
                                              <div className={styles.firstInputContainer}>
                                          <input type="text" placeholder={t("expensesCovered")} value={expense.expensesCovered} onChange={(e) =>{
                                        setInfoBill({
                                          ...infoBill,
                                          expensesCovered: infoBill.expensesCovered.map((item) =>
                                            item.id === expense.id ? { ...item, expensesCovered: e.target.value } : item
                                          ),
                                        });
                                      } } />
                                      </div>
                                      <div className={styles.secondInputContainer}>
                                          <input type="text" placeholder={t("import")} value={expense.import} onChange={(e) =>{
                                        setInfoBill({
                                          ...infoBill,
                                          expensesCovered: infoBill.expensesCovered.map((item) =>
                                            item.id === expense.id ? { ...item, import: e.target.value } : item
                                          ),
                                        });
                                      } }  />
                                      <span className={styles.euroSpan}>€</span>
                                      </div>
                                        </div>
                                        )}
                                    </div>
                                  </div>
                                  
                                </div>
                              ))}
                              <Button disabledOption={disabled} headerStyle={{
                                borderRadius: "100%", backgroundColor: "#343330",
                                color: "white", padding: "2px",
                                width: "20px", height: "20px", fontSize: "20px"
                              }}
                                action={() => setInfoBill((prev) => ({
                                  ...prev, expensesCovered: [...(prev.expensesCovered || []), { expensesCovered: "", import: "", id: Date.now() }],
                                }))}>
                                +
                              </Button>
                            </div>
                          )}

                        </div>
                        <div className={styles.textAndInputContainer}>
                          <div className={styles.checkBoxAndText}>
                            <input disabled={disabled} type="checkbox" checked={infoBill?.amountAlreadyPaidChecked}
                              onChange={(e) => {
                                setInfoBill((prev) => ({
                                  ...prev,
                                  amountAlreadyPaidChecked: e.target.checked,
                                }));
                              }}
                            />
                            <p>{t("amountAlreadyPaid")} </p>
                          </div>
                          {infoBill?.amountAlreadyPaidChecked && (
                            <div className={styles.inputAndText}>
                              <div className={`${styles.amountAlreadyPaidContainer} ${typeContainer === "popup" && styles.amountAlreadyPaidContainerPopup}`}>
                                <span className={styles.lessSpan}>-</span>
                                <input type="text" value={infoBill?.amountAlreadyPaid} onChange={(e) => {
                                  setInfoBill((prev) => ({
                                    ...prev,
                                    amountAlreadyPaid: e.target.value,
                                  }));
                                }} placeholder={t("import")} />
                                <span className={styles.euroSpan}>€</span>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    </div>
                  </div>
                </div>


                <div className={styles.sectionContact} ref={payMethodsRef}>
                  <div className={styles.payMethodsheader} style={customStyleColumnDirection}>
                    <h5 id="paymentMethods">{t("conditionsPaymethod")}</h5>
                  </div>
                  <div className={styles.infoLabelIdentification}>
                    <div className={`${styles.conditionsPaymethodContent} ${typeContainer === "popup" && styles.conditionsPaymethodContentPopup}`}>
                      <textarea
                        disabled={disabled}
                        rows={6}
                        value={infoBill?.conditionsPaymethod}
                        placeholder={t("exPaymentIsDueWithin15Days")}
                        onChange={(e) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            conditionsPaymethod: e.target.value,
                          }));
                        }}
                      />
                      <div className={styles.buttonsContainer}>
                        <ButtonDiferentContentScreen
                          disabledOption={disabled}
                          threshold={768}
                          smallContent={<AddBlack />}
                          largeContent={<><AddBlack />{ typeContainer === "popup" ? t("addPayMethod2") : t("addPayMethod")}</>}
                          buttonProps={{ type: "white", action: (e) => addPayMethod(e), headerStyle: { borderRadius: "999px" , fontSize: typeContainer === "popup" ? "12px" : "14px" } }}
                        />
                      </div>
                      {infoBill?.paymethod?.length > 0 && (
                        <div>
                          <div className={styles.payMethodInfoBill}>
                            <div className={styles.detailsBill}>
                              <div className={`${styles.optionsDetailsBill} ${styles.buttonSpecialPosition}`} >
                                <Button disabledOption={disabled}
                                  action={() => {
                                    setInfoBill((prev) => {
                                      const updatedPayMethods = [
                                        ...prev.paymethod,
                                      ];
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
                                  headerStyle={{ fontSize: typeContainer === "popup" ? "12px" : "14px" }}
                                >
                                  {t("save")}
                                </Button>
                              </div>
                            </div>

                            {Array.isArray(infoBill.paymethod) &&
                              [...infoBill.paymethod]
                                .sort(
                                  (a, b) =>
                                    (b.default === true) - (a.default === true)
                                )
                                .map((method, index) => (
                                  <div
                                    key={index}
                                    className={styles.infoBillContainer}
                                  >
                                    {editingIndexPayMethod == index && (
                                      <PayMethod
                                        method={currentPayMethod}
                                        onChange={handlePayMethodChange}
                                        containerType={typeContainer}
                                      />
                                    )}
                                    <div className={styles.info}>

                                      {typeContainer !== "popup" ? (
                                        <p className={styles.infoPayMethod}>
                                        {method.default && <CheckIconGreen />}
                                      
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
                                      </p>) : (
                                         <p className={styles.infoPayMethod}>
                                         {method.default && <CheckIconGreen />}
                                       
                                         <span>{method.bank || t("bank")},  {method.accountNumber ||
                                             t("accountNumber")}
                                           ,{" "}
                                           {" "}
                                           {method.swift || t("swiftBic")},{" "}
                                           {method.routingNumber ||
                                             t("routingNumber")}
                                           ,{" "}
                                           {" "}
                                           {method.currency || t("currency")}
                                            </span>
                                        
                                        
                                       </p>)}
                                      <div
                                        onClick={() => {
                                          if (!disabled) {
                                            if (editingIndexPayMethod === index) {
                                              setInfoBill((prev) => {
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
                                          }
                                        }}
                                        className={styles.editPencilContainer}
                                      >
                                        <Pencil />
                                      </div>
                                      <DeleteButton disabled={disabled} action={() => {
                                        if (!disabled) {
                                          const updatedPayMethods = [
                                            ...infoBill.paymethod,
                                          ];
                                          updatedPayMethods.splice(index, 1);
                                          setInfoBill((prev) => ({
                                            ...prev, paymethod: updatedPayMethods,
                                          }));
                                        }
                                      }} />
                                    </div>

                                  </div>
                                ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

               
                {showLocationModal && (
                  <SelectLocation
                    onClose={() => setShowLocationModal(false)}
                    setSelectedLocationNew={(option) => {
                      setInfoBill((prev) => ({
                        ...prev,
                        location: option,
                      }));
                    }}
                    selectedLocationNew={infoBill?.location}
                    showNewFolder={false}
                    setIsLoading={setIsLoading}
                    existCreateFolder={existCreateFolder}
                  />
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
            handleCreateBill(e)
          }}> <SaveIcon />{t("save")}</Button>
          </div>
        )}

        {showCorporativeModal && (
          <CorporativeModalText
            title={corporativeTitle}
            message={corporativeMessage}
            setState={setShowCorporativeModal}
            father={'NewBIll'}
          />
        )}
        {hasNote && (
          <>
            <CreateNotePopup
              hasNote={hasNote}
              setHasNote={setHasNote}
              noteColor={noteColor}
              setNoteColor={setNoteColor}
              setCreatedNote={setCreatedNote}
              editorContentFinal={editorContentFinal}
              setEditorContentFinal={setEditorContentFinal}
              setEditingNote={setEditingNote}
              editingNote={editingNote}
              isAnimating={isAnimating}
              setIsAnimating={setIsAnimating}
            />
          </>
        )}
        {showNewContact && (
          <>
            <NewContact
              setShowNewContact={setShowNewContact}
              newContactProp={true}
              showNewContact={showNewContact}
              customStyleNewContactContainer={{ width: "100vw" }}

            />
          </>
        )}
        {showDiscountModal && (
          <AddDiscount
            setShowDiscountModal={setShowDiscountModal}
            customStyleBg={{ top: "-50vh", left: "-50vw" }}
            customAddTaxContainer={{ width: "550px" }}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setEditingDiscount={setEditingDiscount}
            setDiscountQuantity={(value) => {
              handleInputChange(selectedAssetLine, "discountQuantity", value);
            }}
            fatherSelectedDiscount={infoBill?.localAssets?.find(asset => asset.id === selectedAssetLine)?.discountQuantity}
          />
        )}

        {showBeforeApproveDocument && (
          <BeforeApprovingPopup
            handleFinalState={handleFinalState}
            user={user}
            disabled={disabled}
            stateOptions={stateOptions}
            setSelectedOptionState={setSelectedOptionState}
            selectedOptionState={selectedOptionState}
            setBeforeApproveDocument={setShowBeforeApproveDocument}
            icons={[]}
            father={'NewBIll'}
            selectedOption={selectedOptionState}
            selectedColor={selectedColor}
            handleSetDefaultState={handleSetDefaultState}
            handleEditCutomDropdownOptionState={handleEditCutomDropdownOptionState}
            handleAddState={handleAddState}
            handleDeleteState={handleDeleteState}
            stateArrayOptions={infoBill?.stateArray}
            setShowHistoryStatesNewBill={setShowHistoryStatesNewBill}
            state={infoBill?.state}
          />
        )}

        {showHistoryStatesNewBill && (
          <ModalStatesDoc
            disabled={disabled}
            tableHeaders={tableHeaders}
            statesStripe={infoBill?.historyStateArray || []}
            renderRow={renderRow}
            icons={icons}
            setShowStatesStripes={setShowHistoryStatesNewBill}
            optionsName={optionsName}
            setShowSecurityModal={setShowSecurityModal}
            father={'NewBIll'}
          />
        )}

        {showSecurityModal && (
          <DeleteChatAgents
            user={user}
            variant={'confirm'}
            type={showSecurityModal}
            showDeleteTableModal={showSecurityModal}
            setShowDeleteTableModal={setShowSecurityModal}
            handleFinalState={handleFinalState}
            father={'NewBIll'}

          />
        )}
        {showTaxModal && (
          <AddTax
            setShowTaxModal={setShowTaxModal}
            customStyleBg={{ top: "-50vh", left: "-50vw" }}
            customAddTaxContainer={{ width: "550px" }}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setTaxQuantity={(value) => {
              handleInputChange(selectedAssetLine, "taxQuantity", value);
            }}
            fatherSelectedTax={infoBill?.localAssets?.find(asset => asset.id === selectedAssetLine)?.taxQuantity}
            setEditingTax={setEditingTax}

          />
        )}

        {showDiscountModalNavigation && (
          <AddDiscount
            showDiscountModal={showDiscountModal}
            setShowDiscountModal={setShowDiscountModalNavigation}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setDiscountQuantity={(value) => {
              setInfoBill((prev) => ({
                ...prev,
                discount: value.quantity,
                discountPercentage: value.quantity,
              }));
            }}
            handlePercentageChange={handlePercentageChange}
          />
        )}
        {showTaxModalNavigation && (
          <AddTax
            setShowTaxModal={setShowTaxModalNavigation}
            showTaxModal={showTaxModal}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setTaxQuantity={(value) => {
              setInfoBill((prev) => ({
                ...prev,
                tax: value,
                taxPercentage: value,
              }));
            }}
            handlePercentageChange={handlePercentageChange}
          />
        )}
        {showAddTags && (
          <NewTag
            setShowNewTagModal={setShowAddTags}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            setTags={setTags}
            tags={tags}
            customStyleNewTagContainer={{ width: "50vw" }}
          />
        )}

        {showDeleteBill &&
          <DeleteChatAgents
            user={user}
            setDeleteChats={setShowDeleteBill}
            handleDeleteCategory={handleDeleteBill}
            deleteCategory={showDeleteBill}
            setShowDeleteTableModal={setShowDeleteBill}
            type={'bill'}
            father={'NewBIll'}
            variant={'simple'}
          />}

        {showCreateParameter && (
          <CreateParameterPopup
            saveParameter={saveParameter}
            updateParameter={updateParameter}
            setShowCreateParameter={setShowCreateParameter}
            setState={setInfoBill}
            setLocationState={setLocationState}
            setTypeLocation={setTypeLocation}
            locationParameter={locationParameter}
            setLocationParameter={setLocationParameter}
            initialParameterType={currentLocalParameter?.type || null}
            setInitialParameterType={setInitialParameterType}
            setCurrentParameter={setCurrentLocalParameter}
            currentParameter={currentLocalParameter}
            data={infoBill}
          />
        )}

      </div>
    </div>
  );
};

export default NewBIll;
