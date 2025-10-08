import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect, useRef } from "react";
import styles from "./ContactAssetNavigation.module.css";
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

import { ReactComponent as GreenMailIcon } from "../../../assets/greenMailIcon.svg";
import { ReactComponent as GreenWebIcon } from "../../../assets/greenWebIcon.svg";
import { ReactComponent as GreenPhoneIcon } from "../../../assets/greenPhoneIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../../assets/greenCopyIcon.svg";
import { ReactComponent as IconDocument } from "../../PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as BillingDetailIcon } from "../../../assets/billingDetailIcon.svg";
import { ReactComponent as IconForSee } from "../../../assets/iconForSee.svg";
import { ReactComponent as CharacterParamIcon } from "../../../assets/CharacterParamIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../assets/LocationParamIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as TextBoxIcon } from "../../../assets/TextBoxIcon.svg";
import { ReactComponent as NumberIcon } from "../../../assets/NumberIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as AmountIcon } from "../../../assets/AmountIcon.svg";
import { ReactComponent as CheckCircleFeatures } from "../../../assets/checkCircleFeatures.svg";
import { ReactComponent as PercentageIcon } from "../../../assets/PercentageIcon.svg";
import { ReactComponent as DateIcon } from "../../../assets/DateIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../assets/DateRangesIcon.svg";
import { ReactComponent as LocationIcon } from "../../../assets/LocationIcon.svg";
import { ReactComponent as FilesMediaIcon } from "../../../assets/FilesMediaIcon.svg";
import { ReactComponent as CategoryIcon } from "../../../assets/CategoryIcon.svg";
import { ReactComponent as TagIcon } from "../../../assets/TagIconNew.svg";
import { ReactComponent as StatusIcon } from "../../../assets/StatusIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../assets/ChecklistIcon.svg";
import { ReactComponent as EmailIcon } from "../../../assets/EmailIconNew.svg";
import { ReactComponent as PhoneIcon } from "../../../assets/phoneIcon.svg";
import { ReactComponent as ContactIcon } from "../../../assets/ContactIcon.svg";
import { ReactComponent as AssetIcon } from "../../../assets/AssetIcon.svg";
import { ReactComponent as UrlIcon } from "../../../assets/UrlIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../assets/ChronometerIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../assets/VoiceRecorderIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../assets/LanguageIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../assets/FormulaIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../assets/AssessmentIcon.svg";
import { ReactComponent as NewTagsIcon } from '../../TablesComponents/TablesContainer/firstPartHeader/assets/headerTableIcon1.svg';
import { ReactComponent as TalkWithIASidebar } from "../../../assets/talkWithIASidebar.svg";
import { ReactComponent as DownloadNewIcon } from "../../../assets/downloadNewIcon.svg";
import { ReactComponent as UploadNewIcon } from "../../../assets/uploadNewIcon.svg";
import { ReactComponent as SendMail } from "../../../assets/sendMail.svg";
import { ReactComponent as NewPrint } from "../../../assets/newPrint.svg";
import { ReactComponent as NewDuplicate } from "../../../assets/newDuplicate.svg";
import { ReactComponent as HashtagIcon } from "../../../assets/hashtag.svg";
import { ReactComponent as ClientIcon } from "../../../assets/client.svg";
import { ReactComponent as LinesIcon } from "../../../assets/linesIcon.svg";
import { ReactComponent as PadlockIcon } from "../../../assets/padlockIcon.svg";
import { ReactComponent as ConditionsAndPaymentMethodsIcon } from "../../../assets/conditionsAndPaymentMethods.svg";
import { ReactComponent as ApproveIcon } from "../../../assets/checkApprove.svg";
import { ReactComponent as SearchVariablesIcon } from "../../../assets/searchVariables.svg";
import { ReactComponent as NewQrIcon } from "../../../assets/newQR.svg";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import ItemNavigation from "../ItemNavigation/ItemNavigation";
import SortableItem from './SortableItem.jsx'
import QRCodeGenerator from "../../QRCodeGenerator/QRCodeGenerator";
import Button from "../../Button/Button";
import ProfileModalTemplate from "../../ProfileModalTemplate/ProfileModalTemplate";
import DeleteButton from "../../DeleteButton/DeleteButton";
import DeleteChatAgents from "../../DeleteChatAgents/DeleteChatAgents";
import LocationTooltip from "../../type/LocationTooltip";
import PhoneTooltip from "../../type/PhoneTooltip";
import WebTooltip from "../../type/WebTooltip";
import EmailTooltip from "../../type/EmailTooltip";

import { createVariable, getVariable, updateVariableTableData, 
  getTableDataFiltered, deleteVariableTableData, createVariableTableData} from "../../../../../actions/user";
import useFocusShortcut from "../../../../../utils/useFocusShortcut";
import { clearDoc } from "@src/slices/docsSlices";
import openGoogleMaps from './openGoogleMaps';
import SendEmailModal from "../../SendEmailModal/SendEmailModal";
import SelectAgentModal from "../../../screens/ChatView/SelectAgentModal/SelectAgentModal";
import {
  getPdfBase64,
  handleFileUpload,
} from "../../../../../utils/pdfUtils";
import SeeBill from '../../Preview/SeeBill/SeeBill'
import { setShowModal } from "../../../../../slices/userSlices.js";
import { generateInvoicePDF } from "../../../../../actions/docs.js";


let documentoPDF;



try {
  documentoPDF = require('../../../assets/pdfs/document.pdf');
} catch (error) {
  console.warn('El archivo document.pdf no existe:', error.message);
  documentoPDF = null;
}

