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
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownGray.svg";
import ItemNavigation from "../ItemNavigation/ItemNavigation";
import { ReactComponent as BillingDetailIcon } from "../../../assets/billingDetailIcon.svg";
import { ReactComponent as ParametersIcon } from "../../../assets/parametersIcon.svg";
import { ReactComponent as IconForSee } from "../../../assets/iconForSee.svg";
import { ReactComponent as FilterIcon1InExplore } from "../../../assets/filterIcon1InExplore.svg"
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
import { createVariable, getVariable, updateVariableTableData,getTableDataFiltered } from "../../../../../actions/user";
import ProfileModalTemplate from "../../ProfileModalTemplate/ProfileModalTemplate";
import DeleteButton from "../../DeleteButton/DeleteButton";
import { setCurrentTableNew } from "../../../../../slices/userSlices.js";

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
  complementaryRef,
  parameterAssetRef,
  contactId,
  setShowCreateParameterFromPopup,
  tableType,
  contactTableId,
  assetTableId,
  saveParameter,
  showPopupNewAsset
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
  const { tableView,currentTableNew } = useSelector(state => state.user)
  const { tables, tableDataMap } =
    useSelector((state) => state.user);
  const [showEye, setShowEye] = useState(false)
  const [showEyes, setShowEyes] = useState(false)

  const dispatch = useDispatch()

  const currentVariables = tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]?.variables

  // Limpiar el estado de arrastre grupal cuando termine el drag
  useEffect(() => {
    // console.log('entra en useEffect de activeId')
    if (!activeId) {
      // Agregar un pequeño delay para que se vea la reorganización
      const timer = setTimeout(() => {
        setDraggingGroupId(null);
      }, 300);
      
      return () => clearTimeout(timer);
    }
  }, [activeId]);

  // Manejador para el inicio del arrastre
  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active.id);
    
    // Solo procesar si ya estamos en modo subtítulos
    if (showSubtitlesOnly) {
      const activeObject = parameters.find((p) => p.id === active.id);
      if (activeObject && activeObject.code) {
        console.log('🔄 Iniciando arrastre grupal para:', activeObject.code);
      }
    }
  };

  // Manejador para el primer click en un subtítulo
  const handleSubtitleClick = (code) => {
    if (!showSubtitlesOnly) {
      setShowSubtitlesOnly(true);
      setDraggingGroupId(code);
      
      // Posicionar scroll en el grupo del subtítulo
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

  // Manejador para cancelar el modo subtítulos
  const handleCancelSubtitleMode = () => {
    setShowSubtitlesOnly(false);
    setDraggingGroupId(null);
    setActiveId(null);
  };

  const addParameterColumn = async (name, id, type) => {


    const now = new Date().toISOString();

   await dispatch(updateVariableTableData({tableId: assetTableId, mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id, data: {addParameter: {name: name, id: id, type: type}}}))

    await dispatch(getTableDataFiltered({tableId: assetTableId}))

    // if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {
    //   if (!(tableView?.tables?.[assetTableId]?.find(param => param.key == parameter))) {
    //     const index = tableView?.parametersTables?.[assetTableId]?.findIndex(param => param.id == id)
    //     dispatch(setCurrentTableNew([...currentTableNew, assetTableId]))

    //     const newParametersTables = tableView?.parametersTables?.[assetTableId]?.map((item, i) =>
    //       i === index ? { ...item, hidden: false } : item
    //     )
    //     // console.log('newParametersTables', newParametersTables)

    //     let newParameters = []
    //     newParametersTables?.forEach(parameter => {
    //       newParameters = [...newParameters, parameter]
    //     })

    //     // Separar objetos con code (subtítulos) y parámetros
    //     const codeObjects = newParameters.filter(item => item.code)
    //     const parameterObjects = newParameters.filter(item => !item.code)

    //     // Agrupar parámetros por category
    //     const groupedByCategory = {}
    //     parameterObjects.forEach(parameter => {
    //       if (parameter.category) {
    //         if (!groupedByCategory[parameter.category]) {
    //           groupedByCategory[parameter.category] = []
    //         }
    //         groupedByCategory[parameter.category].push(parameter)
    //       }
    //     })
    //     // console.log('useEffect de asset que se actualiza por parametros')
    //     // console.log('groupedByCategory', groupedByCategory)

    //     // Ordenar cada grupo por la regla de hidden
    //     Object.keys(groupedByCategory).forEach(category => {
    //       groupedByCategory[category].sort((a, b) => {
    //         const getPriority = (item) => {
    //           if (item.hasOwnProperty("hidden")) {
    //             return item.hidden ? 1 : 0;
    //           }
    //           return 2;
    //         };
    //         return getPriority(a) - getPriority(b);
    //       });
    //     });

    //     // console.log('groupedByCategory', groupedByCategory)
    //     // Construir el arreglo final: primero los objetos code, luego sus parámetros agrupados
    //     const finalArray = []
    //     codeObjects.forEach(codeObj => {
    //       finalArray.push(codeObj) // Agregar el objeto code
    //       if (groupedByCategory[codeObj.code]) {
    //         finalArray.push(...groupedByCategory[codeObj.code]) // Agregar sus parámetros
    //       }
    //     })

    //     // console.log('finalArray', finalArray)



    //     const reorderedColumns = reorderTableViewColumns(finalArray, [{
    //       label: parameter,
    //       key: parameter,
    //       createdAt: now,
    //       hidden: false,
    //       type: type,
    //       id: id
    //     },
    //     ...tableView?.tables?.[assetTableId]
    //     ]);

    //     // console.log('reorderedColumns', reorderedColumns)
    //     //aca
    //     await dispatch(createVariable({
    //       variableData: {
    //         category: "tableView",
    //         title: "tableView",
    //         type: "tableView",
    //         tables: {
    //           ...tableView?.tables,
    //           [assetTableId]: reorderedColumns
    //         },
    //         parametersTables: {
    //           ...tableView?.parametersTables,
    //           [assetTableId]: finalArray
    //         }
    //       }
    //     }))
    //   }
    // }
    // else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {
    //   if (!(tableView?.tables?.[contactTableId]?.find(param => param.key == parameter))) {
    //     const index = tableView?.parametersTables?.[contactTableId]?.findIndex(param => param.id == id)
    //     dispatch(setCurrentTableNew([...currentTableNew, contactTableId]))
    //     await dispatch(createVariable({
    //       variableData: {
    //         category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView?.tables, [contactTableId]: [{ label: parameter, key: parameter, createdAt: now, hidden: false, type: type },  ...tableView?.tables?.[contactTableId]] },
    //         parametersTables: {
    //           ...tableView?.parametersTables, [contactTableId]: tableView.parametersTables[contactTableId].map((item, i) =>
    //             i === index ? { ...item, hidden: false } : item
    //           )
    //         }
    //       }
    //     }))



    //   }
    //   else if (!(tableView?.contacts?.find(param => param.key == parameter))) {
    //     const index = tableView?.parametersContacts?.findIndex(param => param.id == id)

    //     await dispatch(createVariable({
    //       variableData: {
    //         category: "tableView", title: "tableView", type: "tableView", contacts: [{ label: parameter, key: parameter, createdAt: now, hidden: false }, ...tableView.contacts],
    //         parametersContacts: tableView.parametersContacts.map((item, i) =>
    //           i === index ? { ...item, hidden: false } : item
    //         )
    //       }
    //     }))
    //   }
    // }
    // await dispatch(getVariable({ type: 'tableView' }))

  }
//aca
const handleEditParameter = async (parameter, parameterName, parameterSubName, tableId) => {
  try {
    // Determinar si el parámetro tiene subName
    const hasSubName = parameter.hasOwnProperty('subName');
    
    // Preparar los datos actualizados
    const updatedParameter = {
      ...parameter,
      name: parameterName
    };
    
    // Solo agregar subName si el parámetro original lo tenía
    if (hasSubName) {
      updatedParameter.subName = parameterSubName;
    }
    
    // Buscar y actualizar en parametersTables
    if (tableView?.parametersTables?.[tableId]) {
      const updatedParametersTables = tableView.parametersTables[tableId].map(item => {
        if(item.hasOwnProperty("code")){
          if(item.id === parameter.id){
            return updatedParameter
          }else{
            return item
          }
        } else{
          if(item.id === parameter.id){
            return updatedParameter
          } else  return item
        }
      }
      );
      
      // Buscar y actualizar en tables
      if (tableView?.tables?.[tableId]) {
        const updatedTables = tableView.tables[tableId].map(item => {
          // Buscar por key que debe coincidir con el name original
          if (item.key === parameter.name) {
            return {
              ...item,
              key: parameterName,
              label: parameterName
            };
          }
          return item;
        });
        
        // Crear el objeto de actualización
        // const updateData = {
        //   category: "tableView",
        //   title: "tableView", 
        //   type: "tableView",
        //   parametersTables: {
        //     ...tableView.parametersTables,
        //     [tableId]: updatedParametersTables
        //   },
        //   tables: {
        //     ...tableView.tables,
        //     [tableId]: updatedTables
        //   }
        // };
        
        // Actualizar en la base de datos


        await dispatch(createVariable({
          variableData: {
            category: "tableView", 
            title: "tableView", 
            type: "tableView", 
            parametersTables: {
              ...tableView.parametersTables,
              [tableId]: updatedParametersTables
            },
            tables: {
              ...tableView.tables,
              [tableId]: updatedTables
            }
          }
        }))
        // await dispatch(createVariable({
        //   variableData: updateData
        // }));
        
        // Refrescar los datos
        await dispatch(getVariable({ type: 'tableView' }));
      }
    }
  } catch (error) {
    console.error('Error al editar el parámetro:', error);
  }
};


  const handleHidden = async (boolean, parameter) => {

    await dispatch(updateVariableTableData({tableId: assetTableId, mainId: tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]._id, data: {hidden: boolean, parameter: parameter}}))

    await dispatch(getTableDataFiltered({tableId: assetTableId}))

    // if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {

    //   if (assetTableId) {

    //     const index = tableView?.tables?.[assetTableId]?.findIndex(param => param.key === parameter.name)

    //     let newTable = [...tableView.tables?.[assetTableId]]
    //     newTable[index] = { ...newTable[index], hidden: boolean }

    //     const parameterIndex = tableView?.parametersTables[assetTableId]?.findIndex(param => param.id == parameter.id)

    //     if (index !== -1) {
    //       await dispatch(createVariable({
    //         variableData: {
    //           category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView.tables, [assetTableId]: [...newTable] },
    //           parametersTables: {
    //             ...tableView.parametersTables, [assetTableId]: tableView.parametersTables[assetTableId].map((item, i) =>
    //               i === parameterIndex ? { ...item, hidden: boolean } : item
    //             )
    //           }
    //         }
    //       }))
    //     }

    //   } else {

    //     const index = tableView?.assets.findIndex(param => param.key === parameter.name)

    //     let newAssets = [...tableView.assets]
    //     newAssets[index] = { ...newAssets[index], hidden: boolean }


    //     const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)

    //     if (index !== -1) {
    //       await dispatch(createVariable({
    //         variableData: {
    //           category: "tableView", title: "tableView", type: "tableView", assets: [...newAssets],
    //           parametersAssets: tableView.parametersAssets.map((item, i) =>
    //             i === parameterIndex ? { ...item, hidden: boolean } : item
    //           )
    //         }
    //       }))
    //     }
    //   }
    // }
    // else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {

    //   if (contactTableId) {

    //     const index = tableView?.tables?.[contactTableId].findIndex(param => param.key === parameter.name)

    //     let newTable = [...tableView.tables?.[contactTableId]]
    //     newTable[index] = { ...newTable[index], hidden: boolean }

    //     const parameterIndex = tableView?.parametersTables[contactTableId].findIndex(param => param.id == parameter.id)

    //     if (index !== -1) {
    //       await dispatch(createVariable({
    //         variableData: {
    //           category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView.tables, [contactTableId]: [...newTable] },
    //           parametersTables: {
    //             ...tableView.parametersTables, [contactTableId]: tableView.parametersTables[contactTableId].map((item, i) =>
    //               i === parameterIndex ? { ...item, hidden: boolean } : item
    //             )
    //           }
    //         }
    //       }))
    //     }

    //   } else {
    //     const index = tableView?.contacts.findIndex(param => param.key === parameter.name)

    //     let newContacts = [...tableView.contacts]
    //     newContacts[index] = { ...newContacts[index], hidden: boolean }

    //     const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)

    //     if (index !== -1) {
    //       await dispatch(createVariable({
    //         variableData: {
    //           category: "tableView", title: "tableView", type: "tableView", contacts: [...newContacts],
    //           parametersContacts: tableView.parametersContacts.map((item, i) =>
    //             i === parameterIndex ? { ...item, hidden: boolean } : item
    //           )
    //         }
    //       }))
    //     }
    //   }

    // }
    // await dispatch(getVariable({ type: 'tableView' }))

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
    { id: "complementaryAndSubstitute", label: t('complementaryAndSubstitute'), Icon: ComplementaryAndSubstitute, ref: complementaryRef },
    { id: "parameters", label: t('parameters'), Icon: ParametersIcon, ref: parameterAssetRef },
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

  // console.log('parameters', parameters)
  // console.log('assetTableId', assetTableId)

  useEffect(() => {
    // console.log('entra en el useEffect de assets que abre por showPopupNewAsset', parameters)

    // if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {

    //   if (assetTableId) {
    //     let newParameters = []
    //     tableView?.parametersTables?.[assetTableId]?.forEach(parameter => {
    //       newParameters = [...newParameters, parameter]
    //     })

    //     // Separar objetos con code (subtítulos) y parámetros
    //     const codeObjects = newParameters.filter(item => item.code)
    //     const parameterObjects = newParameters.filter(item => !item.code)

    //     // Agrupar parámetros por category
    //     const groupedByCategory = {}
    //     parameterObjects.forEach(parameter => {
    //       if (parameter.category) {
    //         if (!groupedByCategory[parameter.category]) {
    //           groupedByCategory[parameter.category] = []
    //         }
    //         groupedByCategory[parameter.category].push(parameter)
    //       }
    //     })
    //     // console.log('entra en el useEffect de assets que abre por showPopupNewAsset')
    //     // console.log('showPopupNewAsset', showPopupNewAsset)
    //     // console.log('groupedByCategory', groupedByCategory)

    //     // Ordenar cada grupo por la regla de hidden
    //     Object.keys(groupedByCategory).forEach(category => {
    //       groupedByCategory[category].sort((a, b) => {
    //         const getPriority = (item) => {
    //           if (item.hasOwnProperty("hidden")) {
    //             return item.hidden ? 1 : 0;
    //           }
    //           return 2;
    //         };
    //         return getPriority(a) - getPriority(b);
    //       });
    //     });

    //     // console.log('groupedByCategory', groupedByCategory)
    //     // Construir el arreglo final: primero los objetos code, luego sus parámetros agrupados
    //     const finalArray = []
    //     codeObjects.forEach(codeObj => {
    //       finalArray.push(codeObj) // Agregar el objeto code
    //       if (groupedByCategory[codeObj.code]) {
    //         finalArray.push(...groupedByCategory[codeObj.code]) // Agregar sus parámetros
    //       }
    //     })

    //     // console.log('finalArray', finalArray)

    //     setParameters((prev) => ({
    //       ...prev,
    //       parameters: finalArray
    //     }));
    //   } 

    // }
    // else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {
    //   if (contactTableId) {
    //     let newParameters = []
    //     tableView?.parametersTables?.[contactTableId]?.forEach(parameter => {
    //       newParameters = [...newParameters, parameter]
    //     })

    //     // Separar objetos con code (subtítulos) y parámetros
    //     const codeObjects = newParameters.filter(item => item.code)
    //     const parameterObjects = newParameters.filter(item => !item.code)

    //     // Agrupar parámetros por category
    //     const groupedByCategory = {}
    //     parameterObjects.forEach(parameter => {
    //       if (parameter.category) {
    //         if (!groupedByCategory[parameter.category]) {
    //           groupedByCategory[parameter.category] = []
    //         }
    //         groupedByCategory[parameter.category].push(parameter)
    //       }
    //     })

    //     // Ordenar cada grupo por la regla de hidden
    //     Object.keys(groupedByCategory).forEach(category => {
    //       groupedByCategory[category].sort((a, b) => {
    //         const getPriority = (item) => {
    //           if (item.hasOwnProperty("hidden")) {
    //             return item.hidden ? 1 : 0;
    //           }
    //           return 2;
    //         };
    //         return getPriority(a) - getPriority(b);
    //       });
    //     });

    //     // Construir el arreglo final: primero los objetos code, luego sus parámetros agrupados
    //     const finalArray = []
    //     codeObjects.forEach(codeObj => {
    //       finalArray.push(codeObj) // Agregar el objeto code
    //       if (groupedByCategory[codeObj.code]) {
    //         finalArray.push(...groupedByCategory[codeObj.code]) // Agregar sus parámetros
    //       }
    //     })

    //     setParameters((prev) => ({
    //       ...prev,
    //       parameters: finalArray
    //     }));
    //   } 
    // }

  },
    [
      tableView?.parametersContacts,
      tableView?.parametersAssets,
      tableView?.parametersTables, 
      contactTableId,
      assetTableId,
      tableType,
      location.pathname,
      showPopupNewAsset
    ]);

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
    // discount: {
    //   title: t("discountTitle"),
    //   description: t("discountDescription"),
    //   icon: <DiscountIcon />,
    //   type: t("discountType"),
    // },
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

  // useEffect(() => {
  //   console.log('assetTableId', assetTableId)
  //   console.log('tableDataMap', tableDataMap)
  //   console.log('parameters', parameters)
  //   if(parameters?.length == 0 && assetTableId){
  //     const table = tableDataMap[assetTableId].filter(tab => tab?.hasOwnProperty("main"))[0]
  //     console.log('table', table)
  //     setParameters((prev) => ({
  //       ...prev,
  //       parameters: table?.variables
  //     }))
  //   }
  // }, [])

  useEffect(() => {
    // console.log('assetTableId', assetTableId)
    // console.log('tableDataMap', tableDataMap)
    // console.log('parameters', parameters)
    // console.log('entra en el useEffect de parameters')
    if(parameters?.length == 0 && assetTableId){
      const table = tableDataMap[assetTableId]?.filter(tab => tab?.hasOwnProperty("main"))[0]
      // console.log('table', table)
      // console.log('table?.variables', table?.variables)
      setParameters((prev) => ({
        ...prev,
        parameters: table?.variables
      }))
    }
  }, [parameters])

  useEffect(() => {
    if(currentVariables?.length > 0){
      setParameters((prev) => ({
        ...prev,
        parameters: currentVariables
      }))
    }
  }, [ currentVariables ])

  useEffect(() => {
    //  console.log('entra en useEffect de assets tableView',parameters)
    // if (location?.pathname?.split("/")?.find(path => path === "assets") || tableType == "assets") {
    //   if (tableView?.title === "tableView") {
    //     if (tableView?.parametersTables?.[assetTableId]?.length == 0 || tableView?.parametersTables?.[assetTableId] === undefined) {

    //       // console.log('entra en useEffect de assets cuando no hay parametros')
    //       // const defaultParameters =  tableView.tables?.[assetTableId]?.map(column => {return {
    //       //   name: column.label, delete: false, noDelete: true, hidden: false, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type:column.type
    //       //   }})
    //       const fnContacts = async () => {
    //         console.log('entra en fnContacts')
    //         await dispatch(createVariable({
    //           variableData: {
    //             category: "tableView", title: "tableView", type: "tableView", parametersTables:
    //             {
    //               ...tableView.parametersTables, [assetTableId]:
    //               [
    //                 { name: "Identificación del activo", code: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36)},

    //                 { name: "AssetName",subName:"Nombre", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "Category",subName:"Categoría", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "Lorem Ipsum...",subName:"Descripción", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
    //                 { name: "5f4sa95df1ae9f1a9d1sf",subName:"#Código de referencia", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "textBox" },
    //                 { name: "ContactName",subName:"Provedor", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "location",subName:"Ubicación", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "Contactos",subName:"Tabla", category: "assetIdentificate", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },


    //                 { name: "Información financiera", code: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },

    //                 { name: "Compra", subName: "Tipo", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "Tipo de gasto", subName: "Categoría", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "00,00 EUR", subName: "Base de importe", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "Impuesto", subName: "Impuesto", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
    //                 { name: "Retención", subName: "Retención", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "percentage" },
    //                 { name: "00,00 EUR", subName: "Costo de producción/adquisición", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "00,00 EUR", subName: "Recomended retail price (RRP)", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },
    //                 { name: "00,00 EUR", subName: "Suplemento", category: "financialInformation", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "amount" },


    //                 { name: "Insumo", code: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), },
    //                 { name: "Texto", subName: "Valor", category: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
    //                 { name: "Texto", subName: "valor", category: "input", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },


    //                 { name: "Suplentes y sustitutos", code: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36)},
    //                 { name: "Texto", subName: "Valor", category: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
    //                 { name: "Texto", subName: "valor", category: "substitutes", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

    //                 { name: "Variantes", code: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
    //                 { name: "Texto", subName: "Valor", category: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },
    //                 { name: "Texto", subName: "valor", category: "variants", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "asset" },

    //                 { name: "Nueva categoría", code: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
    //                 { name: "Texto", subName: "Valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "phone" },
    //                 { name: "Texto", subName: "valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "url" },
    //                 { name: "Texto", subName: "Valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "chronometer" },
    //                 { name: "Texto", subName: "valor", category: "newCategory", delete: false, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type: "location" },




    //               ]
    //             }
    //           }
    //         }))

    //         await dispatch(getVariable({ type: 'tableView' }))
    //       }
    //       fnContacts()

    //     }
    //   }

    // } else if (location?.pathname?.split("/")?.find(path => path === "contacts") || tableType == "contacts") {
    //   if (tableView?.title === "tableView") {
    //     if (tableView?.parametersTables?.[contactTableId]?.length == 0 || tableView?.parametersTables?.[contactTableId] === undefined) {
    //     //  const defaultParameters =  tableView.tables?.[cont actTableId]?.map(column => {return {
    //     //   name: column.label, delete: false, noDelete: true, hidden: false, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36), type:column.type
    //     //   }})

    //       // console.log('entra en useEffect de contacts')
    //       const fnContacts = async () => {
    //         await dispatch(createVariable({
    //           variableData: {
    //             category: "tableView", title: "tableView", type: "tableView", parametersTables:
    //             {
    //               ...tableView.parametersTables, [contactTableId]: 
    //                 [
    //                   { name: "Dirección", category: true, delete: true, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
    //                   { name: "Teléfono", category: true, delete: true, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
    //                   { name: "Localidad", category: true, delete: true, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
    //                   { name: "País", category: true, delete: true, noDelete: true, value: "", title: "", id: Date.now().toString(36) + Math.random().toString(36) },
    //                 ]
    //             }
    //           }
    //         }))

    //         await dispatch(getVariable({ type: 'tableView' }))
    //       }
    //       fnContacts()

    //     }
    //   }
    // }
  }, [tableView]);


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

  useEffect(() => {
    // console.log('entra en el useEffect de assets que se actualiza por parametros',parameters)
    // No ejecutar este useEffect si estamos en modo subtítulos para evitar que sobrescriba el estado local
    // if (showSubtitlesOnly) {
    //   return;
    // }

    // if (location?.pathname?.split("/")?.find(path => path === "assets") || tableType == "assets") {
    //   if (assetTableId) {

    //     // console.log('esto es tableView?.parametersTables?.[assetTableId]', tableView?.parametersTables?.[assetTableId])
    //     // console.log('esto es parameters', parameters)

    //     const isOrderValid = validateParametersOrder(parameters, tableView?.parametersTables?.[assetTableId]);
    //     // console.log('isOrderValid', isOrderValid)
    //     if ((tableView?.parametersTables?.[assetTableId]?.length > 0 && parameters?.length !== tableView?.parametersTables?.[assetTableId]?.length)
    //        || (tableView?.parametersTables?.[assetTableId]?.length > 0 && !isOrderValid)) {



    //       let newParameters = []
    //       tableView?.parametersTables?.[assetTableId]?.forEach(parameter => {
    //         newParameters = [...newParameters, parameter]
    //       })
  
    //       // Separar objetos con code (subtítulos) y parámetros
    //       const codeObjects = newParameters.filter(item => item.code)
    //       const parameterObjects = newParameters.filter(item => !item.code)
  
    //       // Agrupar parámetros por category
    //       const groupedByCategory = {}
    //       parameterObjects.forEach(parameter => {
    //         if (parameter.category) {
    //           if (!groupedByCategory[parameter.category]) {
    //             groupedByCategory[parameter.category] = []
    //           }
    //           groupedByCategory[parameter.category].push(parameter)
    //         }
    //       })
    //       // console.log('useEffect de asset que se actualiza por parametros')
    //       // console.log('groupedByCategory', groupedByCategory)
  
    //       // Ordenar cada grupo por la regla de hidden
    //       Object.keys(groupedByCategory).forEach(category => {
    //         groupedByCategory[category].sort((a, b) => {
    //           const getPriority = (item) => {
    //             if (item.hasOwnProperty("hidden")) {
    //               return item.hidden ? 1 : 0;
    //             }
    //             return 2;
    //           };
    //           return getPriority(a) - getPriority(b);
    //         });
    //       });
  
    //       // console.log('groupedByCategory', groupedByCategory)
    //       // Construir el arreglo final: primero los objetos code, luego sus parámetros agrupados
    //       const finalArray = []
    //       codeObjects.forEach(codeObj => {
    //         finalArray.push(codeObj) // Agregar el objeto code
    //         if (groupedByCategory[codeObj.code]) {
    //           finalArray.push(...groupedByCategory[codeObj.code]) // Agregar sus parámetros
    //         }
    //       })
  
    //       // console.log('finalArray', finalArray)
  
    //       setParameters((prev) => ({
    //         ...prev,
    //         parameters: finalArray
    //       }));

    //     }
    //   }

    // } else if (location?.pathname?.split("/")?.find(path => path === "contacts") || tableType == "contacts") {
    //   if (contactTableId) {
    //     if (tableView?.parametersTables?.[contactTableId]?.length > 0 && parameters?.length !== tableView?.parametersTables?.[contactTableId]?.length) {

    //       let newParameters = []
    //       tableView?.parametersTables?.[contactTableId]?.forEach(parameter => {
    //         newParameters = [...newParameters, parameter]
    //       })

    //       const ordenado = newParameters.sort((a, b) => {
    //         const getPriority = (item) => {
    //           if (item.hasOwnProperty("hidden")) {
    //             return item.hidden ? 1 : 0;
    //           }
    //           return 2;
    //         };


    //         return getPriority(a) - getPriority(b);
    //       });

    //       setParameters((prev) => ({
    //         ...prev,
    //         parameters: ordenado
    //       }));

    //     }
    //   }
    // }

  }, [parameters, showSubtitlesOnly]);

  const [searchTerm, setSearchTerm] = useState("");

  const searchInputRef = useRef(null);



  useFocusShortcut(searchInputRef, "/");

  const sensors = useSensors(useSensor(PointerSensor));

  const filteredParameters = parameters?.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) && item.delete == false
  );
