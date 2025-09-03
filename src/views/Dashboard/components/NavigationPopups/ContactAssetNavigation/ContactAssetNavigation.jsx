import React, { useState, useEffect, useRef } from "react";
import styles from "./ContactAssetNavigation.module.css";
import Button from "../../Button/Button";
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
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import useFocusShortcut from "../../../../../utils/useFocusShortcut";
import { clearDoc } from "@src/slices/docsSlices";
import lIcon from "../../../assets/lIcon.svg";
import { ReactComponent as RedTrash } from "../../../assets/redTrash.svg";
import { ReactComponent as Phone } from "../../../assets/phoneIcon.svg";
import { ReactComponent as GreenMailIcon } from "../../../assets/greenMailIcon.svg";
import { ReactComponent as GreenWebIcon } from "../../../assets/greenWebIcon.svg";
import { ReactComponent as GreenPhoneIcon } from "../../../assets/greenPhoneIcon.svg";
import { ReactComponent as GrayTagIcon } from "../../../assets/tagNewIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../../assets/greenCopyIcon.svg";
import { ReactComponent as IconDocument } from "../../HomeExplorer/assets/icon-document.svg";
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownGray.svg";
import ItemNavigation from "../ItemNavigation/ItemNavigation";
import { ReactComponent as BillingDetailIcon } from "../../../assets/billingDetailIcon.svg";
import { ReactComponent as ParametersIcon } from "../../../assets/parametersIcon.svg";
import { ReactComponent as IconForSee } from "../../../assets/iconForSee.svg";
import { ReactComponent as FilterIcon1InExplore } from "../../../assets/filterIcon1InExplore.svg"
import { ReactComponent as AddAssetIcon } from "../../../assets/addAssetIcon.svg";
import k from "../../../assets/k.svg";
import { ReactComponent as ComplementaryAndSubstitute } from "../../../assets/complementaryAndSubstituteIcon.svg";
import { ReactComponent as CharacterParamIcon } from "../../../assets/CharacterParamIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as DateParamIcon } from "../../../assets/DateParamIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../assets/LocationParamIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as TextBoxIcon } from "../../../assets/TextBoxIcon.svg";
import { ReactComponent as NumberIcon } from "../../../assets/NumberIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as AmountIcon } from "../../../assets/AmountIcon.svg";
import { ReactComponent as CheckCircleFeatures } from "../../../assets/checkCircleFeatures.svg";
import { ReactComponent as DiscountIcon } from "../../../assets/DiscountIcon.svg";
import { ReactComponent as PercentageIcon } from "../../../assets/PercentageIcon.svg";
import { ReactComponent as DateIcon } from "../../../assets/DateIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../assets/DateRangesIcon.svg";
import { ReactComponent as LocationIcon } from "../../../assets/LocationIcon.svg";
import { ReactComponent as FilesMediaIcon } from "../../../assets/FilesMediaIcon.svg";
import { ReactComponent as listIcon } from "../../../assets/ListIconNew.svg";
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
import { ReactComponent as PencilEditIcon } from "../../../assets/pencilEdit.svg";
import SortableItem from './SortableItem.jsx'
import QRCodeGenerator from "../../QRCodeGenerator/QRCodeGenerator";
import { useLocation, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { createVariable, getVariable, updateVariableTableData, getTableDataFiltered, deleteVariableTableData, createVariableTableData } from "../../../../../actions/user";
import ProfileModalTemplate from "../../ProfileModalTemplate/ProfileModalTemplate";
import DeleteButton from "../../DeleteButton/DeleteButton";
import { setCurrentTableNew } from "../../../../../slices/userSlices.js";
import DeleteChatAgents from "../../DeleteChatAgents/DeleteChatAgents";
import { deleteRowTable } from "../../../../../actions/user";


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
}) => {
  const [t] = useTranslation("Contacts");
  const [isParametersVisible, setIsParameterVisible] = useState(true);
  const [activeId, setActiveId] = useState(null);
  const [draggingGroupId, setDraggingGroupId] = useState(null);
  const [showSubtitlesOnly, setShowSubtitlesOnly] = useState(false);
  const dragGroupRef = useRef(null);

  const location = useLocation()
  const navigate = useNavigate()
  const [showButtonAdd, setShowButtonAdd] = useState(false)
  const { tableView, currentTableNew, user } = useSelector(state => state.user)
  const { tables, tableDataMap } =
    useSelector((state) => state.user);
  const [showEye, setShowEye] = useState(false)
  const [showEyes, setShowEyes] = useState(false)
  const [showDeleteTableModal, setShowDeleteTableModal] = useState(null)
  const dispatch = useDispatch()

  const currentVariables = tableDataMap[assetTableId || contactTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]?.variables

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
      tableId: assetTableId,
      mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { addParameter: { name: name, id: id, type: type } }
    }))

    await dispatch(getTableDataFiltered({ tableId: assetTableId }))


  }

  const handleEditParameter = async (parameter, parameterName, parameterSubName, tableId) => {
    try {

      await dispatch(updateVariableTableData({
        tableId: assetTableId || contactTableId,
        mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
        data: { editParameter: { name: parameterName, id: parameter.id } }
      }))
      await dispatch(getTableDataFiltered({ tableId: assetTableId || contactTableId }))

    } catch (error) {
      console.error('Error al editar el parámetro:', error);
    }
  };


  const handleHidden = async (boolean, parameter) => {

    await dispatch(updateVariableTableData({
      tableId: assetTableId,
      mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { hidden: boolean, parameter: parameter }
    }))

    await dispatch(getTableDataFiltered({ tableId: assetTableId }))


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
    { id: "parameters", label: t('parameters'), Icon: ParametersIcon, ref: parametersRef },
  ];

  const assetItems = [
    { id: "assetIdentification", label: t('assetIdentification'), Icon: ContactIdentification, ref: assetRef },
    { id: "financialInformation", label: t('financialInformation'), Icon: BillingDetailIcon, ref: financialRef },
    { id: "inputs", label: t('inputs'), Icon: AddAssetIcon, },
    { id: "substitutes", label: t('substitutes'), Icon: AddAssetIcon,  },
    { id: "variants", label: t('variants'), Icon: AddAssetIcon,  },
    { id: "productsOrServicesRelated", label: t('productsOrServicesRelated'), Icon: BillingDetailIcon, ref: productsOrServicesRelatedRef },
    { id: "documentsAssociated", label: t('documentsAssociated'), Icon: IconDocument, ref: documentsAssociatedRef },
    // { id: "complementaryAndSubstitute", label: t('complementaryAndSubstitute'), Icon: ComplementaryAndSubstitute, ref: complementaryRef },
    // { id: "parameters", label: t('parameters'), Icon: ParametersIcon, ref: parameterAssetRef },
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
    if (parameters?.length == 0 && assetTableId) {
      const table = tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]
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

  const searchInputRef = useRef(null);



  useFocusShortcut(searchInputRef, "/");

  const sensors = useSensors(useSensor(PointerSensor));

  const filteredParameters = parameters?.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) && item.delete == false
  );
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
          tableId: assetTableId,
          mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
          data: { reorderParameters: { newParameters: newParameters } }
        }))
        await dispatch(getTableDataFiltered({ tableId: assetTableId }))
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
        await dispatch(updateVariableTableData({
          tableId: assetTableId,
          mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
          data: { reorderParameters: { newParameters: finalArray } }
        }))
        await dispatch(getTableDataFiltered({ tableId: assetTableId }))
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
    await dispatch(deleteVariableTableData({
      tableId: assetTableId,
      mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      data: { id }
    }))

    await dispatch(getTableDataFiltered({ tableId: assetTableId }))

  }


  const addParameterVisibleList = async (parameter) => {

    await dispatch(createVariableTableData({
      tableId: contactTableId || assetTableId,
      mainId: tableDataMap[contactTableId || assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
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

    await dispatch(createVariableTableData({
      tableId: contactTableId || assetTableId,
      mainId: tableDataMap[contactTableId || assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id,
      parameter: newCategory
    }))
    await dispatch(getTableDataFiltered({ tableId: contactTableId || assetTableId }))



    saveParameter(newCategory, contactTableId || assetTableId);
  }

  let parametersGlobals = []
  if (tableView?.variables?.length > 0 && parameters?.length > 0) {
    parametersGlobals = tableView?.variables.map(item => {
      const parameter = parameters.find(param => param.name == item.name)
      if (parameter) {
        return { ...item, local: true }
      }
      return item

    })

  }

  return (
    <div className={styles.ContactAssetNavigation}>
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

          marginTop: typeContainer !== "popup" && "60px"
        }}
      />
      <div className={styles.dataInfo}>
        <p>
          {type === "contact"
            ? data.contactName || t("contactName")
            : data.name || t("assetName")}
        </p>

        <span>
          {type === "contact" ? data.type || t("contactType") : data.type || t("assetType")}
        </span>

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
                setShowAddTags(true);
              }
            }}
            >
            <GrayTagIcon
              className={showAddTags && styles.activeBtn}
              />
          </Button>
            )}
          {data?.companyPhoneNumber?.length > 0 && canEdit && (
            <Button
              type="border"
              action={() => {
                if(canEdit){
                  handleBtnsActions("callPhoneNumber")
                }
              }}
            >
              <GreenPhoneIcon />
            </Button>
          )}
          {data?.webSite && canEdit && (
            <Button
              type="border"
              action={() => {
                if(canEdit){
                  handleBtnsActions("website")
                }
              }}
            >
              <GreenWebIcon />
            </Button>
          )}
          {data?.companyEmail && canEdit && (
            <Button
              type="border"
              action={() => {
                if(canEdit){
                  handleBtnsActions("email")
                }
              }}
            >
              <GreenMailIcon />
            </Button>
          )}
        </div>
      ) : (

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
          {canEdit && (
           <Button

           action={() => {
             if(canEdit){
               setShowAddTags(true);
             }
           }}
         >
           <GrayTagIcon
             className={showAddTags && styles.activeBtn}
           />
         </Button> 
          )}
         {canEdit && (
           <Button

           action={() => {
             if(canEdit){
               setTypeLocation('location')
               setLocationState(true)
             }
           }}
         >
           <LocationParamIcon
             className={showAddTags && styles.activeBtn}
           />
         </Button>
         )}

        </div>
      )}
      {/* {typeContainer !== "popup" &&

        <SearchIconWithIcon>
          <>
            <FilterIcon1InExplore />
            <div onClick={() => searchInputRef.current.focus()}
              style={{ marginLeft: "7px" }}
              className={styles.searchIconsWrappers}
            >
              <img src={k} alt="kIcon" />
            </div>

          </>
        </SearchIconWithIcon>
      } */}



      <div style={{ pointerEvents: "auto" }}>

        <ItemNavigation items={type === "contact" ? contactItems : assetItems}
          typeContainer={typeContainer}
          father={father}
          financialInformation={data.financialInformation}
          setFinancialInformation={(value) => {
            setParameters({
              ...data,
              financialInformation: value,
            });
          }}
        />
      </div>

     {assetId && canDelete && <div className={styles.deleteAssetContainer} onClick={() => {
        handleDelete()
      }}>
        <DeleteButton
        /> {t('delete')}
      </div> }

      {
        typeContainer === "popup" &&
        <div className={styles.buttonsForSeeContainer}>
          {type === "contact" &&
            <button onClick={(e) => {
              e.stopPropagation();
              dispatch(clearDoc());

              handleGetOneContact(contactId);
            }} className={styles.buttonForSee} >

              <IconForSee /> {t('seeDocuments')} {`(${data.totalDocs})`}
            </button>
          }

        </div>
      }



      <div style={{ pointerEvents: "auto", position: "relative" }}>
        <div className={`${styles.expandableContainer} ${searchTerm.length > 0 && styles.searchOpen}`}>
          <ul>
            {parametersGlobals?.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())).map((parameter, index) => {
              return <li key={parameter.id} className={styles.parameterItem} style={{
                all: "unset",
                padding: "4px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>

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
          setSearchTerm={setSearchTerm}
          classNameIconRight={styles.searchContainerL}
          onClickIconRight={() => setIsFilterOpen(true)}
          placeholder={t("searchAutomations")}
          stylesComponent={{ padding: "0" }}
          slash={true}
        >


          {/* <>
            <FilterIcon1InExplore />
            <div onClick={() => searchInputRef.current.focus()}
              style={{ marginLeft: "7px" }}
              className={styles.searchIconsWrappers}
            >
              <img src={k} alt="kIcon" />
            </div>

          </> */}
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
          <SortableContext items={parameters?.filter(item => item.delete == false).map(p => p.id) || []} strategy={verticalListSortingStrategy}>
            <ul>
              {parameters?.filter((item) =>
                item.delete == false
              ).map((parameter, index) => (
                <SortableItem
                  tableId={assetTableId || contactTableId}
                  parameters={parameters?.filter(item => item.delete == false)}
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
                  data={data}
                  setCurrentLocalParameter={setCurrentLocalParameter}
                  canEdit={canEdit}
                  canDelete={canDelete}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>

        <div className={styles.parametersOpacityContainer} style={{ display: searchTerm.length > 0 ? "block" : "none" }}>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <SortableContext items={parameters?.filter(item => item.delete == false).map(p => p.id) || []} strategy={verticalListSortingStrategy}>
              <ul>
                {parameters?.filter((item) =>
                  item.delete == false
                ).map((parameter, index) => (
                  <SortableItem
                    tableId={assetTableId || contactTableId}
                    parameters={parameters?.filter(item => item.delete == false)}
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
                  />
                ))}
              </ul>
            </SortableContext>
          </DndContext>
        </div>
      </div>

      <div style={{ pointerEvents: "auto", display: "flex", gap: "10px" }}>
        <Button
          action={addCategory}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            padding: "8px 8px",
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
            padding: "8px 8px",
            width: "100%",
            fontSize: "10px"
          }}
        >
          {t("newParameterLinkeram")}
        </Button>
        {/* <Button
          type="white"
          headerStyle={{
            borderRadius: "4px",
            padding: "8px",
            width: "50px",
            fontSize: "10px"
          }}
        >
          <PencilEditIcon style={{ width: "12px", height: "12px" }} />
        </Button> */}
      </div>


      {
        !newContact && typeContainer !== "popup" && (assetTableId || contactTableId) && (
          <>
            <div className={styles.deleteContact} onClick={handleDelete}>
              <RedTrash className={styles.icon} /> {t("delete")} {text}
            </div>
            <QRCodeGenerator url={`https://facturagpt.com${location?.pathname}`} />
          </>

        )
      }

      {showDeleteTableModal !== null && (
        console.log("showDeleteTableModal", showDeleteTableModal),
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

    
    </div >

  );
};

export default ContactAssetNavigation;