const ContactAssetNavigation = ({
  type,
  setParameters,
  parameters,
  newContact,
  handleDelete,
  text,
  setShowCreateParameter,
  showCreateParameter,
  data,
  setImage,
  handleBtnsActions,
  setShowAddTags,
  showAddTags,
  copyClipboard,
  setTypeLocation,
  setLocationState,
  typeContainer,
  father,
  parametersRef,
  billingRef,
  contactRef,
  assetRef,
  financialRef,
  productsOrServicesRelatedRef,
  documentsAssociatedRef,
  complementaryRef,
  parameterAssetRef,
  contactId,
  setShowCreateParameterFromPopup,
  tableType,
  contactTableId,
  assetTableId,
  saveParameter,
  showPopupNewAsset,
  setShowDeleteTableModalParameterPopup,
  setCurrentParameter,
  reloadVariable,
  setReloadVariable,
  setSelectedTags,
  assetId,
  setCurrentLocalParameter,
  canEdit = true,
  canDelete = false,
  infoBill, 
  docsId,
  fileInputRef,
  setInfoBill,
  setSeeBill,
  seeBill,
  identificationRef,
  clientRef,
  invoicesLinesRef,
  detailsFinancialRef,
  payMethodsRef,
  setShowBeforeApproveDocument,
  setShowAddTagsInTable,
  setSelectedTagsInTable,
  setShowSendEmailModalInTable,
  setShowSelectAgentInTable,
  setTalkToAIAssetInfoInTable,
}) => {
  const [t] = useTranslation("Contacts");
  const [isParametersVisible, setIsParameterVisible] = useState(true);
  const [activeId, setActiveId] = useState(null);
  const [draggingGroupId, setDraggingGroupId] = useState(null);
  const [showSubtitlesOnly, setShowSubtitlesOnly] = useState(false);
  const dragGroupRef = useRef(null);
  const [showSendEmailModal, setShowSendEmailModal] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [showButtonAdd, setShowButtonAdd] = useState(false)
  const { tableView, currentTableNew, user } = useSelector(state => state.user)
  const { tables, tableDataMap } =
    useSelector((state) => state.user);
  const [showEye, setShowEye] = useState(false)
  const [showEyes, setShowEyes] = useState(false)
  const [showDeleteTableModal, setShowDeleteTableModal] = useState(null)
  const [showDeleteParameterModal, setShowDeleteParameterModal] = useState(null)
  const [parameterToDelete, setParameterToDelete] = useState(null)
  const [showVariableTooltip, setShowVariableTooltip] = useState(false)
  const [buttonPositions, setButtonPositions] = useState(null)
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false)
  const [showUrlTooltip, setShowUrlTooltip] = useState(false)
  const [showEmailTooltip, setShowEmailTooltip] = useState(false)
  const [showLocationTooltip, setShowLocationTooltip] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false);
  const variables = useSelector((state) => state.variables.variables);
  const [locationVariables, setLocationVariables] = useState([])
  const [showSelectAgent, setShowSelectAgent] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState(false);
  const [talkToAIAssetInfo, setTalkToAIAssetInfo] = useState("");
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [pendingFile, setPendingFile] = useState(null);
  const [currentId, setCurrentId] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfName, setPdfName] = useState(null);
  const [pdfType, setPdfType] = useState(null);
  const [file, setFile] = useState(null);
  const [mailModal, setMailModal] = useState(false);
  const dispatch = useDispatch()
  const getButtonPositions = () => {
    const container = document.querySelector(`.${styles.btnContactInfoContainer}`);
    if (!container) return null;

    const buttons = container.querySelectorAll('button');
    const positions = [];
    const containerRect = container.getBoundingClientRect();

    


    buttons.forEach((button, index) => {
      const rect = button.getBoundingClientRect();
      
      const relativePosition = {
        index,
        left: rect.left - containerRect.left,
        top: rect.top - containerRect.top,
        right: rect.right - containerRect.left,
        bottom: rect.bottom - containerRect.top,
        width: rect.width,
        height: rect.height,
        centerX: rect.left - containerRect.left + (rect.width / 2),
        centerY: rect.top - containerRect.top + (rect.height / 2)
      };

      positions.push(relativePosition);
    });

    const positionsData = {
      container: {
        width: containerRect.width,
        height: containerRect.height,
        left: containerRect.left,
        top: containerRect.top
      },
      buttons: positions
    };

    setButtonPositions(positionsData);
    return positionsData;
  };

  const logButtonPositions = () => {
    if (buttonPositions) {
    } else {
      getButtonPositions();
    }
  };

  let currentVariables = tableDataMap[assetTableId || contactTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]?.variables
  // if((currentVariables?.length === 0 || !currentVariables) &&  assetTableId || contactTableId){
  //   console.log('entra al if de no hay currentVariables', currentVariables)
  //   const fn = async () => {
  //     const res = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
  //     if(res.payload?.data){
  //       currentVariables = res.payload.data.filter(tab => tab?.hasOwnProperty("main"))[0]?.variables
  //     }
  //   }
  //   fn()
  // }

  useEffect(() => {
    if (!activeId) {
      const timer = setTimeout(() => {
        setDraggingGroupId(null);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [activeId]);

  useEffect(() => {
    if (tableView?.title !== "tableView" || !(tableView?.variables?.length > 0)) {
      dispatch(getVariable({ type: "tableView" }))
    }
  }, [])

  useEffect(() => {
    const updatePositions = () => {
      setTimeout(() => {
        getButtonPositions();
      }, 100);
    };

    updatePositions();

    updatePositions();

    window.addEventListener('resize', updatePositions);
    
    return () => {
      window.removeEventListener('resize', updatePositions);
    };
  }, [data, type, typeContainer]);


  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active.id);


    if (showSubtitlesOnly) {
      const activeObject = parameters.find((p) => p.id === active.id);
      if (activeObject && activeObject.code) {
        console.log('🔄 Iniciando arrastre grupal para:', activeObject.code);
      }
    }
  };


  const handleSubtitleClick = (code) => {
    if (!showSubtitlesOnly) {
      setShowSubtitlesOnly(true);
      setDraggingGroupId(code);


      setTimeout(() => {
        if (dragGroupRef.current) {
          dragGroupRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }
      }, 100);
    }
  };


  const handleCancelSubtitleMode = () => {
    setShowSubtitlesOnly(false);
    setDraggingGroupId(null);
    setActiveId(null);
  };

  const addParameterColumn = async (name, id, type) => {
    await dispatch(updateVariableTableData({
      tableId: assetTableId || contactTableId,
      mainId: tableDataMap[assetTableId || contactTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { addParameter: { name: name, id: id, type: type } }
    }))

    await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))


  }

  const handleEditParameter = async (parameter, parameterName, parameterSubName, tableId) => {
    try {

      const tableData = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
      const tableDataMap = tableData.payload.data

      await dispatch(updateVariableTableData({
        tableId: assetTableId || contactTableId,
        mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
        data: { editParameter: { name: parameterName, id: parameter.id } }
      }))
      await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))

    } catch (error) {
      console.error('Error al editar el parámetro:', error);
    }
  };


  const handleHidden = async (boolean, parameter) => {

  const tableData = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
  const tableDataMap = tableData.payload.data

    await dispatch(updateVariableTableData({
      tableId: assetTableId || contactTableId,
      mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { hidden: boolean, parameter: parameter }
    }))

    await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))


  }


  const handleClick = (id) => {
    setActiveId(id);
  };

  const renderLinks = (items) =>
    items.map(({ id, label }) => (
      <li
        key={id}
        onClick={() => handleClick(id)}
        className={activeId === id ? styles.active : ""}
      >
        <a href={`#${id}`}>{label}</a>
      </li>
    ));



  const contactItems = [
    { id: "contactIdentification", label: t('contactIdentification'), Icon: ContactIdentification, ref: contactRef },
    { id: "billingDetails", label: t('billingDetails'), Icon: BillingDetailIcon, ref: billingRef },
    { id: "documentsAssociated", label: t('documentsAssociated'), Icon: IconDocument, ref: documentsAssociatedRef },
    { id: "talkWithAI", label: t('talkWithAI'), Icon: TalkWithIASidebar },
  ];

  const assetItems = [
    { id: "assetIdentification", label: t('assetIdentification'), Icon: ContactIdentification, ref: assetRef },
    { id: "financialInformation", label: t('financialInformation'), Icon: BillingDetailIcon, ref: financialRef },
    // { id: "inputs", label: t('inputs'), Icon: AddAssetIcon, },
    // { id: "substitutes", label: t('substitutes'), Icon: AddAssetIcon,  },
    // { id: "variants", label: t('variants'), Icon: AddAssetIcon,  },
    { id: "productsOrServicesRelated", label: t('productsOrServicesRelated'), Icon: BillingDetailIcon, ref: productsOrServicesRelatedRef },
    { id: "documentsAssociated", label: t('documentsAssociated'), Icon: IconDocument, ref: documentsAssociatedRef },
    { id: "talkWithAI", label: t('talkWithAI'), Icon: TalkWithIASidebar },
    
  ];

  const docItems = [
    { id: "documentIdentification", label: t('identification'), Icon: HashtagIcon, ref: identificationRef,  },
    { id: "clientInformation", label: t('client'), Icon: ClientIcon, ref: clientRef,customIcon: {fill: "transparent"} },
    { id: "lines", label: t('lines'), Icon: LinesIcon, ref: invoicesLinesRef,customIcon: {fill: "transparent"} },
    { id: "detailsFinancial", label: t('detailsFinancial'), Icon: BillingDetailIcon, ref: detailsFinancialRef },
    { id: "conditionsAndPaymentMethods", label: t('conditionsAndPaymentMethods'), Icon: ConditionsAndPaymentMethodsIcon, ref: payMethodsRef,customIcon: {fill: "transparent"} },
    // { id: "QRCode", label: t('QR'), Icon: NewQrIcon, ref: documentsAssociatedRef },
    // { id: "findVariables", label: t('findVariables'), Icon: SearchVariablesIcon, ref: financialRef },
    { id: "talkWithAI", label: t('talkWithAI'), Icon: TalkWithIASidebar },
    
  ];

  const addParameter = () => {
    if (typeof showCreateParameter !== "undefined") {
      if (typeContainer == "popup") setShowCreateParameterFromPopup(true)
      else setShowCreateParameter(true);
    } else {
      setParameters((prev) => ({
        ...prev,
        parameters: [
          ...prev.parameters,
          { name: "", value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
        ],
      }));
    }
  };


  const parameterInfo = {
    textBox: {
      title: t("textBoxTitle"),
      description: t("textBoxDescription"),
      icon: <TextBoxIcon />,
      type: t("textBoxType"),
    },
    number: {
      title: t("numberTitle"),
      description: t("numberDescription"),
      icon: <NumberIcon />,
      type: t("numberType"),
    },
    unitOfMeasurement: {
      title: t("unitOfMeasurementTitle"),
      description: t("unitOfMeasurementDescription"),
      icon: <UnitOfMeasurementIcon />,
      type: t("unitOfMeasurementType"),
    },
    amount: {
      title: t("amountTitle"),
      description: t("amountDescription"),
      icon: <AmountIcon />,
      type: t("amountType"),
    },

    percentage: {
      title: t("percentageTitle"),
      description: t("percentageDescription"),
      icon: <PercentageIcon />,
      type: t("percentageType"),
    },
    date: {
      title: t("dateTitle"),
      description: t("dateDescription"),
      icon: <DateIcon />,
      type: t("dateType"),
    },
    dateRanges: {
      title: t("dateRangesTitle"),
      description: t("dateRangesDescription"),
      icon: <DateRangesIcon />,
      type: t("dateRangesType"),
    },
    hour: {
      title: t("hourTitle"),
      description: t("hourDescription"),
      icon: <DateIcon />,
      type: t("hourType"),
    },
    dateAndHour: {
      title: t("dateAndHourTitle"),
      description: t("dateAndHourDescription"),
      icon: <DateIcon />,
      type: t("dateAndHourType"),
    },
    richTextEditor: {
      title: t("richTextEditorTitle"),
      description: t("richTextEditorDescription"),
      icon: <DateIcon />,
      type: t("richTextEditorType"),
    },
    html: {
      title: t("htmlTitle"),
      description: t("htmlDescription"),
      icon: <DateIcon />,
      type: t("htmlType"),
    },
    array: {
      title: t("arrayTitle"),
      description: t("arrayDescription"),
      icon: <DateIcon />,
      type: t("arrayType"),
    },
    object: {
      title: t("objectTitle"),
      description: t("objectDescription"),
      icon: <DateIcon />,
      type: t("objectType"),
    },
    location: {
      title: t("locationTitle"),
      description: t("locationDescription"),
      icon: <LocationIcon />,
      type: t("locationType"),
    },
    filesMedia: {
      title: t("filesMediaTitle"),
      description: t("filesMediaDescription"),
      icon: <FilesMediaIcon />,
      type: t("filesMediaType"),
    },
    List: {
      title: t("listTitle"),
      description: t("listDescription"),
      icon: <listIcon />,
      type: t("listType"),
    },
    category: {
      title: t("categoryTitle"),
      description: t("categoryDescription"),
      icon: <CategoryIcon />,
      type: t("categoryType"),
    },
    colorList: {
      title: t("colorListTitle"),
      description: t("colorListDescription"),
      icon: <CharacterParamIcon />,
      type: t("colorListType"),
    },
    tag: {
      title: t("tagTitle"),
      description: t("tagDescription"),
      icon: <TagIcon />,
      type: t("tagType"),
    },
    status: {
      title: t("statusTitle"),
      description: t("statusDescription"),
      icon: <StatusIcon />,
      type: t("statusType"),
    },
    checklist: {
      title: t("checklistTitle"),
      description: t("checklistDescription"),
      icon: <ChecklistIcon />,
      type: t("checklistType"),
    },
    json: {
      title: t("jsonTitle"),
      description: t("jsonDescription"),
      icon: <ChecklistIcon />,
      type: t("jsonType"),
    },
    xml: {
      title: t("xmlTitle"),
      description: t("xmlDescription"),
      icon: <ChecklistIcon />,
      type: t("xmlType"),
    },
    uuid: {
      title: t("uuidTitle"),
      description: t("uuidDescription"),
      icon: <ChecklistIcon />,
      type: t("uuidType"),
    },
    qr: {
      title: t("qrTitle"),
      description: t("qrDescription"),
      icon: <ChecklistIcon />,
      type: t("qrType"),
    },
    barCode: {
      title: t("barCodeTitle"),
      description: t("barCodeDescription"),
      icon: <ChecklistIcon />,
      type: t("barCodeType"),
    },
    digitalSignature: {
      title: t("digitalSignatureTitle"),
      description: t("digitalSignatureDescription"),
      icon: <ChecklistIcon />,
      type: t("digitalSignatureType"),
    },
    coordinates: {
      title: t("coordinatesTitle"),
      description: t("coordinatesDescription"),
      icon: <ChecklistIcon />,
      type: t("coordinatesType"),
    },
    audio: {
      title: t("audioTitle"),
      description: t("audioDescription"),
      icon: <LanguageIcon />,
      type: t("audioType"),
    },
    email: {
      title: t("emailTitle"),
      description: t("emailDescription"),
      icon: <EmailIcon />,
      type: t("emailType"),
    },
    phone: {
      title: t("phoneTitle"),
      description: t("phoneDescription"),
      icon: <PhoneIcon />,
      type: t("phoneType"),
    },
    contact: {
      title: t("contactTitle"),
      description: t("contactDescription"),
      icon: <ContactIcon />,
      type: t("contactType"),
    },
    asset: {
      title: t("assetTitle"),
      description: t("assetDescription"),
      icon: <AssetIcon />,
      type: t("assetType"),
    },
    url: {
      title: t("urlTitle"),
      description: t("urlDescription"),
      icon: <UrlIcon />,
      type: t("urlType"),
    },
    chronometer: {
      title: t("chronometerTitle"),
      description: t("chronometerDescription"),
      icon: <ChronometerIcon />,
      type: t("chronometerType"),
    },
    voiceRecorder: {
      title: t("voiceRecorderTitle"),
      description: t("voiceRecorderDescription"),
      icon: <VoiceRecorderIcon />,
      type: t("voiceRecorderType"),
    },
    language: {
      title: t("languageTitle"),
      description: t("languageDescription"),
      icon: <LanguageIcon />,
      type: t("languageType"),
    },
    assessment: {
      title: t("assessmentTitle"),
      description: t("assessmentDescription"),
      icon: <AssessmentIcon />,
      type: t("assessmentType"),
    },
    formula: {
      title: t("formulaTitle"),
      description: t("formulaDescription"),
      icon: <FormulaIcon />,
      type: t("formulaType"),
    },
  };

  useEffect(() => {
    if (parameters?.length == 0 && assetTableId || contactTableId) {
      const table = tableDataMap[assetTableId || contactTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]
      setParameters((prev) => ({
        ...prev,
        parameters: table?.variables
      }))
    }
  }, [parameters])

  useEffect(() => {
    if (currentVariables?.length > 0) {
      setParameters((prev) => ({
        ...prev,
        parameters: currentVariables
      }))
    }

  }, [currentVariables])




  const validateParametersOrder = (localParameters, dbParameters) => {
    if (!localParameters || !dbParameters || localParameters.length !== dbParameters.length) {
      return false;
    }

    for (let i = 0; i < localParameters.length; i++) {
      if (localParameters[i]?.id !== dbParameters[i]?.id) {
        return false;
      }
    }

    return true;
  };



  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);



  useFocusShortcut(searchInputRef, "/");

  const sensors = useSensors(useSensor(PointerSensor));

  const filteredParameters = parameters?.filter((item) =>
    item?.name?.toLowerCase().includes(searchTerm.toLowerCase()) && item?.delete == false
  );

  // Función para manejar el focus del input
  const handleSearchFocus = () => {
    if (searchTerm.length > 1) {
      setIsDropdownOpen(true);
    }
  };

  // Función para manejar el blur del input
  const handleSearchBlur = (e) => {
    // Verificar si el click fue fuera del dropdown
    if (dropdownRef.current && !dropdownRef.current.contains(e.relatedTarget)) {
      setIsDropdownOpen(false);
    }
  };

  // Función para manejar el cambio del searchTerm
  const handleSearchTermChange = (value) => {
    setSearchTerm(value);
    if (value.length > 1) {
      setIsDropdownOpen(true);
    } else {
      setIsDropdownOpen(false);
    }
  };
  const reorderTableViewColumns = (newParameters, tableViewTables) => {
    if (!newParameters || !tableViewTables) return [];

    const visibleParameters = newParameters.filter(param => !param.hidden);
    const tableViewMap = new Map();
    tableViewTables.forEach(col => {
      tableViewMap.set(col.id, col);
    });

    const reorderedColumns = [];

    visibleParameters.forEach(param => {
      if (tableViewMap.has(param.id)) {
        reorderedColumns.push(tableViewMap.get(param.id));
        tableViewMap.delete(param.id);
      }
    });

    tableViewMap.forEach(col => {
      reorderedColumns.push(col);
    });

    return reorderedColumns;
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) { setActiveId(null); return; }

    let newCategory = null
    let activeObject = parameters.find((p) => p.id === active.id)
    const overObject = parameters.find((p) => p.id === over.id)

    if (!activeObject) return;

    if (activeObject.hasOwnProperty("category") && overObject.hasOwnProperty("category")) {
      newCategory = overObject.category
    } else if (activeObject.hasOwnProperty("category") && overObject.hasOwnProperty("code")) {
      newCategory = overObject.code
    }

    if (newCategory) {
      activeObject = { ...activeObject, category: newCategory };
    }


    const oldIndex = parameters.findIndex((p) => p.id === active.id);
    const newIndex = parameters.findIndex((p) => p.id === over.id);



    if (oldIndex === newIndex) return;

    if (!activeObject.code) {
      let updatedActiveObject = { ...activeObject };
      if (newCategory) {
        updatedActiveObject = { ...activeObject, category: newCategory };
      }

      const updatedParameters = parameters.map(param =>
        param.id === activeObject.id ? updatedActiveObject : param
      );
      let newParameters = []
      if (activeObject.hasOwnProperty("category") && overObject.hasOwnProperty("code")) {
        const codeIndex = updatedParameters.findIndex(p => p.id === overObject.id);
        const categoryParams = updatedParameters.filter(p => p.category === overObject.code);
        const finalPosition = codeIndex + categoryParams.length;

        newParameters = arrayMove(updatedParameters, oldIndex, finalPosition);

        setParameters((prev) => ({
          ...prev,
          parameters: newParameters
        }));
      } else {
        newParameters = arrayMove(updatedParameters, oldIndex, newIndex);

        setParameters((prev) => ({
          ...prev,
          parameters: newParameters
        }));
      }



      const fn = async () => {
        await dispatch(updateVariableTableData({
          tableId: assetTableId || contactTableId,
          mainId: tableDataMap[assetTableId || contactTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
          data: { reorderParameters: { newParameters: newParameters } }
        }))
        await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
      }
      fn()

      if (showSubtitlesOnly) {
        handleCancelSubtitleMode();
      }
      return;
    }

    if (activeObject.code) {
      const reorderedArray = arrayMove(parameters, oldIndex, newIndex);

      const finalArray = [];
      const processedSubtitles = new Set();

      for (let i = 0; i < reorderedArray.length; i++) {
        const item = reorderedArray[i];

        if (item.code && !processedSubtitles.has(item.code)) {
          finalArray.push(item);
          processedSubtitles.add(item.code);

          const associatedParameters = reorderedArray.filter(p => p.category === item.code);
          finalArray.push(...associatedParameters);
        } else if (!item.code && !item.category) {
          finalArray.push(item);
        }
      }

      setParameters((prev) => ({
        ...prev,
        parameters: finalArray
      }))
      const fn = async () => {

       const tableData = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
       const tableDataMap = tableData.payload.data

        await dispatch(updateVariableTableData({
          tableId: assetTableId || contactTableId,
          mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
          data: { reorderParameters: { newParameters: finalArray } }
        }))
        await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
      }
      fn()

    }


    if (showSubtitlesOnly) {
      handleCancelSubtitleMode();
    }

    setActiveId(null);
  };

  const [arrayText, setArrayText] = useState(
    [{ name: "Sin categoria (1)", id: 'cat1' }, { name: "Texto", id: "texto1" }, { name: "Texto", id: "texto2" }, { name: "Texto", id: "texto3" }, { name: "Texto", id: "texto4" }]
  )

  const handleDragEndText = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = arrayText.findIndex((p) => p.id === active.id);
      const newIndex = arrayText.findIndex((p) => p.id === over.id);

      const reordered = arrayMove(arrayText, oldIndex, newIndex);
      setArrayText(reordered);
    }
  };

  const deleteParameter = async (id) => {

    const tableData = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
    const tableDataMap = tableData.payload.data

    await dispatch(deleteVariableTableData({
      tableId: assetTableId || contactTableId,
      mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { id }
    }))

    await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))

  }

  const handleDeleteParameterWithCode = (parameter) => {
    setParameterToDelete(parameter)
    setShowDeleteParameterModal(true)
  }


  const addParameterVisibleList = async (parameter) => {
    console.log('parameter', parameter)

    const tableData = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
    const tableDataMap = tableData.payload.data

    await dispatch(createVariableTableData({
      tableId: contactTableId || assetTableId,
      mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      parameter: parameter
    }))
    await dispatch(getTableDataFiltered({ tableId: contactTableId || assetTableId }))
  }

  const handleGetOneContact = async (contactId) => {
    try {
      navigate(`/admin/docs/${contactId}`);
    } catch (error) {
      console.error("Error al obtener el contacte:", error);
    }
  };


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

  const addCategory = async () => {
    const newCategory = {
      name: "nueva categoria",
      code: Date.now().toString(36) + Math.random().toString(36),
      delete: false,
      noDelete: false,
      value: "",
      title: "",
      id: Date.now().toString(36) + Math.random().toString(36),
    };

    const tableData = await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))
    const tableDataMap = tableData.payload.data

    await dispatch(createVariableTableData({
      tableId: contactTableId || assetTableId,
      mainId: tableDataMap?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      parameter: newCategory
    }))
    await dispatch(getTableDataFiltered({ tableId: contactTableId || assetTableId }))

  }

  let parametersGlobals = []
  if (tableView?.variables?.length > 0 && parameters?.length > 0 ) {
    parametersGlobals = tableView?.variables.map(item => {
      const parameter = parameters.find(param => param?.name == item?.name)
      if (parameter) {
        return { ...item, local: true }
      }
      return item

    })
  }

  useEffect(() => {
    if(data?.companyPhoneNumber?.length > 0 ){
     setShowPhoneTooltip(true)
    } else {
      setShowPhoneTooltip(false)
    }
    if(data?.webSite || data?.referenceUrl){
      setShowUrlTooltip(true)
    } else {
      setShowUrlTooltip(false)
    }
    if(data?.companyEmail){
      setShowEmailTooltip(true)
    } else {
      setShowEmailTooltip(false)
    }
    if(data?.infoBill?.length > 0 ){
      setShowLocationTooltip(true)
    } else {
      setShowLocationTooltip(false)
    }
  }, [data])


  useEffect(() => {
    if(locationVariables?.length === 0){
      dispatch(getVariable({ type: "location" }));
    }
  }, []);

  useEffect(() => {
    if(variables?.data?.length > 0){
      setLocationVariables(variables?.data?.[0]?.locations)
    }
  }, [variables])

  const talkToAi = () => {
    if(setShowSelectAgentInTable){
      setShowSelectAgentInTable(true)
    }else if(typeContainer === "popup"){
      dispatch(setShowModal("selectAgent"))
    }else{
      setShowSelectAgent(true)
    }
  };

  const handleClickBill = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  useEffect(() => { 
    const fetchPdf = async () => {
      const idToUse = docsId || infoBill?._id;

      if (idToUse) {
        setCurrentId(idToUse);
        const pdf = await getPdfBase64(idToUse);
        setInfoBill((prev) => ({
          ...prev,
          pdfUrl: pdf?.data?.pdfBase64,
        }));
      }
    };

    fetchPdf();
  }, [infoBill?._id, docsId]);

  const handleDropFiles = async (event) => {
    event.preventDefault();
    const files = event.dataTransfer
      ? Array.from(event.dataTransfer.files)
      : Array.from(event.target.files);

    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    if (pdfFiles.length > 0) {
      const file = pdfFiles[0];

      const previewUrl = URL.createObjectURL(file);
      setPendingFile(file);

      setInfoBill((prev) => ({
        ...prev,
        pdfUrl: previewUrl,
        pdfFile: file,
      }));

      setPdfUrl(previewUrl);
      setPdfName(file.name);
      setPdfType(file.type);
    }
  };

  useEffect(() => {
    const maybeUpload = async () => {
      if (infoBill?.ETag && pendingFile) {
        try {
          await handleFileUpload(pendingFile, infoBill?.ETag);
          setPendingFile(null);

          const userLocalStorage = localStorage.getItem("user");
          const parsedUser = userLocalStorage
            ? JSON.parse(userLocalStorage)
            : null;
          await dispatch(
            getUserFiles({ })
          ).unwrap();
          setShowNewBill(false);
        } catch (err) {
          console.error("Error al subir el archivo:", err);
        }
      }
    };

    maybeUpload();
  }, [infoBill?.ETag, pendingFile]);

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
  };