//aca
const reorderTableViewColumns = (newParameters, tableViewTables) => {
  if (!newParameters || !tableViewTables) return [];
  
  // Filtrar solo los parámetros que no están ocultos
  const visibleParameters = newParameters.filter(param => !param.hidden);
  // console.log('visibleParameters', visibleParameters)
  // Crear un Map para acceso rápido por nombre
  const tableViewMap = new Map();
  tableViewTables.forEach(col => {
    tableViewMap.set(col.id, col);
  });
  
  // Array para los elementos reordenados
  const reorderedColumns = [];
  
  // Primero agregar los parámetros visibles en el orden que aparecen en newParameters
  visibleParameters.forEach(param => {
    if (tableViewMap.has(param.id)) {
      reorderedColumns.push(tableViewMap.get(param.id));
      tableViewMap.delete(param.id); // Remover para no duplicar
    }
  });
  
  // Luego agregar al final todos los que no estaban en newParameters
  tableViewMap.forEach(col => {
    reorderedColumns.push(col);
  });
  
  return reorderedColumns;
};

      const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) { setActiveId(null); return; }
    console.log('active', active)
    console.log('over', over)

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
      // Cambiar la categoría del objeto activo para que coincida con la nueva posición
      activeObject = {...activeObject, category: newCategory};
    }

    
    const oldIndex = parameters.findIndex((p) => p.id === active.id);
    const newIndex = parameters.findIndex((p) => p.id === over.id);

    console.log('oldIndex', oldIndex)
    console.log('newIndex', newIndex)
    
    if (oldIndex === newIndex) return;
    
    // Caso 1: Drag de un parámetro normal (sin code)
    if (!activeObject.code) {
      // Crear una copia del objeto activo con la nueva categoría si se cambió
      let updatedActiveObject = { ...activeObject };
      if (newCategory) {
        updatedActiveObject = { ...activeObject, category: newCategory };
      }
      
      // Crear un nuevo array con el objeto actualizado
      const updatedParameters = parameters.map(param => 
        param.id === activeObject.id ? updatedActiveObject : param
      );
      let newParameters = []
      if (activeObject.hasOwnProperty("category") && overObject.hasOwnProperty("code")) {
        // Encontrar la posición del objeto code
        const codeIndex = updatedParameters.findIndex(p => p.id === overObject.id);
        // Encontrar todos los parámetros de esa categoría
        const categoryParams = updatedParameters.filter(p => p.category === overObject.code);
        // La posición final debe ser después del último parámetro de la categoría
        const finalPosition = codeIndex + categoryParams.length;
        
        // Aplicar el reordenamiento con la posición forzada
         newParameters = arrayMove(updatedParameters, oldIndex, finalPosition);

        setParameters((prev) => ({
          ...prev,
          parameters: newParameters
        }));
      } else {
        // Comportamiento normal con arrayMove
         newParameters = arrayMove(updatedParameters, oldIndex, newIndex);
        
        setParameters((prev) => ({
          ...prev,
          parameters: newParameters
        }));
      }
      


      // // Aplicar el reordenamiento
      // const newParameters = arrayMove(updatedParameters, oldIndex, newIndex);
      
      // setParameters((prev) => ({
      //   ...prev,
      //   parameters: newParameters
      // }));
      
      // Actualizar en la base de datos
      if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {
        if (assetTableId) {
          const reorderedTableColumns = [];
          const tableColumnsMap = new Map();
          tableView.tables[assetTableId].forEach(col => {
            tableColumnsMap.set(col.label, col);
          });
          //aca
          newParameters.forEach(param => {
            if (tableColumnsMap.has(param.name)) {
              reorderedTableColumns.push(tableColumnsMap.get(param.name));
            }
          });

          const reorderedColumns = reorderTableViewColumns(newParameters, tableView.tables[assetTableId]);


          const fn = async () => {
            await dispatch(createVariable({
              variableData: {
                category: "tableView", title: "tableView",
                type: "tableView",
                parametersTables: { ...tableView.parametersTables, [assetTableId]: newParameters },
                tables:{...tableView.tables, [assetTableId]:reorderedColumns}
              }
            }));
            dispatch(getVariable({ type: 'tableView' }))
          }
          fn()
        }
      } else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {
        if (contactTableId) {
          const reorderedTableColumns = [];
          const tableColumnsMap = new Map();
          tableView.tables[contactTableId].forEach(col => {
            tableColumnsMap.set(col.label, col);
          });

          newParameters.forEach(param => {
            if (tableColumnsMap.has(param.name)) {
              reorderedTableColumns.push(tableColumnsMap.get(param.name));
            }
          });

          const fn = async () => {
            await dispatch(createVariable({
              variableData: {
                category: "tableView", title: "tableView",
                type: "tableView",
                parametersTables: { ...tableView.parametersTables, [contactTableId]: newParameters },
                tables:{...tableView.tables, [contactTableId]:reorderedTableColumns}
              }
            }));
            dispatch(getVariable({ type: 'tableView' }))
          }
          fn()
        }
      }
      // Si la vista de subtítulos está activa, cerrarla después de reordenar
      if (showSubtitlesOnly) {
        handleCancelSubtitleMode();
      }
      return;
    }
    
    // Caso 2: Drag de un subtítulo (con code) - lógica especial para agrupación
    if (activeObject.code) {
      // Usar arrayMove para el reordenamiento básico
      const reorderedArray = arrayMove(parameters, oldIndex, newIndex);
      
      // Ahora reorganizar para mantener los parámetros agrupados con su subtítulo
      const finalArray = [];
      const processedSubtitles = new Set();
      
      for (let i = 0; i < reorderedArray.length; i++) {
        const item = reorderedArray[i];
        
        if (item.code && !processedSubtitles.has(item.code)) {
          // Agregar el subtítulo
          finalArray.push(item);
          processedSubtitles.add(item.code);
          
          // Agregar todos los parámetros asociados
          const associatedParameters = reorderedArray.filter(p => p.category === item.code);
          finalArray.push(...associatedParameters);
        } else if (!item.code && !item.category) {
          // Elementos sin categoría van al final
          finalArray.push(item);
        }
      }
      
      setParameters((prev) => ({
        ...prev,
        parameters: finalArray
      }))
      
      // Actualizar en la base de datos
      if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {
        if (assetTableId) {
          const reorderedTableColumns = [];
          const tableColumnsMap = new Map();
          tableView.tables[assetTableId].forEach(col => {
            tableColumnsMap.set(col.label, col);
          });

          finalArray.forEach(param => {
            if (tableColumnsMap.has(param.name)) {
              reorderedTableColumns.push(tableColumnsMap.get(param.name));
            }
          });

          const reorderedColumns = reorderTableViewColumns(finalArray, tableView.tables[assetTableId]);

          const fn = async () => {
            await dispatch(createVariable({
              variableData: {
                category: "tableView", title: "tableView",
                type: "tableView",
                parametersTables: { ...tableView.parametersTables, [assetTableId]: finalArray },
                tables:{...tableView.tables, [assetTableId]:reorderedColumns}
              }
            }));
            dispatch(getVariable({ type: 'tableView' }))
          }
          fn()
        }
      } else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {
        if (contactTableId) {
          const reorderedTableColumns = [];
          const tableColumnsMap = new Map();
          tableView.tables[contactTableId].forEach(col => {
            tableColumnsMap.set(col.label, col);
          });

          finalArray.forEach(param => {
            if (tableColumnsMap.has(param.name)) {
              reorderedTableColumns.push(tableColumnsMap.get(param.name));
            }
          });

          const fn = async () => {
            await dispatch(createVariable({
              variableData: {
                category: "tableView", title: "tableView",
                type: "tableView",
                parametersTables: { ...tableView.parametersTables, [contactTableId]: finalArray },
                tables:{...tableView.tables, [contactTableId]:reorderedTableColumns}
              }
            }));
            dispatch(getVariable({ type: 'tableView' }))
          }
          fn()
        }
      }
    }
     else {
      // Comportamiento normal para parámetros individuales
      if (active.id !== over.id) {
        const oldIndex = parameters.findIndex((p) => p.id === active.id);
        const newIndex = parameters.findIndex((p) => p.id === over.id);

        const reordered = arrayMove(parameters, oldIndex, newIndex);
        setParameters((prev) => ({
          ...prev,
          parameters: reordered
        }));

        // Lógica existente para actualizar en la base de datos...
        if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {
          if (assetTableId) {
            const reorderedTableColumns = [];
            const tableColumnsMap = new Map();
            tableView.tables[assetTableId].forEach(col => {
              tableColumnsMap.set(col.label, col);
            });

            reordered.forEach(param => {
              if (tableColumnsMap.has(param.name)) {
                reorderedTableColumns.push(tableColumnsMap.get(param.name));
              }
            });

            const fn = async () => {
              await dispatch(createVariable({
                variableData: {
                  category: "tableView", title: "tableView",
                  type: "tableView",
                  parametersTables: { ...tableView.parametersTables, [assetTableId]: reordered },
                }
              }));
              dispatch(getVariable({ type: 'tableView' }))
            }
            fn()
          }
        } else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {
          if (contactTableId) {
            const reorderedTableColumns = [];
            const tableColumnsMap = new Map();
            tableView.tables[contactTableId].forEach(col => {
              tableColumnsMap.set(col.label, col);
            });

            reordered.forEach(param => {
              if (tableColumnsMap.has(param.name)) {
                reorderedTableColumns.push(tableColumnsMap.get(param.name));
              }
            });

            const fn = async () => {
              await dispatch(createVariable({
                variableData: {
                  category: "tableView", title: "tableView",
                  type: "tableView",
                  parametersTables: { ...tableView.parametersTables, [contactTableId]: reordered },
                  tables:{...tableView.tables, [contactTableId]:reorderedTableColumns}
                }
              }));
              dispatch(getVariable({ type: 'tableView' }))
            }
            fn()
          }
        }
      }
    }

    // Cerrar vista de subtítulos si estaba activa
    if (showSubtitlesOnly) {
      handleCancelSubtitleMode();
    }

    // Finalizar drag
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

  // console.log('esto es contactTableId',contactTableId)


  const deleteParameter = async (parameter) => {
    if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {

      if (assetTableId) {

        if (tableView?.tables?.[assetTableId]?.find(param => param.key == parameter.name)) {
          const newContacts = tableView.tables?.[assetTableId].filter(param => param.key !== parameter.name)
          const parameterIndex = tableView?.parametersTables?.[assetTableId].findIndex(param => param.id == parameter.id)

          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView.tables, [assetTableId]: [...newContacts] },
              parametersTables: {
                ...tableView.parametersTables, [assetTableId]: tableView.parametersTables[assetTableId].map((item, i) =>
                  i === parameterIndex
                    ? (() => {
                      const { hidden, ...rest } = item;
                      return { ...rest, delete: true };
                    })()
                    : item
                )
              }
            }
          }))
        } else {
          const parameterIndex = tableView?.parametersTables?.[assetTableId].findIndex(param => param.id == parameter.id)
          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView",
              parametersTables: {
                ...tableView.parametersTables, [assetTableId]: tableView.parametersTables[assetTableId].map((item, i) =>
                  i === parameterIndex
                    ? (() => {
                      const { hidden, ...rest } = item;
                      return { ...rest, delete: true };
                    })()
                    : item
                )
              }
            }
          }))
        }

      } else {

        if (tableView?.assets?.find(param => param.key == parameter.name)) {
          const newAssets = tableView.contacts.filter(param => param.key !== parameter.name)
          const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)

          await dispatch(createVariable({
            variableData: {
              category: "tableView",
              title: "tableView",
              type: "tableView",
              assets: [...newAssets],
              parametersAssets: tableView.parametersAssets.map((item, i) =>
                i === parameterIndex
                  ? (() => {
                    const { hidden, ...rest } = item;
                    return { ...rest, delete: true };
                  })()
                  : item
              )
            }
          }));
        } else {
          const parameterIndex = tableView?.parametersAssets.findIndex(param => param.id == parameter.id)

          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView",
              parametersAssets: tableView.parametersAssets.map((item, i) =>
                i === parameterIndex
                  ? (() => {
                    const { hidden, ...rest } = item;
                    return { ...rest, delete: true };
                  })()
                  : item
              )
            }
          }))
        }
      }
    }
    else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {
      if (contactTableId) {

        if (tableView?.tables?.[contactTableId]?.find(param => param.key == parameter.name)) {
          const newContacts = tableView.tables?.[contactTableId].filter(param => param.key !== parameter.name)
          const parameterIndex = tableView?.parametersTables?.[contactTableId].findIndex(param => param.id == parameter.id)

          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView.tables, [contactTableId]: [...newContacts] },
              parametersTables: {
                ...tableView.parametersTables, [contactTableId]: tableView.parametersTables[contactTableId].map((item, i) =>
                  i === parameterIndex
                    ? (() => {
                      const { hidden, ...rest } = item;
                      return { ...rest, delete: true };
                    })()
                    : item
                )
              }
            }
          }))
        } else {
          const parameterIndex = tableView?.parametersTables?.[contactTableId].findIndex(param => param.id == parameter.id)
          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView",
              parametersTables: {
                ...tableView.parametersTables, [contactTableId]: tableView.parametersTables[contactTableId].map((item, i) =>
                  i === parameterIndex
                    ? (() => {
                      const { hidden, ...rest } = item;
                      return { ...rest, delete: true };
                    })()
                    : item
                )
              }
            }
          }))
        }

      } else {


        if (tableView?.contacts?.find(param => param.key == parameter.name)) {
          const newContacts = tableView.contacts.filter(param => param.key !== parameter.name)
          const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)

          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView", contacts: [...newContacts],
              parametersContacts: tableView.parametersContacts.map((item, i) =>
                i === parameterIndex
                  ? (() => {
                    const { hidden, ...rest } = item;
                    return { ...rest, delete: true };
                  })()
                  : item
              )
            }
          }))
        } else {
          const parameterIndex = tableView?.parametersContacts.findIndex(param => param.id == parameter.id)
          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView",
              parametersContacts: tableView.parametersContacts.map((item, i) =>
                i === parameterIndex
                  ? (() => {
                    const { hidden, ...rest } = item;
                    return { ...rest, delete: true };
                  })()
                  : item
              )
            }
          }))
        }
      }

    }

    await dispatch(getVariable({ type: 'tableView' }))
  }


  const addParameterVisibleList = async (parameter) => {

    if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {
      if (assetTableId) {




   // Verificar si el parámetro tiene code
   if (parameter.hasOwnProperty('code')) {
    // Caso 1: El parámetro tiene code
    // Buscar el parámetro en la posición actual y removerlo
    const currentParameters = tableView?.parametersTables?.[assetTableId] || [];
    const parameterIndex = currentParameters.findIndex(param => param.id === parameter.id);
    
    if (parameterIndex !== -1) {
      // Remover el parámetro de su posición actual
      const parametersWithoutCurrent = currentParameters.filter(param => param.id !== parameter.id);
      
      // Buscar parámetros que tengan este code como category
      const parametersWithThisCategory = currentParameters.filter(param => 
        param.category === parameter.code
      );
      
      // Crear el nuevo array: primero el code, luego sus parámetros
      const newParameters = [
        { ...parameter, delete: false }, // El parámetro code va primero
        ...parametersWithThisCategory.filter(param => param.id !== parameter.id) // Sus parámetros asociados
      ];
      
      // Agregar el resto de parámetros que no están relacionados
      parametersWithoutCurrent.forEach(param => {
        if (param.category !== parameter.code && !param.hasOwnProperty('code')) {
          newParameters.push(param);
        }
      });
      
      // Agregar otros objetos code que no sean el actual
      currentParameters.forEach(param => {
        if (param.hasOwnProperty('code') && param.code !== parameter.code) {
          newParameters.push(param);
          
          // Agregar sus parámetros asociados
          const associatedParams = currentParameters.filter(p => 
            p.category === param.code && p.id !== parameter.id
          );
          newParameters.push(...associatedParams);
        }
      });
      
      await dispatch(createVariable({
        variableData: {
          category: "tableView", 
          title: "tableView", 
          type: "tableView",
          parametersTables: {
            ...tableView.parametersTables, 
            [assetTableId]: newParameters
          }
        }
      }));
    }
  } else {
    // Caso 2: El parámetro NO tiene code
    // Buscar el objeto que tiene como code el category del parameter
    const codeObject = tableView?.parametersTables?.[assetTableId]?.find(param => 
      param.code === parameter.category
    );
    
    if (codeObject && !codeObject.delete) {
      // El objeto code está activo, seguir la vía actual
      const parameterIndex = tableView?.parametersTables?.[assetTableId].findIndex(param => param.id === parameter.id);
      
      await dispatch(createVariable({
        variableData: {
          category: "tableView", 
          title: "tableView", 
          type: "tableView",
          parametersTables: {
            ...tableView.parametersTables, 
            [assetTableId]: tableView?.parametersTables[assetTableId].map((item, i) =>
              i === parameterIndex ? { ...item, delete: false } : item
            )
          }
        }
      }));
    } else {
      // El objeto code está eliminado, buscar el primer objeto con code activo
      const firstActiveCodeObject = tableView?.parametersTables?.[assetTableId]?.find(param => 
        param.hasOwnProperty('code') && !param.delete
      );
      
      if (firstActiveCodeObject) {
        // Remover el parámetro de su posición actual
        const currentParameters = tableView?.parametersTables?.[assetTableId]?.filter(param => param.id !== parameter.id) || [];
        
        // Crear nuevo array reorganizado
        const newParameters = [];
        const firstCodeIndex = currentParameters.findIndex(param => param.id === firstActiveCodeObject.id);
        
        currentParameters.forEach((param, index) => {
          if (index === firstCodeIndex) {
            // Agregar el objeto code
            newParameters.push(param);
            
            // Inmediatamente después, agregar el parámetro que se está activando
            newParameters.push({ ...parameter, delete: false, category: firstActiveCodeObject.code });
            
            // Luego agregar los parámetros asociados a este code
            const associatedParams = currentParameters.filter(p => 
              p.category === firstActiveCodeObject.code && p.id !== firstActiveCodeObject.id
            );
            newParameters.push(...associatedParams);
          } else if (param.category !== firstActiveCodeObject.code || param.hasOwnProperty('code')) {
            // Solo agregar si no es uno de los parámetros que ya movimos o si es un objeto code
            if (!newParameters.includes(param)) {
              newParameters.push(param);
            }
          }
        });
        
        await dispatch(createVariable({
          variableData: {
            category: "tableView", 
            title: "tableView", 
            type: "tableView",
            parametersTables: {
              ...tableView.parametersTables, 
              [assetTableId]: newParameters
            }
          }
        }));
      }
    }
  }














        // const parameterIndex = tableView?.parametersTables?.[assetTableId].findIndex(param => param.id == parameter.id)



        // await dispatch(createVariable({
        //   variableData: {
        //     category: "tableView", title: "tableView", type: "tableView",
        //     parametersTables: {
        //       ...tableView.parametersTables, [assetTableId]: tableView?.parametersTables[assetTableId].map((item, i) =>
        //         i === parameterIndex ? { ...item, delete: false } : item
        //       )
        //     }
        //   }
        // }))

      } 
    }
    else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {

      if (contactTableId) {
        const parameterIndex = tableView?.parametersTables?.[contactTableId].findIndex(param => param.id == parameter.id)

        await dispatch(createVariable({
          variableData: {
            category: "tableView", title: "tableView", type: "tableView",
            parametersTables: {
              ...tableView.parametersTables, [contactTableId]: tableView?.parametersTables[contactTableId].map((item, i) =>
                i === parameterIndex ? { ...item, delete: false } : item
              )
            }
          }
        }))

      } 
    }
    await dispatch(getVariable({ type: 'tableView' }))
  }

  const handleGetOneContact = async (contactId) => {
    try {
      navigate(`/admin/docs/${contactId}`);
    } catch (error) {
      console.error("Error al obtener el contacte:", error);
    }
  };


  const deleteParameterDB = async (parameter) => {


    if (location?.pathname?.split("/")?.find(path => path == "assets") || tableType == "assets") {

      if (assetTableId) {
        let newTable = tableView?.tables?.[assetTableId]

        if (tableView?.tables?.[assetTableId]?.find(param => param.key == parameter.name)) {
          newTable = tableView.tables?.[assetTableId].filter(param => param.key !== parameter.name)
          // const newParameters = tableView?.parametersTables[assetTableId].filter(param => param.id != parameter.id)

          // await dispatch(createVariable({
          //   variableData: {
          //     category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView.tables, [assetTableId]: [...newContacts] },
          //     parametersTables: { ...tableView.parametersTables, [assetTableId]: newParameters }
          //   }
          // }))
        } 

          if (parameter.hasOwnProperty('code')) {
            // Buscar parámetros que tengan este code como category
            const parametersWithThisCategory = tableView?.parametersTables[assetTableId].filter(param => 
              param.category === parameter.code
            );
            
            if (parametersWithThisCategory.length > 0) {
              // Encontrar el primer objeto con code en el array
              const firstCodeObject = tableView?.parametersTables[assetTableId].filter(param => param.id != parameter.id).find(param => 
                param.hasOwnProperty('code')
              );
              
              if (firstCodeObject && firstCodeObject.code !== parameter.code) {
                // Cambiar la category de estos parámetros al primer code disponible
                const updatedParameters = tableView?.parametersTables[assetTableId].map(param => {
                  if (param.category === parameter.code) {
                    return { ...param, category: firstCodeObject.code };
                  }
                  return param;
                });
                
                // Filtrar el parámetro que se está borrando
                const newParameters = updatedParameters.filter(param => param.id != parameter.id);

                // Reorganizar el array para que los parámetros se ubiquen debajo del firstCodeObject
                  const reorganizedParameters = [];
                  const firstCodeObjectIndex = newParameters.findIndex(param => param.id === firstCodeObject.id);

                  newParameters.forEach((param, index) => {
                    if (index === firstCodeObjectIndex) {
                      // Agregar el objeto code
                      reorganizedParameters.push(param);
                      
                      // Inmediatamente después, agregar todos los parámetros que tenían la category del parameter borrado
                      const parametersToMove = newParameters.filter(p => 
                        p.category === firstCodeObject.code && p.id !== firstCodeObject.id
                      );
                      reorganizedParameters.push(...parametersToMove);
                    } else if (param.category !== firstCodeObject.code || param.hasOwnProperty('code')) {
                      // Solo agregar si no es uno de los parámetros que ya movimos o si es un objeto code
                      if (!reorganizedParameters.includes(param)) {
                        reorganizedParameters.push(param);
                      }
                    }
                  });


                
                await dispatch(createVariable({
                  variableData: {
                    category: "tableView", title: "tableView", type: "tableView",
                    tables: { ...tableView.tables, [assetTableId]: newTable },
                    parametersTables: { ...tableView.parametersTables, [assetTableId]: reorganizedParameters }
                  }
                }));
              } else {
                console.log('no hay otro code disponible, solo eliminar el parámetro, esto es claramente un error')
                // Si no hay otro code disponible, solo eliminar el parámetro
                const newParameters = tableView?.parametersTables[assetTableId].filter(param => param.id != parameter.id);
                
                await dispatch(createVariable({
                  variableData: {
                    category: "tableView", title: "tableView", type: "tableView",
                    tables: { ...tableView.tables, [assetTableId]: newTable },
                    parametersTables: { ...tableView.parametersTables, [assetTableId]: newParameters }
                  }
                }));
              }
            } else {
              // No hay parámetros con esta category, solo eliminar
              const newParameters = tableView?.parametersTables[assetTableId].filter(param => param.id != parameter.id);
              
              await dispatch(createVariable({
                variableData: {
                  category: "tableView", title: "tableView", type: "tableView",
                  tables: { ...tableView.tables, [assetTableId]: newTable },
                  parametersTables: { ...tableView.parametersTables, [assetTableId]: newParameters }
                }
              }));
            }
          } else {
            // Comportamiento normal para parámetros sin code
            const newParameters = tableView?.parametersTables[assetTableId].filter(param => param.id != parameter.id);
            
            await dispatch(createVariable({
              variableData: {
                category: "tableView", title: "tableView", type: "tableView",
                tables: { ...tableView.tables, [assetTableId]: newTable },
                parametersTables: { ...tableView.parametersTables, [assetTableId]: newParameters }
              }
            }));
          }

        
      }
    }
    else if (location?.pathname?.split("/")?.find(path => path == "contacts") || tableType == "contacts") {

      if (contactTableId) {
        if (tableView?.tables?.[contactTableId]?.find(param => param.key == parameter.name)) {
          const newContacts = tableView.tables?.[contactTableId].filter(param => param.key !== parameter.name)
          const newParameters = tableView?.parametersTables[contactTableId].filter(param => param.id != parameter.id)

          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView", tables: { ...tableView.tables, [contactTableId]: [...newContacts] },
              parametersTables: { ...tableView.parametersTables, [contactTableId]: newParameters }
            }
          }))
        } else {

          const newParameters = tableView?.parametersTables[contactTableId].filter(param => param.id != parameter.id)
          await dispatch(createVariable({
            variableData: {
              category: "tableView", title: "tableView", type: "tableView",
              parametersTables: { ...tableView.parametersTables, [contactTableId]: newParameters }
            }
          }))
        }
      }

    }

    await dispatch(getVariable({ type: 'tableView' }))

  }

  // console.log('esto es data', data) 

  const addCategory = () => {
    console.log('addCategory')

    const newCategory = {
      name: "nueva categoria",
      code: Date.now().toString(36) + Math.random().toString(36),
      delete: false,
      noDelete: false,
      value:"",
      title:"",
      id: Date.now().toString(36) + Math.random().toString(36),
    };

    // setParameters((prev) => ({
    //   ...prev,
    //   parameters: [
    //     ...prev.parameters,
    //     newCategory
    //   ],
    // }));
    // const fn = async () => {
    // if(tableView?.parametersTables?.[id]?.length > 0 )  await dispatch(createVariable(
    //   {variableData:{category: "tableView", title:"tableView", 
    //     type:"tableView",
    //     parametersTables:{...tableView.parametersTables, [id]:[newCategory,...tableView.parametersTables[id] ]}}}))
    //         else await dispatch(createVariable({variableData:
    //           {category: "tableView", title:"tableView",
    //              type:"tableView", parametersTables:{...tableView.parametersTables,[id]:[newCategory ]}}}))
    //       await dispatch(getVariable({type:'tableView'}))
    //     }
    //     fn()


    saveParameter(newCategory, contactTableId || assetTableId);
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
          borderRadius: typeContainer === "popup" && father === "asset" && "8px"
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
         { data.selectedtags.map(tag => <span style={{backgroundColor: tag.color + '20', color:tag.color}}
          key={tag} className={styles.tag2}>{tag.name}  <span style={{color:tag.color}} onClick={() => console.log("")}  className={styles.x}>x</span></span>
         )}</div>}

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
          <Button
            
            action={() => {
              setShowAddTags(true);
            }}
          >
            <GrayTagIcon
              className={showAddTags && styles.activeBtn}
            />
          </Button>
          {data?.companyPhoneNumber?.length > 0 && (
            <Button
              type="border"
              action={() => handleBtnsActions("callPhoneNumber")}
            >
              <GreenPhoneIcon />
            </Button>
          )}
          {data?.webSite && (
            <Button
              type="border"
              action={() => handleBtnsActions("website")}
            >
              <GreenWebIcon />
            </Button>
          )}
          {data?.companyEmail && (
            <Button
              type="border"
              action={() => handleBtnsActions("email")}
            >
              <GreenMailIcon />
            </Button>
          )}
        </div>
      ) : (

        <div className={styles.btnContactInfoContainer}>

          <Button
            
            action={() => handleBtnsActions("clipboard")}
          >
            <GreenCopyIcon
              className={copyClipboard && styles.activeBtn}
            />
          </Button>
          <Button
            
            action={() => {
              setShowAddTags(true);
            }}
          >
            <GrayTagIcon
              className={showAddTags && styles.activeBtn}
            />
          </Button>
          <Button
            
            action={() => {
              setTypeLocation('location')
              setLocationState(true)
            }}
          >
            <LocationParamIcon
              className={showAddTags && styles.activeBtn}
            />
          </Button>
   
        </div>
      )}
      {typeContainer !== "popup" &&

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
      }


    
      <div style={{ pointerEvents: "auto" }}>

        <ItemNavigation items={type === "contact" ? contactItems : assetItems}
          typeContainer={typeContainer}
          father={father}
        />
      </div>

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
      


      <div style={{ pointerEvents: "auto" }}>


        <SearchIconWithIcon
          ref={searchInputRef}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          classNameIconRight={styles.searchContainerL}
          onClickIconRight={() => setIsFilterOpen(true)}
          placeholder={t("searchAutomations")}
          stylesComponent={{ padding: "0" }}
        >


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
      </div>

      <div style={{ pointerEvents: "auto", display:"flex", gap:"10px" }}>
      <Button
          action={addCategory}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            padding: "4px 8px",
            width: "100%",
            fontSize:"10px"
          }}
        >
          {t("addCategory")}
        </Button>

        <Button
          action={addParameter}
          type="white"
          headerStyle={{
            borderRadius: "999px",
            padding: "4px 8px",
            width: "100%",
            fontSize:"10px"
          }}
        >
          {t("newParameterLinkeram")}
        </Button>
        <Button
          type="white"
          headerStyle={{
            borderRadius: "4px",
            padding: "8px",
            width: "50px",
            fontSize:"10px"
          }}
        >
         <PencilEditIcon style={{width: "12px", height: "12px"}} />
        </Button>
      </div>
      <div className={`${styles.expandableContainer} ${searchTerm.length > 0 && styles.searchOpen}`}>
        <ul>
          {parameters?.filter((item) =>
                item.delete == true
              ).map((parameter, index) => {
            return <li key={parameter.id} className={styles.parameterItem} style={{
              all: "unset",
              padding: "4px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
             
              <span>{parameter.name}</span>
              <div style={{display:"flex", gap:"10px", alignItems: "center"}}>
              <div
                className={styles.addParameterColumn}
                onClick={() => addParameterVisibleList(parameter)}
              >
                +
              </div>
              {!(parameter.noDelete) && <DeleteButton action={() => deleteParameterDB(parameter)} />}
              </div>
            </li>
          }).slice(0, 5)}
        </ul>
      </div>

  


      {/* <div
        className={styles.parameters}
        onClick={() => {
          setIsParameterVisible((prev) => !prev);
        }}
      >
        <ArrowDown
          style={{
            transform: isParametersVisible && "rotate(180deg)",
            transition: "all 300ms",
          }}
        />
        {t("parameters")}{" "}
        <span>
          {parameters?.length > 1 &&
            `(${parameters?.filter((item) =>
              item.name.toLowerCase().includes(searchTerm.toLowerCase()) && item.delete == false
            ).length

            })`}
        </span>
      </div> */}


      <div
        className={styles.parametersContainer}
        style={{
          height: isParametersVisible ? "auto" : "0px",
          overflow: "hidden",
        }}
      >
        {/* Indicador de modo subtítulos */}
        {showSubtitlesOnly && (
          <div 
            ref={dragGroupRef}
            style={{
              // backgroundColor: 'rgba(0, 123, 255, 0.1)',
              // border: '1px solid rgba(0, 123, 255, 0.3)',
              // borderRadius: '6px',
              padding: '12px',
              margin: '8px 0',
              // textAlign: 'center',
              position: 'relative'
            }}
          >
            {/* <span style={{
              fontSize: '14px',
              color: 'rgba(0, 123, 255, 0.8)',
              fontWeight: 500
            }}>
              🎯 Modo Subtítulos - Haz click en un subtítulo para arrastrarlo
            </span> */}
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
        {/* //aca */}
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
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      </div>


      {
        !newContact && typeContainer !== "popup" && (assetTableId || contactTableId) &&  (
          <>
            <div className={styles.deleteContact} onClick={handleDelete}>
              <RedTrash className={styles.icon} /> {t("delete")} {text}
            </div>
            <QRCodeGenerator url={`https://facturagpt.com${location?.pathname}`} />
          </>

        )
      }
    </div >

  );
};

export default ContactAssetNavigation;
