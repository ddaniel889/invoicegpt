import { FaChevronDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from "uuid";
import React, { useEffect, useRef, useState } from "react";
import styles from "./NewBIll.module.css";
import { ReactComponent as AddBlack } from "../../assets/addBlack.svg";
import { ReactComponent as ArrowSquare } from "../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as ArrowSquareInGreen } from "../../assets/ArrowSquareInGreen.svg";
import { ReactComponent as BlackCheckboxIcon } from "../../assets/blackCheckboxIcon.svg";
import { ReactComponent as CloseXIcon } from "../../assets/CloseXIcon.svg";
import { ReactComponent as DocumentBlackIcon } from "../../assets/documentsBlack.svg";
import { ReactComponent as GreenMailIcon } from "../../assets/greenMailIcon.svg";
import { ReactComponent as Lupa } from "../../assets/searchMagnify.svg";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as WhiteFolder } from "../../assets/whiteFolder.svg";
import { ReactComponent as CheckIconGreen } from "../../assets/checkIconGreen.svg";
import { ReactComponent as ButtonCircle } from "../../assets/buttonCircle.svg";
import { ReactComponent as LittleIconStateStripeDefaulted2 } from "../../assets/littleIconStateStripeDefaulted2.svg";
import { ReactComponent as LittleIconStateStripeDue } from "../../assets/littleIconStateStripeDue.svg";
import { ReactComponent as LittleIconStateStripePaid2 } from "../../assets/littleIconStateStripePaid2.svg";
import { ReactComponent as LittleIconStateStripePending } from "../../assets/littleIconStateStripePending.svg";
import { ReactComponent as LittleIconStateStripeVoided2 } from "../../assets/littleIconStateStripeVoided2.svg";
import AiIcon2 from "../../assets/AIcon.svg";
import KIcon from "../../assets/KIcon.svg";
import profileImage from "../../assets/profileIcon.svg";
import AddDiscount from "../AddDiscount/AddDiscount";
import AddTax from "../AddTax/AddTax";
import Advertency from "../Automate/Components/Advertency/Advertency";
import AssetLine from "../AssetLine/AssetLine";
import Button, { ButtonDiferentContentScreen } from "../Button/Button";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import CreateNotePopup from "../CreateNotePopup/CreateNotePopup";
import CustomAutomationsWrapper from "../CustomAutomationsWrapper/CustomAutomationsWrapper";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import DeleteButton from "../DeleteButton/DeleteButton";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import InfoClientBill from "../InfoBill/InfoClientBill/InfoClientBill";
import InputComponent from "../InputComponent/InputComponent";
import LogoSelector from "../LogoSelector/LogoSelector";
import ModalTemplate from "../ModalTemplate/ModalTemplate";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import NewBillSortableItem from "./NewBillSortableItem";
import NewTag from "../NewTag/NewTag";
import OptionsSwitchComponent from "../OptionsSwichComponent/OptionsSwitchComponent";
import PayMethod from "../PayMethod/PayMethod";
import QRCodeGenerator from "../QRCodeGenerator/QRCodeGenerator";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import SearchSVG from "../Automate/svgs/SearchSVG";
import SelectLocation from "../SelectLocation/SelectLocation";
import VariableListModal from "../VariableListModal/VariableListModal";
import VariableModal from "../VariableModal/VariableModal";
import { createTable, createTableData, getTableDataById, getTableDataFiltered, getTables, refreshTableInfo } from "../../../../actions/user";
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
import { CalendarContext, CalendarContextProvider } from '../../screens/CalendarView/CalendarContext';
import { InputCalendar } from '../../screens/CalendarView/Calendar/components/InputCalendar';
import BeforeApprovingPopup from "../BeforeApprovingPopup/BeforeApprovingPopup.jsx";
import ModalStatesDoc from "../modalStatesDoc/ModalStatesDoc.jsx";
import { formatAgoDate } from "../../../../utils/agoDateUtil";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";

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
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';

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
  customStyleButtonContainer,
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
  canDeleteTables
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation("navbarAdmin");
  const { contact } = useSelector((state) => state.contacts);
  const navigate = useNavigate();
  const { user, fatherNewBill, fatherIdNewBill } = useSelector((state) => state.user);
  const [hasNote, setHasNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [showVariableModal, setShowVariableModal] = useState(false);
  const [typeVariableModal, setTypeVariableModal] = useState("category");
  const [showVariableListModal, setShowVariableListModal] = useState(false);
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
  const [localAssets, setLocalAssets] = useState([]);
  const [clientShow, setClientShow] = useState("search");
  const [showContactPopup, setShowContactPopup] = useState(false);
  const contactsRef = useRef(null);
  const searchTermRef = useRef(null);
  const [showClientSelected, setShowClientSelected] = useState(false);
  const [currentClientInfoBill, setCurrentClientInfoBill] = useState(null);
  const [showNewContact, setShowNewContact] = useState(false);
  const [stateStripe, setStateStripe] = useState(selectedOptionState);
  const [selectedColor, setSelectedColor] = useState("");
  const [icon, setIcon] = useState(null);
  const [showBeforeApproveDocument, setShowBeforeApproveDocument] = useState(false);
  const [showHistoryStatesNewBill, setShowHistoryStatesNewBill] = useState(false);
  const dotsButtonRef = useRef(null);
  const [statesStripe, setStatesStripe] = useState([{
    logo: 1,
    state: 1,
    createdAt: new Date().toISOString(),
  },]);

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
    <LittleIconStateStripePaid2 />,
    <LittleIconStateStripePending />,
    <LittleIconStateStripeDefaulted2 />,
    <LittleIconStateStripeDue />,
    <LittleIconStateStripeVoided2 />,
  ];

  const colorsIndex = ['#009F7A', '#FF9D00', '#FF5500', '#C5221F', '#8A0300'];

  const renderRow = (row, index) => (
    <tr key={index}>
      {/* <td>{icons[row.logo]}</td> */}
      <td > <div className={styles.quadrateStateTextContainer}> 
                <div ref={dotsButtonRef} className={styles.dotsButtonContainer}  >
                <HorizontalDots />
              </div>
                 <div className={styles.quadrateStateContainer} style={{ backgroundColor:  row?.color ? `${row?.color}20` : "#4F566020" }}>
      <div className={styles.quadrateState} style={{ backgroundColor:  row?.color ? row?.color : "#4F5660" }}></div> </div>{row.title} </div></td>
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
          setInfoBill(response.payload.doc);
        }
      };
      fn();
    }
  }, [docsId, dispatch, id]);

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

        // Si el elemento activo es un título (type: "title")
        if (activeItem.type === "title") {
          // Buscar todos los assets que tienen fatherTitleId igual al id del título
          const assetsWithFatherTitleId = infoBill.localAssets.filter(
            (item) => item.fatherTitleId === activeItem.id
          );
          
          if (assetsWithFatherTitleId.length > 0) {
            // Encontrar la nueva posición del título en el array reordenado
            const newTitleIndex = reordered.findIndex((item) => item.id === activeItem.id);
            
            // Remover los assets que tenían fatherTitleId del array reordenado
            reordered = reordered.filter((item) => item.fatherTitleId !== activeItem.id);
            
            // Insertar los assets después del título en su nueva posición
            reordered.splice(newTitleIndex + 1, 0, ...assetsWithFatherTitleId);
          }
        }
        // Si el elemento activo tiene fatherTitleId (es un asset)
        else if (activeItem.fatherTitleId) {
          const newActiveIndex = reordered.findIndex((item) => item.id === activeItem.id);
          
          // Verificar el elemento anterior (index - 1)
          const previousItem = reordered[newActiveIndex - 1];
          
          if (previousItem && previousItem.type === "title") {
            // Si el elemento anterior es un título, mantener el fatherTitleId
            reordered[newActiveIndex] = {
              ...reordered[newActiveIndex],
              fatherTitleId: previousItem.id
            };
          } else {
            // Si el elemento anterior no es un título, remover fatherTitleId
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
  });


  const [location, setLocation] = useState(user?.id + "/");
  const [pdfUrl, setPdfUrl] = useState(null);

  const [selectedPdf, setSelectedPdf] = useState(null);

  const handleCreateBill = () => { };
  const handleDelete = () => { };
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
          corporativeLogos: [...(prev.corporativeLogos || []), {logo: imageUrl, id: uuidv4()}],
        }
        : {
          signatureImages: [...(prev.signatureImages || []), {logo: imageUrl, id: uuidv4(), name: name}],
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
  const saveDocument = async (type) => {

    if (isGlobalTables) {
      createData(tableId, headers, infoBill, 'docs');

      handleCloseAnimation()
    } else {

      if (!infoBill.documentTitle) {
        setShowCorporativeModal(true);
        setCorporativeTitle(t("nameAndFileIsRequired"));
        setCorporativeMessage(t("nameFileRequiredCreateTransaction"));
        return;
      }

      setIsLoading(true);

      try {


        const fn = async () => {
          let filteredTable
          const res = await dispatch(getTables())
          let tables = res?.payload?.tables

          let oldestContactTable = null;

          if (tables.length === 0) {
            await dispatch(createTable({ headers: headerTable, name: "", type: "docs" }));
            const res = await dispatch(getTables())
            tables = res?.payload?.tables
          }

          for (let table of tables) {
            if (table.type === "docs") {
              if (
                !oldestContactTable ||
                new Date(table.createdAt) < new Date(oldestContactTable.createdAt)
              ) {
                oldestContactTable = table;
                filteredTable = table;
              }
            }
          }



          if (!filteredTable) {
            await dispatch(createTable({ headers: headerTable, name: "", type: "docs" }));
            const res = await dispatch(getTables())
            tables = res?.payload?.tables

            for (let table of tables) {
              if (table.type === "docs") {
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
            createTableData({ tableId: filteredTable._id, headers: filteredTable.headers, data: infoBill, type: 'docs' })
          ); await dispatch(refreshTableInfo({ tableId: filteredTable._id }))

          await dispatch(getTableDataFiltered({
            tableId: filteredTable._id,
          }));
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

  const handleBtnsActions = (type) => { };


  useEffect(() => {
    setInfoBill((prev) => ({
      ...prev,
      selectedtags: selectedTags,
      tags: tags,
    }));
  }, [selectedTags, tags]);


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
          getUserFiles({ userId: user.id, token: parsedUser.accessToken })
        ).unwrap();
      } else {
        console.error("No se pudo subir el archivo. No se actualizarán los archivos del usuario.");
      }
    }
  };

  const handleContactPopupClick = (asset) => {
    // setInfoBill((prev) => ({
    //   ...prev,
    //   localAssets: prev.localAssets.map((item) =>
    //     item.id === contact.id ? { ...item, contact: contact } : item
    //   ),
    // }));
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
      localAssets: [{ id: uuidv4(),type: "asset", asset: "load" }, ...(prev.localAssets || [])],
    }));
  };

  const handleAddTitle = () => {
    setInfoBill((prev) => ({
      ...prev,
      localAssets: [{ title: "sectionTitle", description: "billingDetails", id: uuidv4(), type: "title" }, ...(prev.localAssets || [])],
    }));
  };

  const handleOpenAsset = (asset) => {
    navigate(`/admin/assets/${asset.id}`)
    dispatch(setFatherNewAsset("docs"));
    dispatch(setIdFatherNewAsset({id:infoBill._id, tableId:infoBill.tableId}));
  }

  useEffect(() => {
    if (!infoBill?.localAssets || infoBill.localAssets.length === 0) return;
    
    // Sumar todos los totales de los assets
    const allImport = infoBill.localAssets.reduce((acc, item) => {
      const total = Number(item?.total) || 0;
      return acc + total;
    }, 0);
    
    // Sumar todos los impuestos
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
      totalBaseImport: allImport,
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
    const allSubtotal = (infoBill?.totalBaseImport + (infoBill?.totalBaseImport * infoBill?.equivalenceSurcharge / 100 || 0) 
      - (infoBill?.totalBaseImport * infoBill?.retention / 100 || 0) 
      - (infoBill?.totalExpensesCovered || 0)).toFixed(2) || 0
    setInfoBill((prev) => ({
      ...prev,
      subtotal: Number(allSubtotal),
    }));
  }, [infoBill?.totalBaseImport, infoBill?.equivalenceSurcharge, infoBill?.retention, infoBill?.totalExpensesCovered]);

  useEffect(() => {
    const amountAlreadyPaid = (infoBill?.totalBaseImport * infoBill?.retention / 100 || 0) + (infoBill?.totalExpensesCovered || 0)
    setInfoBill((prev) => ({
      ...prev,
      amountAlreadyPaid: Number(amountAlreadyPaid),
    }));
  }, [infoBill?.subtotal, infoBill?.discountGlobal, infoBill?.amountAlreadyPaid]);

  useEffect(() => {
    if (!infoBill?.language) {
      setInfoBill((prev) => ({
        ...prev,
        language:countryOptions[0]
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

  // useEffect(() => {
  //   if (infoBill?.clientSelected?.infoBill.length > 0) {
  //     setCurrentClientInfoBill(infoBill.clientSelected.infoBill.find((item) => item.default));
  //   }

  // }, [infoBill?.clientSelected]);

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
      const newDocumentTypeArray = documentTypeOptions.map((item, i) => i === index ? {...item, title: value} : item)
      setInfoBill((prev) => ({
        ...prev,
        documentTypeArray: newDocumentTypeArray,
      }));
    } else {
    setInfoBill((prev) => ({
      ...prev,
        documentTypeArray: prev.documentTypeArray.map((item, i) => i === index ? {...item, title: value} : item),
      }));
    }
  }

  const handleEditCutomDropdownOptionState = (value, index) => {
    if (infoBill?.stateArray?.length === 0 || !infoBill?.stateArray) {
      const newStateArray = stateOptions.map((item, i) => i === index ? {...item, title: value} : item)
      setInfoBill((prev) => ({
        ...prev,
        stateArray: newStateArray,
      }));
    } else {
    setInfoBill((prev) => ({
      ...prev,
        stateArray: prev.stateArray.map((item, i) => i === index ? {...item, title: value} : item),
      }));
    }
  }

  useEffect(() => {
    console.log('infoBill', infoBill);
  }, [infoBill]);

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
    setInfoBill((prev) => ({
      ...prev,
      historyStateArray: [...(prev.historyStateArray || []), {...selectedOptionState, createdAt: new Date().toISOString()}],
      state: selectedOptionState,
    }));
  }, [selectedOptionState]);

  useEffect(() => {
    console.log('infoBill', infoBill);
  }, [infoBill]);

  return (
    <div style={customStyleOverlay}>
      <div
        className={typeContainer !== "popup" && styles.bg}
        onClick={() => { if (typeContainer !== "popup") { handleCloseAnimation() } }}
      ></div>
      <div className={`${typeContainer !== "popup" && styles.newContactContainer} ${isClosing ? styles.closing : ''}`} style={customStyleNewContactContainer}>
        <ModalTemplate
          actionSave={handleCreateBill}
          onClick={() => { handleCloseAnimation() }}
          typeTextHeader={t("new")}
          text={t("bill")}
          isAnimating={isAnimating}
          className={`${styles.newContactContainer} `}
          newContact={true}
          selectedContact={contact}
          reverseMobile={true}
          handleDelete={handleDelete}
          setShowNewBill={setShowNewBill}
          bill={true}
          saveDocument={saveDocument}
          saveDraft={saveDraft}
          type={typeContainer}
          father={"transaction"}
          customStyleModalTemplateHeader={customStyleModalTemplateHeader}
          customStyleContentContainer={customStyleContentContainer}
          customStyleButtonContainer={customStyleButtonContainer}
          customStyleButtonHeader={customStyleButtonHeader}
          customStyleModalTemplate={customStyleModalTemplate}
          setSeeBill={setSeeBill}
          docId={fatherDoc ? fatherDoc?._id : stateDoc?._id}
          tableId={tableId}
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
                setParameters={setStateDoc}
                parameters={stateDoc.parameters}
                newContact={true}
                handleDelete={handleDelete}
                text={t("bill")}
                setInfoBill={setInfoBill}
                infoBill={infoBill}
                addAssetsLine={addAssetsLine}
                setShowNewBill={setShowNewBill}
                setShowDiscountModalNavigation={setShowDiscountModalNavigation}
                setShowTaxModalNavigation={setShowTaxModalNavigation}
                docsId={docsId}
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
              />
            </div>
            <div className={styles.containerNewContactForm} style={customStyleColumnRightContactInfo}>
              <form
                className={styles.newContactForm}
                id="scrollContainer"
              >
                <div className={styles.sectionContact}>
                  <h5 id="identification">{t("identification")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.documentTitle}>
                      <div className={styles.documentTitleIcon}>
                        <DocumentBlackIcon />
                      </div>
                      <EditableInput
                        nameInput={"documentTitle"}
                        placeholderInput={infoBill?.documentTitle || t("documentTitle")}
                        isEditing={inputsEditing.documentTitle}
                        value={infoBill?.documentTitle}
                        canEdit={canCreateTables}
                        onChange={(e) => {
                          setInfoBill({
                            ...infoBill,
                            documentTitle: e.target.value,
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
                    <div className={styles.rowContainer}>
                      <div className={styles.type}>
                        <p>{t("documentType")}</p>
                        <div className={styles.dropdownContainer}>
                          <CustomDropdown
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
                            customStylesOptions={{backgroundColor: "white"}}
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
                          readOnly={true}
                          customInputValueDefaultStyle={{ color: "#1E0045", fontWeight: "600" }}
                          value={infoBill?.location?.replace(user.id, "/" + t('accountName'))}
                          textButton={
                            true === "dont show" ? "" : t("selectUbication")
                          }
                          placeholder={"/" + t('accountName')}
                          icon={<SearchSVG />}
                          action={() => setShowLocationModal(true)}
                          graySelectLocationBtn={true}

                        />
                 
                      </div>

                      <div className={styles.stateContainer}>
                        <p>{t("state")}</p>
                        <CustomDropdown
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
                        />
                      </div>
                    </div>

                    <div className={styles.rowContainer}>
                      <div className={styles.stateContainer}>
                        <p>{t("issueDate2")}</p>
                        <CalendarContextProvider>
                        <InputCalendar
                          handleDateTask={handleEmissionDate}
                          customCalendarPopup={{right: "auto"}}
                          fromKanban={true}
                          taskDate={infoBill?.issueDate}
                          father={"EmissionDateNewBill"}
                          customInput={{ color: "#6e6e80", fontWeight: "550", background: "#f4f4f4", fontSize: "13px" }}
                          customInputWrapper={{ background: "#f4f4f4" }}
                        />S
                      </CalendarContextProvider>
                        {/* <CustomDropdown
                          height="32px"
                          options={["25 Dec 2025", "25 Dec 2025", "25 Dec 2025"]}
                          placeholder={'today'}
                          setSelectedOption={setSelectedOptionState}
                          selectedOption={selectedOptionState}
                          father={"dateNewBill"}
                          customSelectedOption={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                          generalStyleFilterSort={{ borderRadius: "8px", maxWidth: "90%" }}
                          arrowColorCustom={"#757575"}
                        /> */}
                      </div>
                      <div className={styles.stateContainer}>
                        <p>{t("expirationDate2")}</p>
                        <CalendarContextProvider>
                        <InputCalendar
                          handleDateTask={handleExpirationDate}
                          customCalendarPopup={{right: "auto"}}
                          fromKanban={true}
                          taskDate={infoBill?.expirationDate}
                          father={"ExpirationDateNewBill"}
                          customInput={{ color: "#6e6e80", fontWeight: "550", background: "#f4f4f4", fontSize: "13px" }}
                          customInputWrapper={{ background: "#f4f4f4" }}
                        />
                      </CalendarContextProvider>
                      </div>
                      <div className={styles.stateContainer}>
                        <EditableInput
                          label={t("purchaseOrder")}
                          purchaseOrder={true}
                          nameInput={"invoiceNumber"}
                          placeholderInput={
                            infoBill?.invoiceNumber || t("optional")
                          }
                          isEditing={inputsEditing.invoiceNumber}
                          value={infoBill?.invoiceNumber}
                          onChange={(e) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              invoiceNumber: e.target.value,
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


                    <div className={styles.rowContainer}>
                      <div className={styles.logoSelectorContainer}>
                        <LogoSelector
                          text={t("logo")}
                          flexBetWeen={true}
                          logos={infoBill?.corporativeLogos}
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
                          text={t("signature")}
                          flexBetWeen={true}
                          logos={infoBill?.signatureImages}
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
                        <QRCodeGenerator littleSize={true} url={`https://facturagpt.com${currentLocation?.pathname}`} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.sectionContact}>
                  <h5 id="client">{t("client")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.ClientRow1}>
                      <p>{t("client")}</p>
                      <div className={styles.ClientRow1Buttons}>
                        <Button action={() => setClientShow("search")} type="white" headerStyle={{ fontSize: "14px" }}> <Lupa /> {t("search")}</Button>
                        <Button action={() => setClientShow("text")} type="white" headerStyle={{ fontSize: "14px" }}> <Pencil /> {t("text")}</Button>
                      </div>
                    </div>
                    {clientShow === "search" && (
                      <>
                    <div className={styles.ClientRow2}>
                      <SearchIconWithIcon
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
    father={"clientNewBill"}
    setNewContact={setShowNewContact}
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
 {infoBill?.contacts?.length > 0 && infoBill?.contacts?.map((contact) => {
  const currentClientInfoBill = contact?.infoBill?.find((item) => item.default);
  return (
                      <div className={styles.clientContent}>
                      <div className={styles.clientContentleftSide}> 
                        <img src={contact?.image || emptyImage} alt="contact" />
                        <div className={styles.contactInfo}>
                          <p>{contact?.name || t('name')}</p>
                          <div className={styles.contactInfoDetails}>
                          <span>{contact?.companyEmail  || t("email")}{", "}</span>
                          <span>{currentClientInfoBill?.address || t("address")}{", "}</span>
                          <span>{currentClientInfoBill?.zipCode || t("zipCodeOrPostCode")}{", "}</span>
                          <span>{currentClientInfoBill?.country || t("countryOfResidence")}</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.clientContentrightSide}> 
                          <ButtonCircle onClick={() => handleDeleteClient(contact._id)} />
                      {/* <DeleteButton action={() => handleDeleteClient()} /> */}
                      </div>
                      </div>
                    )})}
                    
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
                        options={countryOptions}
                        selectedOption={infoBill?.language === t("España") ?
                         `${t("default")} (${countryOptions[0]})`    : infoBill?.language ? infoBill?.language : `${t("default")} (${countryOptions[0]})`}
                        height="31px"
                        setSelectedOption={(selected) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            language: selected,
                          }));
                        }}
                        placeholder={t("defaultLanguage")}
                        customdropdownContainerStyles={{ maxWidth: "200px" }}
                        generalStyleFilterSort={{
                          maxWidth: "200px",minWidth: "50px",width: "fit-content",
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
                          maxWidth: "300px", width: "fit-content",minWidth: "50px",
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

                <div className={styles.invoicesLinesContainer}>
                  <div className={styles.invoicesLinesHeader}>

                  <h5 id="invoicesLines">{t("invoicesLines")}</h5>
                  <div className={styles.invoicesLinesButtons}>
                  <Button type="white" 
                  headerStyle={{fontSize: "14px", borderRadius: "999px"}} action={() => {
                    handleAddTitle();
                  }}> 
                  <AddBlack /> {t("addSectionTitle2")}</Button>
                  <Button action={() => {
                    handleAddAsset();
                  }} type="white" headerStyle={{fontSize: "14px", borderRadius: "999px"}}> <AddBlack /> {t("addAssetsLine")}</Button>
                  </div>

                  </div>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.invoiceRow1}>
                      <div className={styles.invoiceRow1Search}>
                        <SearchIconWithIcon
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
                    </div>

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
                  key={item.id}
                  parameter={item}
                  index={index}
                  setInputsEditing ={setInputsEditing}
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
              
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
        
                </div>

                <div className={styles.sectionContact}>
                  <h5 id="detailsFinancial">{t("detailsFinancial")}</h5>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.detailsFinancialContainer}>
                    <div className={styles.detailsContainer}>
                      <div className={styles.textAndImport}>
                      <p>{t("taxBase")}</p>
                      <p>{t(infoBill?.totalBaseImport || "0,00 €")}</p>
                      </div>
                      <div className={styles.textAndImport}>
                      <p>{t("tax")}</p>
                      <p>{t((infoBill?.totalTaxes || 0)?.toFixed(2) || "0,00 €")}</p>
                      </div>
                      <div className={styles.textAndImport}>
                      <p>{t("equivalenceSurcharge")} (0%)</p>
                        <p>{t((infoBill?.totalBaseImport * infoBill?.equivalenceSurcharge / 100 || 0)?.toFixed(2) || "0,00 ")} €</p>
                        </div>
                      <div className={styles.textAndImport}>
                      <p>{t("retention")} (0%)</p>
                      <p>- {t((infoBill?.totalBaseImport * infoBill?.retention / 100 || 0)?.toFixed(2) || "0,00 ")} €</p>
                      </div>
                      <div className={styles.textAndImport}>
                      <p>{t("expensesCovered")}</p>
                      <p>-{t((infoBill?.totalExpensesCovered || 0)?.toFixed(2) || "0,00 €")}</p>
                      </div>
                      <div className={styles.textAndImportBlack}>
                      <p>{t("subtotal")}</p>
                      <p>{t((infoBill?.subtotal || 0)?.toFixed(2) || "0,00")} €</p>
                      </div>
                      <div className={styles.textAndImport}>
                      <p>{t("discount")}</p>
                      <p> - { t(infoBill?.totalBaseImport * infoBill?.discountGlobal / 100 || "0,00 ")} €</p>
                      </div>
                      <div className={styles.textAndImport}>
                      <p>{t("amountAlreadyPaid")}</p>
                      <p> - {t((infoBill?.amountAlreadyPaid || 0)?.toFixed(2) || "0,00 €")}</p>
                      </div>
                      <div className={styles.totalToPay}>
                      <p>{t("totalToPay")}</p>
                      <p>{t((infoBill?.subtotal - (infoBill?.totalBaseImport * infoBill?.discountGlobal / 100 || 0) )?.toFixed(2) || "0,00")} €</p>
                      </div>
                      </div>
                  <div className={styles.checkboxTextContainer}>
                  <div className={styles.textAndInputContainer}>
                  <p>{t("incomeType")}</p>

                  <CustomDropdown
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
                        customStylesOptions={{background: "white", height: "230px",
                          overflowY: "scroll", scrollbarWidth: "none", // Firefox
                          msOverflowStyle: "none", // IE and Edge
                          WebkitScrollbar: "none" // Chrome, Safari, Opera}}
                        }}
                        generalStyleFilterSort={{
                          width: "auto",
                          color: "#757575",
                        }}
                        textStyles={{
                          color: "#757575",
                          fontSize: "14px",
                          userSelect: "none",
                        }}
                        arrowColorCustom={"#757575"}
                      />
                     
                  </div>
                  <div className={styles.textAndInputContainer}>
                    <div className={styles.checkBoxAndText}>
                      <input type="checkbox" checked={infoBill?.discountGlobalChecked}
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
                      nameInput={"percentage"}
                      placeholderInput={t(infoBill.discountGlobal)  || t("percentage")}
                      isEditing={inputsEditing.discountGlobal}
                      value={t(infoBill.discountGlobal)}
                      showEditButton={true}
                      customInput={{fontSize:"14px", color:"#71717a"}}
                      customSpan={{fontSize:"14px", color:"#222222"}}
                      customLabelEditableInput={{gap:"0"}}
                      placeholderColor="#71717a"
                      onChange={(e) => {
                        setInfoBill({
                          ...infoBill,
                          discountGlobal: e.target.value,
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          discountGlobal:!prev.discountGlobal,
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
                      <input type="checkbox" checked={infoBill?.equivalenceSurchargeChecked}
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
                      nameInput={"percentage"}
                      placeholderInput={t(infoBill.equivalenceSurcharge)  || t("percentage")}
                      isEditing={inputsEditing.equivalenceSurcharge}
                      value={t(infoBill.equivalenceSurcharge)}
                      showEditButton={true}
                      customInput={{fontSize:"14px", color:"#71717a"}}
                      customSpan={{fontSize:"14px", color:"#222222"}}
                      customLabelEditableInput={{gap:"0"}}
                      placeholderColor="#71717a"
                      onChange={(e) => {
                        setInfoBill({
                          ...infoBill,
                          equivalenceSurcharge: e.target.value,
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          equivalenceSurcharge:!prev.equivalenceSurcharge,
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
                      <input type="checkbox" checked={infoBill?.retentionChecked}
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
                      nameInput={"percentage"}
                      placeholderInput={t(infoBill.retention)  || t("percentage")}
                      isEditing={inputsEditing.retention}
                      value={t(infoBill.retention)}
                      showEditButton={true}
                      customInput={{fontSize:"14px", color:"#71717a"}}
                      customSpan={{fontSize:"14px", color:"#222222"}}
                      customLabelEditableInput={{gap:"0"}}
                      placeholderColor="#71717a"
                      onChange={(e) => {
                        setInfoBill({
                          ...infoBill,
                          retention: e.target.value,
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          retention:!prev.retention,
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
                      <input type="checkbox" checked={infoBill?.expensesCoveredChecked}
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
                      { infoBill?.expensesCovered?.length > 0 && infoBill?.expensesCovered?.map((expense, index) => (
                    <div className={styles.inputAndText}>
                      <div className={styles.inputContainer}>
                  <EditableInput
                      nameInput={"currency"}
                      doubleInput={true}
                      placeholderInput={t(expense.expensesCovered)  || t("expensesCovered")}
                      placeholderInput2={t(expense.import)  || t("import")}
                      spanInput2={t("0,00")}
                      isEditing={inputsEditing[expense.id]}
                      value={t(expense.expensesCovered)}
                      value2={t(expense.import)}
                      showEditButton={true}
                      customInput={{fontSize:"14px", color:"#71717a"}}
                      customSpan={{fontSize:"14px", color:"#222222"}}
                      customInputTextareaContainer={{width: "100%"}}
                      customSpan2={{fontSize:"14px", color:"#222222", display: "flex", alignItems: "center", justifyContent: "end"}}
                      customLabelEditableInput={{gap:"0"}}
                      placeholderColor="#71717a"
                      onChange={(e) => {
                        setInfoBill({
                          ...infoBill,
                          expensesCovered: infoBill.expensesCovered.map((item) =>
                            item.id === expense.id ? { ...item, expensesCovered: e.target.value } : item
                          ),
                        });
                      }}
                      onChange2={(e) => {
                        setInfoBill({
                          ...infoBill,
                          expensesCovered: infoBill.expensesCovered.map((item) =>
                            item.id === expense.id ? { ...item, import: e.target.value } : item
                          ),
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          [expense.id]:!prev[expense.id],
                        }))
                      }
                      newFormat={true}
                    ></EditableInput>
                    </div>
                    <div className={styles.deleteButtonContainer}>
                    <DeleteButton
                      customStyleAssetLine={{padding:"2px", backgroundColor:"#C5221F"}}
                      action={() => {
                        setInfoBill((prev) => ({
                          ...prev,
                          expensesCovered: prev.expensesCovered.filter((_, i) => i !== index),
                        }));
                      }}
                    />
                    </div>
                    </div>
                     ))}
                    <Button headerStyle={{ borderRadius: "100%", backgroundColor: "#343330",
                     color: "white", padding: "2px",
                      width: "20px", height: "20px", fontSize: "20px"}} 
                      action={() => setInfoBill((prev)   => ({
                        ...prev, expensesCovered: [...(prev.expensesCovered || []), { expensesCovered: "", import: "" , id: Date.now()}],
                      }))}>
                      +
                    </Button>
                    </div>
                  )}

                  </div>
                  <div className={styles.textAndInputContainer}>
                    <div className={styles.checkBoxAndText}>
                      <input type="checkbox" checked={infoBill?.amountAlreadyPaidChecked}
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
                    <div className={styles.amountAlreadyPaidContainer}>
                      <span >- {t((infoBill?.amountAlreadyPaid || 0)?.toFixed(2) || "0,00")}</span>
                      <span >€</span>
                    </div>
                  )}

                  </div>
                  </div>
                    </div>
                  </div>
                </div>

              

                {/* <div className={styles.sectionContact}>
                  <div className={styles.sectionHeader}>
                    <div className={styles.sectionheaderLeft}>
                      <h3 id="invoiceFooter">{t("invoiceFooter")}</h3>{" "}
                      <span>{t("conditionsPayMethod")} </span>{" "}
                      <Pencil
                        onClick={() => setEditingPayMethod((prev) => !prev)}
                      />
                    </div>

                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={infoBill?.conditionsChecked}
                        onChange={(e) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            conditionsChecked: e.target.checked,
                          }));
                        }}
                      />
                      <span
                        className={`${styles.slider} ${styles.bgBlack}`}
                      ></span>
                    </label>
                  </div>
                  {infoBill?.conditionsChecked && (
                    <div className={styles.infoLabelIdentification}>
                      <textarea
                        disabled={!editingPaymethod}
                        placeholder={t("paymentDueWithin15Days")}
                        value={infoBill?.conditionsPaymethod}
                        onChange={(e) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            conditionsPaymethod: e.target.value,
                          }));
                        }}
                      ></textarea>
                    </div>
                  )}
                </div> */}

                {/* <div className={styles.sectionContact}>
                  <h3 id="advanceOptions">{t("advanceOptions")}</h3>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.checkboxTextContainer}>
                      <input
                        type="checkbox"
                        checked={infoBill?.equivalenceSurcharge}
                        onChange={(e) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            equivalenceSurcharge: e.target.checked,
                          }));
                        }}
                      />
                      <span className={styles.infoSpan}>
                        {t("equivalenceSurcharge")}
                      </span>
                    </div>

                    <div className={styles.checkboxTextContainer}>
                      <input
                        type="checkbox"
                        checked={infoBill?.amountAlreadyPaid}
                        onChange={(e) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            amountAlreadyPaid: e.target.checked,
                          }));
                        }}
                      />
                      <span className={styles.infoSpan}>
                        {t("amountAlreadyPaid")}
                      </span>

                      {infoBill?.amountAlreadyPaid && (
                        <input
                          type="text"
                          onChange={(e) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              amountAlreadyPaidQuantity: e.target.value,
                            }));
                          }}
                          className={styles.inputTextCheckbox}
                          placeholder="0.0 €"
                        />
                      )}
                    </div>

                    <div className={` ${styles.expensesContainer}`}>
                      <div className={styles.checkboxTextContainer}>
                        <input
                          type="checkbox"
                          checked={infoBill?.addOutPocketExpensesEnabled}
                          onChange={(e) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              addOutPocketExpensesEnabled: e.target.checked,
                              addOutPocketExpenses: e.target.checked
                                ? prev.addOutPocketExpenses
                                : [],
                            }));
                          }}
                        />
                        <span className={styles.infoSpan}>
                          {t("addOutPocketExpenses")}
                        </span>
                      </div>

                      {infoBill?.addOutPocketExpensesEnabled &&
                        infoBill?.addOutPocketExpenses?.map(
                          (expense, index) => (
                            <div key={index} className={styles.expenseItem}>
                              <input
                                type="text"
                                placeholder={t("pocketExpenses")}
                                value={expense.title}
                                onChange={(e) => {
                                  const updatedExpenses = [
                                    ...infoBill?.addOutPocketExpenses,
                                  ];
                                  updatedExpenses[index].title = e.target.value;
                                  setInfoBill((prev) => ({
                                    ...prev,
                                    addOutPocketExpenses: updatedExpenses,
                                  }));
                                }}
                              />
                              <input
                                type="number"
                                placeholder={'0,0 €'}
                                value={expense.quantity}
                                className={styles.expenseQuantity}
                                onChange={(e) => {
                                  const updatedExpenses = [
                                    ...infoBill?.addOutPocketExpenses,
                                  ];
                                  updatedExpenses[index].quantity =
                                    e.target.value;
                                  setInfoBill((prev) => ({
                                    ...prev,
                                    addOutPocketExpenses: updatedExpenses,
                                  }));
                                }}
                              />
                              <DeleteButton
                                type="black"
                                action={() => {
                                  const updatedExpenses =
                                    infoBill?.addOutPocketExpenses.filter(
                                      (_, i) => i !== index
                                    );
                                  setInfoBill((prev) => ({
                                    ...prev,
                                    addOutPocketExpenses: updatedExpenses,
                                  }));
                                }}
                                colorIcon={'white'}
                                CustonIcon={CloseXIcon}
                                customIconStyles={{
                                  padding: "5px",
                                  cursor: "pointer",
                                }}
                              />
                            </div>
                          )
                        )}

                      {infoBill?.addOutPocketExpensesEnabled && (
                        <Button
                          type="white"
                          headerStyle={{
                            width: "fit-content",
                            borderRadius: "999px",
                          }}
                          action={() => {
                            setInfoBill((prev) => ({
                              ...prev,
                              addOutPocketExpenses: [
                                ...(prev.addOutPocketExpenses || []),
                                { title: "", quantity: "" },
                              ],
                            }));
                          }}
                        >
                          {t("addOutPocketExpenses")}
                        </Button>
                      )}
                    </div>

                    <div className={styles.checkboxTextContainer}>
                      <input
                        type="checkbox"
                        checked={infoBill?.includePersonalIncomeTax}
                        onChange={(e) => {
                          setInfoBill((prev) => ({
                            ...prev,
                            includePersonalIncomeTax: e.target.checked,
                          }));
                        }}
                      />
                      <span className={styles.infoSpan}>
                        {t("includePersonalIncomeTax")}
                      </span>

                      {infoBill?.includePersonalIncomeTax && (
                        <input
                          type="text"
                          onChange={(e) => {
                            setInfoBill((prev) => ({
                              ...prev,
                              includePersonalIncomeTaxQuantity: e.target.value,
                            }));
                          }}
                          className={styles.inputTextCheckbox}
                          placeholder="0.0 €"
                        />
                      )}
                    </div>
                  </div>
                </div> */}

                <div className={styles.sectionContact}>
                  <div className={styles.payMethodsheader} style={customStyleColumnDirection}>
                    <h5 id="paymentMethods">{t("conditionsPaymethod")}</h5>
                  </div>
                  <div className={styles.infoLabelIdentification}>
                    <div className={styles.conditionsPaymethodContent}>
                    <textarea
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
                      threshold={768}
                      smallContent={<AddBlack />}
                      largeContent={<><AddBlack />{t("addPayMethod")}</>}
                      buttonProps={{ type: "white", action: (e) => addPayMethod(e), headerStyle: { borderRadius: "999px" } }}
                    />
                    {/* <Button type="green" >{t("save")}</Button> */}
                    </div>
                  {infoBill?.paymethod?.length > 0 && (
                      <div>
                        <div className={styles.payMethodInfoBill}>
                          <div className={styles.detailsBill}>
                            <div className={`${styles.optionsDetailsBill} ${styles.buttonSpecialPosition}`} >
                              <Button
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
                                    />
                                  )}
                                  <div className={styles.info}>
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
                                    </p>
                                    <div
                                      onClick={() => {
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
                                      }}
                                      className={styles.editPencilContainer}
                                    >
                                      <Pencil />
                                    </div>
                                    <DeleteButton action={() => {
                                      const updatedPayMethods = [
                                        ...infoBill.paymethod,
                                      ];
                                      updatedPayMethods.splice(index, 1);
                                      setInfoBill((prev) => ({
                                        ...prev, paymethod: updatedPayMethods,
                                      }));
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

                {/* <div className={styles.sectionContact}>
                  <div className={styles.conceptHeader}>
                    <h3 id="concepts">{t("concepts")}</h3>

                    <div className={styles.btnsConcept}>
                      <Button
                        type="white"
                        headerStyle={{ borderRadius: "999px" }}
                        action={() => {
                          setInfoBill((prev) => ({
                            ...prev,
                            titles: [...(prev.titles || []), { name: "" }],
                          }));
                        }}
                      >
                        <AddBlack />     {t("addTitle")}
                      </Button>

                      <Button
                        type="white"
                        headerStyle={{ borderRadius: "999px" }}
                        action={addAssetsLine}
                      >
                        <AddBlack />   {t("addAssetLine")}
                      </Button>
                    </div>
                  </div>
                  <div className={styles.conceptContent}>
                    <SearchIconWithIcon
                      ref={searchInputRefTitle}
                      searchTerm={searchTermTitle}
                      setSearchTerm={setSearchTermTitle}
                      classNameIconRight={styles.searchContainerL}
                      onClickIconRight={() => setIsFilterOpen(true)}
                      placeholder={t("searchAutomations")}
                      stylesComponent={{ padding: "0" }}
                    >
                      <>
                        <div
                          style={{ marginLeft: "5px" }}
                          className={styles.searchIconsWrappers}
                        >
                          k
                        </div>
                      </>
                    </SearchIconWithIcon>
                    {infoBill?.titles?.filter((title) =>
                      title.name
                        ?.toLowerCase()
                        .includes(searchTermTitle.toLowerCase())
                    )?.length > 0 && (
                        <div className={styles.infoLabelIdentification}>
                          {infoBill?.titles
                            ?.filter((title) =>
                              title.name
                                ?.toLowerCase()
                                .includes(searchTermTitle.toLowerCase())
                            )
                            .map((title, index) => {
                              const isEditable = editableIndexes.includes(index);

                              return (
                                <div
                                  key={index}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                  }}
                                >
                                  <input
                                    type="text"
                                    value={title.name}
                                    disabled={disabledTitles[index]}
                                    onChange={(e) => {
                                      const newTitles = [...infoBill.titles];
                                      newTitles[index].name = e.target.value;
                                      setInfoBill((prev) => ({
                                        ...prev,
                                        titles: newTitles,
                                      }));
                                    }}
                                    placeholder={t("sectionTitle")}
                                    className={styles.inputTitle}
                                  />

                                  <Pencil
                                    onClick={() => toggleTitleEdit(index)}
                                  />
                                  <DeleteButton
                                    onClick={() => deleteTitle(index)}
                                  />
                                </div>
                              );
                            })}
                        </div>
                      )}
                    <SearchIconWithIcon
                      ref={searchInputRefAsset}
                      searchTerm={searchTermAsset}
                      setSearchTerm={setSearchTermAsset}
                      classNameIconRight={styles.searchContainerL}
                      onClickIconRight={() => setIsFilterOpen(true)}
                      placeholder={t("searchAutomations")}
                      stylesComponent={{ padding: "0" }}
                    >
                      <>
                        <div
                          style={{ marginLeft: "5px" }}
                          className={styles.searchIconsWrappers}
                        >
                          k
                        </div>
                      </>
                    </SearchIconWithIcon>
                    {infoBill?.assetLines
                      ?.filter((line) =>
                        line.name
                          ?.toLowerCase()
                          .includes(searchTermAsset.toLowerCase())
                      )?.length > 0 && (
                        <div className={styles.infoLabelIdentification}>
                          {infoBill?.assetLines
                            ?.filter((line) =>
                              line.name
                                ?.toLowerCase()
                                .includes(searchTermAsset.toLowerCase())
                            )
                            .map((line, index) => (
                              <AssetLine
                                key={line.id}
                                article={line}
                                id={line.id}
                                articlesEditing={articlesEditing}
                                editBaseImport={editBaseImport}
                                editQuantity={editQuantity}
                                editTotal={editTotal}
                                toggleArticleEditing={toggleArticleEditing}
                                handleDeleteActivo={handleDeleteActivo}
                                setShowTaxModal={setShowTaxModal}
                                setShowDiscountModal={setShowDiscountModal}
                                handleEditBaseImport={handleEditBaseImport}
                                handleEditQuantity={handleEditQuantity}
                                handleEditTotal={handleEditTotal}
                                handleInputChange={handleInputChange}
                                handleDeleteAsset={handleDeleteAsset}
                                setNewAsset={setNewAsset}
                                taxQuantity={taxQuantity}
                                setEditingTax={setEditingTax}
                                editingTax={editingTax}
                                handleInputChangeDiscount={
                                  handleInputChangeDiscount
                                }
                                discountQuantity={discountQuantity}
                                editingDiscount={editingDiscount}
                                setSelectedAssetLine={setSelectedAssetLine}
                              />
                            ))}
                        </div>
                      )}
                  </div>
                </div> */}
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

        {showCorporativeModal && (
          <CorporativeModalText
            title={corporativeTitle}
            message={corporativeMessage}
            setState={setShowCorporativeModal}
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
              customStyleNewContactContainer={{width:"100vw"}}

            />
          </>
        )}
        {showDiscountModal && (
          <AddDiscount
            setShowDiscountModal={setShowDiscountModal}
            customStyleBg={{top: "-50vh", left: "-50vw"}}
            customAddTaxContainer={{width: "550px"}}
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
                stateOptions={stateOptions}
                setSelectedOptionState={setSelectedOptionState}
                selectedOptionState={selectedOptionState}
                setBeforeApproveDocument={setShowBeforeApproveDocument}
                setApproveDocument={setApproveDocument}
                icons={[]}
                father={'NewBIll'}
                selectedOption={selectedOptionState}
                setSelectedOption={(option) => {
                  setStateStripe(option);
                }}
                selectedColor={selectedColor}
                setSelectedColor={setSelectedColor}
                setIcon={setIcon}
                handleSetDefaultState={handleSetDefaultState}
                handleEditCutomDropdownOptionState={handleEditCutomDropdownOptionState}
                handleAddState={handleAddState}
                handleDeleteState={handleDeleteState}
                stateArrayOptions={infoBill?.stateArray}
                setShowHistoryStatesNewBill={setShowHistoryStatesNewBill}
                state={infoBill?.state}

                // fnUpDateDoc={fnUpDateDoc}
              />
            )}

{showHistoryStatesNewBill && (
              <ModalStatesDoc
                tableHeaders={tableHeaders}
                statesStripe={infoBill?.historyStateArray || []}
                renderRow={renderRow}
                icons={icons}
                setShowStatesStripes={setShowHistoryStatesNewBill}
                optionsName={optionsName}
                father={'NewBIll'}
              />
            )}
        {showTaxModal && (
          <AddTax
            setShowTaxModal={setShowTaxModal}
            customStyleBg={{top: "-50vh", left: "-50vw"}}
            customAddTaxContainer={{width: "550px"}}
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
          />
        )}

      </div>
    </div>
  );
};

export default NewBIll;