//   useEffect(() => {
//     const fn = async () => {
//       // Datos hardcodeados para testing
//       const hardcodedInvoiceData = {
//         _id: infoBill?._id || "TEST-001",
//         documentTitle: "FACTURA DE PRUEBA",
//         date: new Date().toISOString(),
//         expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 días
//         stateStripe: "Pagado",
//         clientName: "Cliente de Prueba S.L.",
//         clientEmail: "cliente@ejemplo.com",
//         clientPhone: "+34 123 456 789",
//         clientAddress: "Calle Ejemplo 123, 28001 Madrid, España",
//         localAssets: [
//           {
//             name: "Servicio de Consultoría",
//             description: "Asesoramiento técnico especializado",
//             quantity: 1,
//             baseImport: 500.00,
//             taxQuantity: { quantity: 21 },
//             total: 605.00
//           },
//           {
//             name: "Desarrollo Web",
//             description: "Creación de sitio web corporativo",
//             quantity: 1,
//             baseImport: 1200.00,
//             taxQuantity: { quantity: 21 },
//             total: 1452.00
//           }
//         ],
//         totalBaseImport: 1700.00,
//         totalTaxes: 357.00,
//         totalToPay: 2057.00,
//         description: "Factura generada automáticamente para servicios de consultoría y desarrollo web.",
//         paymethod: [
//           {
//             name: "Transferencia Bancaria",
//             details: "ES12 1234 5678 9012 3456 7890"
//           },
//           {
//             name: "PayPal",
//             details: "pagos@empresa.com"
//           }
//         ],
//         corporativeLogos: [],
//         signatureImages: []
//       };

//       console.log('Enviando datos hardcodeados:', hardcodedInvoiceData);

//       const result = await dispatch(generateInvoicePDF({ invoiceData: hardcodedInvoiceData }));
// console.log('resultados de obtener pdf', result)
//       if (generateInvoicePDF.fulfilled.match(result)) {
//         console.log('PDF generado exitosamente, tamaño:', result.payload.byteLength);
        
//         // Crear el Blob correctamente
//         const pdfBlob = new Blob([result.payload], { type: 'application/pdf' });
//         console.log('Blob creado, tamaño:', pdfBlob.size, 'tipo:', pdfBlob.type);
        
//         // Crear URL del blob
//         const url = window.URL.createObjectURL(pdfBlob);
//         console.log('URL creada:', url);
        
//         // Verificar que el blob es válido
//         if (pdfBlob.size === 0) {
//           console.error('El blob está vacío');
//           return;
//         }
        
//         // Crear un iframe para mostrar el PDF
//         const iframe = document.createElement('iframe');
//         iframe.src = url;
//         iframe.style.width = '100%';
//         iframe.style.height = '600px';
//         iframe.style.border = 'none';
        
//         // Abrir en nueva ventana
//         const newWindow = window.open('', '_blank');
//         newWindow.document.write(`
//           <html>
//             <head><title>Factura PDF</title></head>
//             <body style="margin:0; padding:0;">
//               <iframe src="${url}" width="100%" height="100%" style="border:none;"></iframe>
//             </body>
//           </html>
//         `);
//         newWindow.document.close();
        
//         // También descargar automáticamente
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = 'factura.pdf';
//         a.style.display = 'none';
//         document.body.appendChild(a);
//         a.click();
        
//         // Limpiar después de un tiempo
//         setTimeout(() => {
//           window.URL.revokeObjectURL(url);
//           document.body.removeChild(a);
//         }, 1000);
        
//       } else {
//         console.error('Error al generar PDF:', result.payload);
//       }
//     }
//     fn();
  
//   }, [])
  return (
    <div className={`${styles.ContactAssetNavigation} ${ typeContainer !== "popup" && father == "contact" && styles.contactNavigation}`}>
      {type !== "bill" && (
      <ProfileModalTemplate
        type={typeContainer}
        image={data.image}
        handleContactData={setImage}
        id={data._id}
        sticky={true}
        customStyle={{
          width: "150px",
          height: "150px",
          borderRadius: father === "asset" && "8px" ,
          marginTop: typeContainer !== "popup" && "20px"
        }}
      />
      )}
      {type === "bill" && (
        <div>
        {" "}
        {documentoPDF ? (
          <div className={styles.seeBillContainer}>
            <embed
              src={`${documentoPDF}#toolbar=0`}
              type="application/pdf"
              height="300px"
              width="100%"
            />
            {/* <div
              className={styles.seeBillContent}
              onClick={() => {
                setFile(null);
                setSeeBill(true);
              }}
            >
              {t("viewPreview")}
            </div> */}
          </div>
        ) : loadingPdf ? (
          <div className={styles.centedText}>{t("loading")}</div>
        ) : (
          true && (
            <div
              className={styles.centedText}
              onClick={handleClickBill}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              style={{
                cursor: "pointer",
                padding: "20px",
                border: "2px dashed #ccc",
              }}
            >
              {t("invoiceDoesntContainFile")}
             
            </div>
          )
        )}
         <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={(event) => {
                  handleDropFiles(event, currentId)
                }
                }
              />
      </div>
      )}
      <div className={styles.dataInfo}>
        {type !== "bill" && (
        <p>
          {type === "contact"
            ? data.name || t("contactName")
            : data.name || t("assetName")}
        </p>
        )}

        {type !== "bill" && (
        <span>
          {type === "contact" ? data.type || t("contactType") : data.type || t("assetType")}
        </span>
        )}
        {data?.selectedtags?.length > 0 && <div className={styles.tagsContainer2}>
          {data.selectedtags.map(tag => (<span
            style={{ backgroundColor: tag.color + '20', color: tag.color }}
            key={tag}
            className={styles.tag2}
          >
            {tag.name}
            <span
              style={{ color: tag.color }}
              onClick={() => {setParameters((prev) => ({
                ...prev,
                selectedtags: prev.selectedtags.filter(t => t.id !== tag.id)
              }))
            
              setSelectedTags((prev) => prev.filter(t => t.id !== tag.id))
            }
            
            }
              className={styles.x}
            >
              x
            </span>
          </span>
          )
          )}
        </div>}

        {infoBill?.selectedtags?.length > 0 && (setShowAddTagsInTable) && <div className={styles.tagsContainer2}>
          {infoBill.selectedtags.map(tag => (<span
            style={{ backgroundColor: tag.color + '20', color: tag.color }}
            key={tag}
            className={styles.tag2}
          >
            {tag.name}
            <span
              style={{ color: tag.color }}
              onClick={() => {
                setParameters((prev) => ({
                ...prev,
                selectedtags: prev.selectedtags.filter(t => t.id !== tag.id)
              }))
              setSelectedTagsInTable((prev) => prev.filter(t => t.id !== tag.id))
            }
            
            }
              className={styles.x}
            >
              x
            </span>
          </span>
          )
          )}
        </div>}

         {type === "bill" && typeContainer == "popup" && infoBill?.finalState === "approveDocument" && (
          <div className={styles.approveContainer}>
            <p>{t("approvedSingular")}</p>
            <ApproveIcon />
          </div>
         )}

            {type === "bill" && typeContainer == "popup" && (
          <Button headerStyle={{width:"100%",  color:"white"}} action={() => setShowBeforeApproveDocument(true)}>
          <div className={styles.approveDocumentIcon}>
            <PadlockIcon />
          </div>
          {t('approveDocument')}
        </Button> 
         )}

      </div>
      {type === 'contact' ? (
        <div className={styles.btnContactInfoContainer}>
          <Button

            action={() => handleBtnsActions("clipboard")}
          >
            <GreenCopyIcon
              className={copyClipboard && styles.activeBtn}
            />
          </Button>
          {canEdit && (

            <Button 
            
            action={() => {
              if(canEdit){
                if(typeContainer === "popup"){
                  dispatch(setShowModal({type: "newTag", id: data?._id, selectedTags: data.selectedtags || [], tags: data.tags || [], status: "open"}))
                }else{
                  setShowAddTags(true)
                }
              }
            }}
            >
              <div className={styles.newTagsIcon}>
            <NewTagsIcon
                className={showAddTags && styles.activeBtn}
              />
              </div>
          </Button>
            )}
          {data?.companyPhoneNumber?.length > 0 && canEdit && (
            <div className={styles.tooltipContainer} onMouseEnter={() => {
                setShowVariableTooltip("phone")
              }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
            }}>
            <Button
              action={() => {
                if(canEdit && data.companyPhoneNumber?.length === 1){
                  handleBtnsActions("callPhoneNumber")
                }
              }}
            >
              <GreenPhoneIcon />
            </Button>
            {showVariableTooltip && showVariableTooltip === "phone" && <div className={`${styles.tooltip} ${styles.btnTooltip}`}><PhoneTooltip
                data={data.companyPhoneNumber}
                array={true}
                className={"contactAssetNavigation"}
                left={ !showUrlTooltip && !showEmailTooltip && !showLocationTooltip ? -35 : 0}
                handleBtnsActions={handleBtnsActions}
              /></div>}
              </div>
          )}
          {data?.webSite && canEdit && (
            <div className={styles.tooltipContainer} onMouseEnter={() => {
              setShowVariableTooltip("url")
            }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
            }}>
            <Button
              action={() => {
                if(canEdit && typeof data.webSite === "string"){
                  handleBtnsActions("website")
                }
              }}
            >
              <GreenWebIcon />
            </Button>
            {showVariableTooltip && showVariableTooltip === "url" && <div className={`${styles.tooltip} ${styles.btnTooltip}`}><WebTooltip
                data={typeof data.webSite === "string" ? [data.webSite] : data.webSite}
                array={true}
                className={"contactAssetNavigation"}
                left={ showPhoneTooltip && !showEmailTooltip && !showLocationTooltip ? -70 
                  : showPhoneTooltip && showEmailTooltip && showLocationTooltip ? -15 
                  : showEmailTooltip && showLocationTooltip ? 0 
                  : showPhoneTooltip && (showEmailTooltip || showLocationTooltip) ? -45
                  : showEmailTooltip || showLocationTooltip ? -25 : -45}
                  handleBtnsActions={handleBtnsActions}
              /></div>}
              </div>
          )}
          {data?.companyEmail && canEdit && (
            <div className={styles.tooltipContainer} onMouseEnter={() => {
              setShowVariableTooltip("email")
            }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
            }}>
            <Button
              action={() => {
                if(canEdit && typeof data.companyEmail === "string" && data.companyEmail.length > 0){
                  // handleBtnsActions("email")
                  if(typeContainer === "popup"){
                    dispatch(setShowModal({type: "sendEmail", addressee: data.companyEmail}))
                  }else{
                  setShowSendEmailModal(data.companyEmail)
                  }
                }
              }}
            >
              <GreenMailIcon />
            </Button>
            {showVariableTooltip && showVariableTooltip === "email" && <div className={`${styles.tooltip} ${styles.btnTooltip}`}><EmailTooltip
                data={typeof data.companyEmail === "string"? [{email: data.companyEmail}] : data.companyEmail}
                array={true}
                className={"contactAssetNavigation"}
                left={(showLocationTooltip && showPhoneTooltip && showUrlTooltip) ? -65 
                  : (showLocationTooltip && (showPhoneTooltip || showUrlTooltip)) ? -40 
                  :  (showPhoneTooltip && showUrlTooltip) ? -90
                  : (showPhoneTooltip || showUrlTooltip) ? -65 
                  : (showLocationTooltip && !showPhoneTooltip && !showUrlTooltip) ? -25 : -45}
                minWidth={"240px"}
                setShowSendEmailModal={(email) => {
                  if(typeContainer === "popup"){
                    dispatch(setShowModal({type: "sendEmail", addressee: email}))
                  }else{
                    setShowSendEmailModal(email)
                  }
                }}
              /></div>}
              </div>
          )}
          {canEdit && data?.infoBill?.length > 0 && (
            <div className={styles.tooltipContainer} onMouseEnter={() => {
              setShowVariableTooltip("location")
            }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
            }}>
           <Button
           action={() => {
             if(canEdit && data.infoBill?.length === 1){
              openGoogleMaps(data.infoBill[0])
             }
           }}
         >
           <LocationParamIcon
             className={showAddTags && styles.activeBtn}
           />
         </Button>
         {showVariableTooltip && showVariableTooltip === "location" && <div className={`${styles.tooltip} ${styles.btnTooltip}`}><LocationTooltip
            data={data.infoBill}
            array={true}
            left={(showPhoneTooltip && showUrlTooltip && showEmailTooltip )? -100 
              : (showPhoneTooltip && showUrlTooltip ? -90 : 
                showPhoneTooltip && showEmailTooltip ? -90 :
                showUrlTooltip && showEmailTooltip ? -90 :
                  (showPhoneTooltip || showUrlTooltip || showEmailTooltip ? -65
                : -40))}
            width={"240px"}
            className={"contactAssetNavigation"}
          /></div>}
          </div>
         )}
        </div>
      ) : type === "asset" ? (

        <div className={styles.btnContactInfoContainer}>

        {canEdit && (
           <Button

           action={() => {
             if(canEdit){
               handleBtnsActions("clipboard")
             }
           }}
         >
           <GreenCopyIcon
             className={copyClipboard && styles.activeBtn}
           />
         </Button> 
        )}
        {data?.referenceUrl && canEdit && (
            <div className={styles.tooltipContainer} onMouseEnter={() => {
              setShowVariableTooltip("url")
            }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
            }}>
            <Button
              action={() => {
                if(canEdit && typeof data.referenceUrl === "string"){
                  handleBtnsActions("website")
                }
              }}
            >
              <GreenWebIcon />
            </Button>
            { showVariableTooltip && showVariableTooltip === "url" && <div className={`${styles.tooltip} ${styles.btnTooltip}`}><WebTooltip
                data={typeof data.referenceUrl === "string" ? [data.referenceUrl] : data.referenceUrl}
                array={true}
                className={"contactAssetNavigation"}
                left={locationVariables?.length > 0 ? 20 : 0}
                  handleBtnsActions={handleBtnsActions}
              /></div>}
              </div>
          )}
          {canEdit && locationVariables?.length > 0 && (
            <div className={styles.tooltipContainer} onMouseEnter={() => {
              setShowVariableTooltip("location")
            }}
            onMouseLeave={() => {
              setShowVariableTooltip(false)
            }}>
           <Button
           action={() => {
             if(canEdit && locationVariables?.length === 1){
              openGoogleMaps(locationVariables[0])
             }
           }}
         >
           <LocationParamIcon
             className={showAddTags && styles.activeBtn}
           />
         </Button>
         { showVariableTooltip && showVariableTooltip === "location" && <div className={`${styles.tooltip} ${styles.btnTooltip}`}><LocationTooltip
            data={locationVariables}
            array={true}
            left={ showUrlTooltip ? -20 : 0}
            width={"240px"}
            className={"contactAssetNavigation"}
          /></div>}
          </div>
         )}
          {canEdit && (
           <Button

           action={() => {
             if(canEdit){
              if(typeContainer === "popup"){
                dispatch(setShowModal({type: "newTag", id: data?._id, selectedTags: data.selectedtags || [], tags: data.tags || [], status: "open"}))
              }else{
                setShowAddTags(true)
              }
             }
           }}
         >

<div className={styles.newTagsIcon}>
            <NewTagsIcon
                className={showAddTags && styles.activeBtn}
              />
              </div>
          
         </Button> 
          )}




        </div>
      ) : type === "bill" ? (
        <div className={styles.btnContactInfoContainer} style={{ justifyContent: typeContainer === "popup" ? "start" : "center" }}>

        <>
          <Button
            action={() => handleBtnsActions("")}
          >
            <div className={styles.newPrintIcon}>
            <NewPrint
              className={false && styles.activeBtn}
            />
            </div>
          </Button>
          <Button
            action={() => handleBtnsActions("clipboard")}
          >
            <div className={styles.newPrintIcon}>
            <NewDuplicate
              className={false && styles.activeBtn}
            />
            </div>
          </Button>
          
          <Button
            action={() => handleBtnsActions("")}
          >
              <div className={styles.DownloadNewIcon}>
            <DownloadNewIcon width={30} height={30}
              className={false && styles.activeBtn}
            />
            </div>
          </Button>
          <Button
           action={() => {
            if(setShowSendEmailModalInTable){
              setShowSendEmailModalInTable(true)
            }else{
              setShowSendEmailModal(true) 
            }
          }}
          >
            <SendMail
              className={false && styles.activeBtn}
            />
          </Button>
          <Button
            action={handleClickBill}
          >
             <div className={styles.DownloadNewIcon}>
            <UploadNewIcon
              className={false && styles.activeBtn}
            />
            </div>
          </Button>
          <Button
            action={() => {
              if(setShowAddTagsInTable){
                setShowAddTagsInTable(infoBill?._id && {tableId: assetTableId || contactTableId, rowId: infoBill?._id})
              }else{
                setShowAddTags(true)
              }
            }}
          >
           <div className={styles.newTagsIcon}>
            <NewTagsIcon
                className={showAddTags && styles.activeBtn}
              />
              </div>
          </Button>
        </>



      </div>
      ) : null}

{infoBill?.selectedtags?.length > 0 && (!setShowAddTagsInTable) && <div className={styles.tagsContainer2}>
          {infoBill.selectedtags.map(tag => (<span
            style={{ backgroundColor: tag.color + '20', color: tag.color }}
            key={tag}
            className={styles.tag2}
          >
            {tag.name}
            <span
              style={{ color: tag.color }}
              onClick={() => {setParameters((prev) => ({
                ...prev,
                selectedtags: prev.selectedtags.filter(t => t.id !== tag.id)
              }))
            
              setSelectedTags((prev) => prev.filter(t => t.id !== tag.id))
            }
            
            }
              className={styles.x}
            >
              x
            </span>
          </span>
          )
          )}
        </div>}
      


      <div style={{ pointerEvents: "auto" }}>

        <ItemNavigation items={type === "contact" ? contactItems : type === 'asset' ? assetItems : docItems}
          typeContainer={typeContainer}
          father={father}
          contianer={'contactAssetNavigation'}

          financialInformation={data?.financialInformation}
          setFinancialInformation={(value) => {
            setParameters({
              ...data,
              financialInformation: value,
            });
          }}
          setTalkToAIAssetInfo={setTalkToAIAssetInfoInTable || setTalkToAIAssetInfo}
          talkToAi={talkToAi}
          data={data || infoBill}
        />
      </div>

     {(assetId || contactId || docsId) && true && <div className={styles.deleteAssetContainer} onClick={() => {
        handleDelete()
      }}>
        <DeleteButton action={() => {
          handleDelete()
        }}
        /> {t('delete')}
      </div> }



      <div style={{ pointerEvents: "auto", position: "relative" }}>
        <div 
          ref={dropdownRef}
          className={`${styles.expandableContainer} ${isDropdownOpen && styles.searchOpen}`}
        >
          <ul>
            {parametersGlobals?.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())).map((parameter, index) => {
              return <li key={parameter.id} className={styles.parameterItem} >

                <span>{parameter.name}</span>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  {parameter.local ?
                    <div className={styles.checkCircleFeatures}> <CheckCircleFeatures />  </div>
                    : <div
                      className={styles.addParameterColumn}
                      onClick={() => addParameterVisibleList(parameter)}
                    >
                      +
                    </div>}
                  {!(parameter.noDelete) && <DeleteButton action={() => {
                    if (setShowDeleteTableModalParameterPopup) setShowDeleteTableModalParameterPopup(parameter.id)
                    else if(typeContainer === "popup"){
                      dispatch(setShowModal({modal: "deleteChats",
                         variant: "confirm",
                          type: "parameterGlobalForPopup",
                            selectedOption: { parameterId: parameter.id, tableView: tableView}}))
                      }
                    else setShowDeleteTableModal(parameter.id)

                  }} />}
                </div>
              </li>
            }).slice(0, 8)}
          </ul>
        </div>


        <SearchIconWithIcon
          ref={searchInputRef}
          searchTerm={searchTerm}
          setSearchTerm={handleSearchTermChange}
          onFocusP={handleSearchFocus}
          onBlurP={handleSearchBlur}
          classNameIconRight={styles.searchContainerL}
          onClickIconRight={() => setIsFilterOpen(true)}
          placeholder={t("findVariables")}
          stylesComponent={{ padding: "0" }}
          slash={true}
          colorGray={true}
          customColorIconAndSlash={{color: "#c5221f"}}
        >

        </SearchIconWithIcon>
      </div>

     

      <div
        className={styles.parametersContainer}
        style={{
          height: isParametersVisible ? "auto" : "0px",
          overflow: "hidden",
        }}
      >
        {showSubtitlesOnly && (
          <div
            ref={dragGroupRef}
            style={{
              padding: '12px',
              margin: '8px 0',
              position: 'relative'
            }}
          >
            <button
              onClick={handleCancelSubtitleMode}
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 0, 0, 0.1)',
                border: '1px solid rgba(255, 0, 0, 0.3)',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: '12px',
                color: 'rgba(255, 0, 0, 0.8)',
                cursor: 'pointer'
              }}
            >
              ✕ Cerrar modo categorias
            </button>
          </div>
        )}


        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <SortableContext items={parameters?.filter(item => item?.delete == false).map(p => p.id) || []} strategy={verticalListSortingStrategy}>
            <ul>
              {parameters?.filter((item) =>
                item?.delete == false
              ).map((parameter, index) => (
                <SortableItem
                  tableId={assetTableId || contactTableId}
                  parameters={parameters?.filter(item => item?.delete == false)}
                  key={parameter.id}
                  parameter={parameter}
                  index={index}
                  showEyes={showEyes}
                  setShowEyes={setShowEyes}
                  showButtonAdd={showButtonAdd}
                  setShowButtonAdd={setShowButtonAdd}
                  setShowEye={setShowEye}
                  showEye={showEye}
                  handleHidden={handleHidden}
                  addParameterColumn={addParameterColumn}
                  deleteParameter={deleteParameter}
                  isGroupDragging={draggingGroupId !== null}
                  groupId={draggingGroupId}
                  showSubtitlesOnly={showSubtitlesOnly}
                  onSubtitleClick={handleSubtitleClick}
                  searchTerm={searchTerm}
                  handleEditParameter={handleEditParameter}
                  addParameter={addParameter}
                  setCurrentParameter={setCurrentParameter}
                  data={data || infoBill}
                  setCurrentLocalParameter={setCurrentLocalParameter}
                  canEdit={canEdit}
                  canDelete={canDelete}
                  onDeleteParameterWithCode={handleDeleteParameterWithCode}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>

        <div className={styles.parametersOpacityContainer} style={{ display: searchTerm.length > 0 ? "block" : "none" }}>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <SortableContext items={parameters?.filter(item => item?.delete == false).map(p => p.id) || []} strategy={verticalListSortingStrategy}>
              <ul>
                {parameters?.filter((item) =>
                  item?.delete == false
                ).map((parameter, index) => (
                  <SortableItem
                    tableId={assetTableId || contactTableId}
                    parameters={parameters?.filter(item => item?.delete == false)}
                    key={parameter.id}
                    parameter={parameter}
                    index={index}
                    showEyes={showEyes}
                    setShowEyes={setShowEyes}
                    showButtonAdd={showButtonAdd}
                    setShowButtonAdd={setShowButtonAdd}
                    setShowEye={setShowEye}
                    showEye={showEye}
                    handleHidden={handleHidden}
                    addParameterColumn={addParameterColumn}
                    deleteParameter={deleteParameter}
                    isGroupDragging={draggingGroupId !== null}
                    groupId={draggingGroupId}
                    showSubtitlesOnly={showSubtitlesOnly}
                    onSubtitleClick={handleSubtitleClick}
                    searchTerm={""}
                    handleEditParameter={handleEditParameter}
                    data={data}
                    canEdit={canEdit}
                    canDelete={canDelete}
                    onDeleteParameterWithCode={handleDeleteParameterWithCode}
                  />
                ))}
              </ul>
            </SortableContext>
          </DndContext>
        </div>
      </div>



      <div className={`${styles.buttonsContainer} ${typeContainer === "popup" && styles.buttonsContainerPopup}`} >
        <Button
          action={addCategory}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            padding: "8px 12px",
            width: "100%",
            fontSize: "10px"
          }}
        >
          {t("addCategory")}
        </Button>

        <Button
          action={addParameter}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            padding: "8px 12px",
            width: "100%",
            fontSize: "10px"
          }}
        >
          {t("newParameterLinkeram")}
        </Button>



      </div>


      {
        !newContact && typeContainer !== "popup" && (assetTableId || contactTableId) && (
          <>
            <QRCodeGenerator url={`https://facturagpt.com${location?.pathname}`} />
          </>

        )
      }

     {typeContainer !== "popup" && <div className={styles.plinthpaceContainer}></div>}

      {showDeleteTableModal !== null && (
        <DeleteChatAgents
          user={user}
          variant={'confirm'}
          type={'parameterGlobal'}
          parametersGlobals={parametersGlobals}
          deleteParameterDB={deleteParameterDB}
          showDeleteTableModal={showDeleteTableModal}
          setShowDeleteTableModal={setShowDeleteTableModal}
        />
      )}

      {showDeleteParameterModal && parameterToDelete && (
        <DeleteChatAgents
          user={user}
          variant={'simple'}
          type={'categoryTable'}
          parameter={parameterToDelete}
          deleteParameter={async () => {
            parameterToDelete && await deleteParameter(parameterToDelete.id)
            setShowDeleteParameterModal(false)
            setParameterToDelete(null)
          }}
          closeModal={() => {
            setShowDeleteParameterModal(false)
            setParameterToDelete(null)
          }}
          father={'ContactAssetNavigation'}
        />
      )}
       {showSelectAgent && (
        <SelectAgentModal
          setState={setShowSelectAgent}
          setSelectedAgent={setSelectedAgent}
        />
      )}

      {showSendEmailModal && (
        <SendEmailModal
          setMailModal={setShowSendEmailModal}
          mailModal={showSendEmailModal}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          addressee={showSendEmailModal}
        />
      )}
{seeBill && (
        <SeeBill pdfUrl={infoBill?.pdfUrl} file={infoBill?.file} setSeeBill={setSeeBill} setMailModal={setMailModal} />
      )}
    
    </div >

  );
};

export default ContactAssetNavigation;
