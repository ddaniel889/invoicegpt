import { useTranslation } from "react-i18next";

import React, {
  useState,
  useCallback,
  useEffect,
  useRef,
  createContext,
  useContext,
} from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";

import { verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import styles from "./RelationshipsFormulas.module.css";

import { ReactComponent as IconClock } from "../../../../assets/ClockTimerIcon.svg";
import { ReactComponent as IconPlus } from "../../../../assets/addPlus.svg";
import { ReactComponent as WhiteXCloseIcon } from "../../../../assets/WhiteXCloseIcon.svg";
import { ReactComponent as IconGrab } from "../../../../assets/grabIcon.svg";
import { ReactComponent as IconVariable } from "../../../../assets/VariableIcon.svg";
import { ReactComponent as IconComparasion } from "../../../../assets/OperatorIcon.svg";
import { ReactComponent as IconLogical } from "../../../../assets/OperatorIcon.svg";
import { ReactComponent as IconConstants } from "../../../../assets/ConstantIcon.svg";
import { ReactComponent as AssetIconColor } from "../../../../assets/assetIconColor.svg";
import { ReactComponent as ContactIconColor } from "../../../../assets/contactIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../../../assets/tableIconColor.svg";
import { ReactComponent as AmountIcon } from "../../../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../../../assets/AssetIcon.svg";
import { ReactComponent as BlackCircleChecked } from "../../../../assets/blackCircleChecked.svg";
import { ReactComponent as CategoryIcon } from "../../../../assets/CategoryIcon.svg";
import { ReactComponent as CharacterParamIcon } from "../../../../assets/CharacterParamIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as DateIcon } from "../../../../assets/DateIcon.svg";
import { ReactComponent as DateParamIcon } from "../../../../assets/DateParamIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../../assets/DateRangesIcon.svg";
import { ReactComponent as DiscountIcon } from "../../../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../../../assets/EmailIconNew.svg";
import { ReactComponent as FilesMediaIcon } from "../../../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../../assets/FormulaIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../../assets/LanguageIcon.svg";
import { ReactComponent as listIcon } from "../../../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../../../assets/LocationIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../../assets/LocationParamIcon.svg";
import { ReactComponent as NumberIcon } from "../../../../assets/NumberIcon.svg";
import { ReactComponent as PencilEditIcon } from "../../../../assets/pencilEdit.svg";
import { ReactComponent as PercentageIcon } from "../../../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../../../assets/StatusIcon.svg";
import { ReactComponent as TagIcon } from "../../../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../../../assets/TextBoxIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../../assets/VoiceRecorderIcon.svg";



import { ReactComponent as IconAntesDe } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-antes-de.svg'
import { ReactComponent as IconAvanzados } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-avanzados.svg'
import { ReactComponent as IconCoincideConAlguna } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-coincide-con-alguna.svg'
import { ReactComponent as IconCoincideConTodos } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-coincide-con-todos.svg'
import { ReactComponent as IconComparacion } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-comparacion.svg'
import { ReactComponent as IconComparacionNumerica } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-comparacion-numerica.svg'
import { ReactComponent as IconContiene } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-contiene.svg'
import { ReactComponent as IconDespuesDe } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-despues-de.svg'
import { ReactComponent as IconDiaDeLaSemana } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-dia-de-la-semana.svg'
import { ReactComponent as IconDistintoDe } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-distinto-de.svg'
import { ReactComponent as IconDistintoDeRango } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-distinto-de-rango.svg'
import { ReactComponent as IconEmpiezaCon } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-empieza-con.svg'
import { ReactComponent as IconEnFechaEspecifica } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-en-fecha-especifica.svg'
import { ReactComponent as IconEnLista } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-en-lista.svg'
import { ReactComponent as IconEntre } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-entre.svg'
import { ReactComponent as IconEntreFechas } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-entre-fechas.svg'
import { ReactComponent as IconEsAyer } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-ayer.svg'
import { ReactComponent as IconEsFalso } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-falso.svg'
import { ReactComponent as IconEsHoy } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-hoy.svg'
import { ReactComponent as IconEsMañana } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-mañana.svg'
import { ReactComponent as IconEsMayuscula } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-mayuscula.svg'
import { ReactComponent as IconEsMinuscula } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-minuscula.svg'
import { ReactComponent as IconEsNulo } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-nulo.svg'
import { ReactComponent as IconEstaSemana } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-esta-semana.svg'
import { ReactComponent as IconEstaVacio } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-esta-vacio.svg'
import { ReactComponent as IconEsteAño } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-este-año.svg'
import { ReactComponent as IconEsteMes } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-este-mes.svg'
import { ReactComponent as IconEsVerdadero } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-es-verdadero.svg'
import { ReactComponent as IconExactamenteIgual } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-exactamente-igual.svg'
import { ReactComponent as IconExpresionRegular } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-expresion-regular.svg'
import { ReactComponent as IconFechaYTiempo } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-fecha-y-tiempo.svg'
import { ReactComponent as IconIA } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-ia.svg'
import { ReactComponent as IconIgualA } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-igual-a.svg'
import { ReactComponent as IconLongitudDentro } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-longitud-dentro.svg'
import { ReactComponent as IconLongitudIgualA } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-longitud-igual-a.svg'
import { ReactComponent as IconLongitudMayorQue } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-longitud-mayor-que.svg'
import { ReactComponent as IconLongitudMenorQue } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-longitud-menor-que.svg'
import { ReactComponent as IconMayorIgual } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-mayor-igual.svg'
import { ReactComponent as IconMayorQue } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-mayor-que.svg'
import { ReactComponent as IconMenorIgual } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-menor-igual.svg'
import { ReactComponent as IconMenorQue } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-menor-que.svg'
import { ReactComponent as IconNoContiene } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-no-contiene.svg'
import { ReactComponent as IconNoEnLista } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-no-en-lista.svg'
import { ReactComponent as IconNoEsNulo } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-no-es-nulo.svg'
import { ReactComponent as IconNoEstaVacio } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-no-esta-vacio.svg'
import { ReactComponent as IconNulosYExistencia } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-nulos-y-existencia.svg'
import { ReactComponent as IconParsearFecha } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-parsear-fecha.svg'
import { ReactComponent as IconPrompt } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-prompt.svg'
import { ReactComponent as IconRangoYListas } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-rango-y-listas.svg'
import { ReactComponent as IconRedondeoIgualA } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-redondeo-igual-a.svg'
import { ReactComponent as IconSearch } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-search.svg'
import { ReactComponent as IconTerminaCon } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-termina-con.svg'
import { ReactComponent as IconTexto } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-text.svg'
import { ReactComponent as IconTruncadoIgualA } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-truncado-igual-a.svg'
import { ReactComponent as IconVerificarExistencia } from '../../../../screens/ChatView/Meet/MeetScraping/views/assets/icon-verificar-existencia.svg'


import DeleteButton from "../../../DeleteButton/DeleteButton";
import Button from "../../../Button/Button";
import OptionContent from "./OptionContent";
import SortableRelationship from "./SortableRelationship";
import Relationship from "./Relationship";

const OptionsContext = createContext();

export const useOptionsContext = () => {
  const context = useContext(OptionsContext);
  if (!context) {
    throw new Error("useOptionsContext debe usarse dentro de OptionsProvider");
  }
  return context;
};

export const useButtonOptions = (relationshipId, hasRightComparasion = false, type = "default", maxVariables = 20, currentVariableCount = 0) => {
  const { t } = useTranslation();
  const {
    openButtonOptionsId,
    openOptionContentId,
    openButtonOptions,
    closeButtonOptions,
    openOptionContent,
    closeOptionContent,
  } = useOptionsContext();

  const [selectedOptionType, setSelectedOptionType] = useState(null);

  const allButtonOptions = [
    {
      key: "variable",
      label: t("variable"),
      icon: <IconVariable />,
      description: currentVariableCount >= maxVariables 
        ? t("Maximum number of variables reached") 
        : t("Add a variable to the formula"),
      disabled: currentVariableCount >= maxVariables,
    },
    {
      key: "comparasion",
      label: t("comparasion"),
      icon: <IconComparasion />,
      description: t("Add a comparasion to the formula"),
    },
    {
      key: "logical",
      label: t("logical"),
      icon: <IconLogical />,
      description: t("Add a logical operator to the formula"),
    },
    {
      key: "constant",
      label: t("constants"),
      icon: <IconConstants />,
      description: t("Add a constant"),
    },
    {
      key: "value",
      label: t("value"),
      icon: <IconConstants />,
      description: t("Add a value to the formula"),
    },
    // Solo incluir rules si el tipo es "automate"
    ...(type === "automate" ? [{
      key: "rules",
      label: t("rules"),
      icon: <IconConstants />,
      description: t("Add a rules to the formula"),
    }] : []),
  ];

  const buttonOptions = hasRightComparasion
    ? allButtonOptions.filter((option) => option.key !== "comparasion")
    : allButtonOptions;

  const handleButtonOptionClick = useCallback(
    (optionKey) => {
      // Verificar si la opción está deshabilitada
      const option = allButtonOptions.find(opt => opt.key === optionKey);
      if (option && option.disabled) {
        return;
      }

      setSelectedOptionType(optionKey);

      closeButtonOptions();

      window.isUpdatingComparasion = false;
      openOptionContent(relationshipId);

      setSelectedOptionType(optionKey);
      return optionKey;
    },
    [closeButtonOptions, openOptionContent, relationshipId, allButtonOptions]
  );

  const clearSelectedOptionType = useCallback(() => {
    setSelectedOptionType(null);
  }, []);

  const isButtonOptionsOpen = openButtonOptionsId === relationshipId;
  const isOptionContentOpen = openOptionContentId === relationshipId;

  return {
    showButtonsOptions: isButtonOptionsOpen,
    selectedOption: selectedOptionType,
    buttonOptions,
    handleButtonOptionClick,
    closeButtonsOptions: closeButtonOptions,
    openButtonsOptions: () => openButtonOptions(relationshipId),
    closeOptionContent: () => {
      closeOptionContent();
      clearSelectedOptionType();
    },
    isOptionContentOpen,
    clearSelectedOptionType,
    setSelectedOptionType,
    openOptionContent,
  };
};

export const OptionsProvider = ({ children }) => {
  const [openButtonOptionsId, setOpenButtonOptionsId] = useState(null);
  const [openOptionContentId, setOpenOptionContentId] = useState(null);

  const openButtonOptions = useCallback((id) => {
    setOpenOptionContentId(null);
    setOpenButtonOptionsId(id);
  }, []);

  const closeButtonOptions = useCallback(() => {
    setOpenButtonOptionsId(null);
  }, []);

  const openOptionContent = useCallback((id) => {
    setOpenButtonOptionsId(null);
    setOpenOptionContentId(id);
  }, []);

  const closeOptionContent = useCallback(() => {
    setOpenOptionContentId(null);
  }, []);

  const closeAllOptions = useCallback(() => {
    setOpenButtonOptionsId(null);
    setOpenOptionContentId(null);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (
        event.key === "Escape" &&
        (openButtonOptionsId || openOptionContentId)
      ) {
        closeAllOptions();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [openButtonOptionsId, openOptionContentId, closeAllOptions]);

  return (
    <OptionsContext.Provider
      value={{
        openButtonOptionsId,
        openOptionContentId,
        openButtonOptions,
        closeButtonOptions,
        openOptionContent,
        closeOptionContent,
        closeAllOptions,
      }}
    >
      {children}
    </OptionsContext.Provider>
  );
};

export const ButtonOptions = React.memo(
  ({ showButtonsOptions, buttonOptions, onButtonClick, onClose }) => {
    if (!showButtonsOptions) return null;

    return (
      <div
        className={styles.buttonsOptions}
        role="dialog"
        aria-label="Opciones de fórmula"
        aria-modal="true"
      >
        {buttonOptions.map(({ key, label, icon, description, disabled }) => (
          <Button
            key={key}
            action={() => !disabled && onButtonClick(key)}
            headerStyle={{
              borderRadius: "999px",
              transition: "all 0.2s ease-in-out",
              minWidth: "120px",
              justifyContent: "center",
              gap: "8px",
              opacity: disabled ? 0.5 : 1,
              cursor: disabled ? "not-allowed" : "pointer",
            }}
            type="white"
            title={description || `${label} - ${key}`}
            aria-label={`Agregar ${label.toLowerCase()}`}
            disabled={disabled}
          >
            <span role="img" aria-label={key} style={{ fontSize: "16px" }}>
              {icon}
            </span>
            <span>{label}</span>
          </Button>
        ))}
      </div>
    );
  }
);

ButtonOptions.displayName = "ButtonOptions";

// const SortableRelationship = React.memo(
//   ({
//     id,
//     level,
//     data,
//     onDataChange,
//     isFirstLevel = false,
//     onMoveRelationship,
//     maxLevels = 2,
//     customContent,
//     isFirstSibling = false,
//     isLastSibling = false,
//     hasSiblings = false,
//     totalSiblingsInLevel = 1,
//     lastSiblingHasChildren = false,
//     labels
//   }) => {
//     const [isOver, setIsOver] = useState(false);
//     const { t } = useTranslation();
//     const [localData, setLocalData] = useState(data);
//     const {
//       showButtonsOptions,
//       selectedOption,
//       buttonOptions,
//       handleButtonOptionClick,
//       closeButtonsOptions,
//       openButtonsOptions,
//       closeOptionContent,
//       isOptionContentOpen,
//       clearSelectedOptionType,
//       setSelectedOptionType,
//       openOptionContent,
//     } = useButtonOptions(id, !!localData?.rightComparasionData);

//     const headerRef = useRef(null);

//     useEffect(() => {
//       const handleClickOutside = (event) => {
//         if (
//           showButtonsOptions &&
//           headerRef.current &&
//           !headerRef.current.contains(event.target)
//         ) {
//           closeButtonsOptions();
//         }
//       };

//       if (showButtonsOptions) {
//         document.addEventListener("mousedown", handleClickOutside);
//       }

//       return () => {
//         document.removeEventListener("mousedown", handleClickOutside);
//       };
//     }, [showButtonsOptions, closeButtonsOptions]);

//     const handleOptionConfirm = useCallback(
//       (optionType, selectedValue) => {
//         const isUpdatingOperator = window.isUpdatingComparasion || false;
//         const isUpdatingRightOperator = window.isUpdatingRightComparasion || false;

//         if (
//           (optionType === "comparasion" ||
//             optionType === "action" ||
//             optionType === "variable" ||
//             optionType === "constant" ||
//             optionType === "value" ||
//             optionType === "rules") &&
//           selectedValue
//         ) {
//           if (isUpdatingRightOperator) {
//             const updatedData = {
//               ...localData,
//               rightComparasionData: {
//                 ...selectedValue,
//                 type: optionType,
//               },
//             };

//             setLocalData(updatedData);
//             onDataChange(updatedData);
//           } else if (isUpdatingOperator) {
//             if (
//               optionType === "variable" &&
//               localData.comparasionData &&
//               localData.comparasionData.type !== "variable"
//             ) {
//               const updatedData = {
//                 ...localData,
//                 comparasionData: {
//                   ...localData.comparasionData,
//                   tableName:
//                     selectedValue.table?.name ||
//                     selectedValue.table?.title ||
//                     selectedValue.tableName ||
//                     "",
//                   tableIcon: selectedValue.tableIcon,
//                   tableColor: selectedValue.table?.color || selectedValue.color,
//                 },
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             } else {
//               const updatedData = {
//                 ...localData,
//                 comparasionData: {
//                   ...selectedValue,

//                   type: optionType,
//                 },
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             }
//           } else {
//             if (optionType === "comparasion" || optionType === "action") {
//               const updatedData = {
//                 ...localData,
//                 rightComparasionData: {
//                   ...selectedValue,
//                   type: optionType,
//                 },
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             } else {
//               const newChild = {
//                 id: `relationship-${Date.now()}-${Math.random()}`,
//                 level: level + 1,
//                 selectedOption: selectedValue.name || selectedValue.displayName,
//                 comparasionData: {
//                   ...selectedValue,
//                   type: optionType,
//                 },
//                 children: [],
//               };

//               const updatedData = {
//                 ...localData,
//                 children: [...(localData.children || []), newChild],
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             }
//           }
//         }

//         closeOptionContent();
//         clearSelectedOptionType();
//         window.isUpdatingComparasion = false;
//         window.isUpdatingRightComparasion = false;
//       },
//       [
//         closeOptionContent,
//         clearSelectedOptionType,
//         level,
//         localData,
//         onDataChange,
//       ]
//     );

//     const handleOperatorUpdate = useCallback(
//       (optionType, selectedValue) => {
//         handleOptionConfirm(optionType, selectedValue, true);
//       },
//       [handleOptionConfirm]
//     );

//     const handleCloseOptionContent = useCallback(() => {
//       closeOptionContent();
//       clearSelectedOptionType();
//     }, [closeOptionContent, clearSelectedOptionType]);

//     const {
//       attributes,
//       listeners,
//       setNodeRef,
//       transform,
//       transition,
//       isDragging,
//     } = useSortable({ id });

//     const style = {
//       transform: CSS.Transform.toString(transform),
//       transition,
//       opacity: isDragging ? 0.5 : 1,
//     };

//     useEffect(() => {
//       setLocalData(data);
//     }, [data]);

//     const handleAddChild = useCallback(() => {
//       if (level >= maxLevels) {
//         return;
//       }

//       const newChild = {
//         id: `relationship-${Date.now()}-${Math.random()}`,
//         level: level + 1,
//         selectedOption: "",
//         children: [],
//       };

//       const updatedData = {
//         ...localData,
//         children: [...(localData.children || []), newChild],
//       };

//       setLocalData(updatedData);
//       onDataChange(updatedData);
//     }, [level, localData, onDataChange, maxLevels]);

//     const handleRemove = useCallback(() => {
//       if (!isFirstLevel) {
//         onDataChange(null);
//       }
//     }, [isFirstLevel, onDataChange]);

//     const handleOptionChange = useCallback(
//       (option) => {
//         const updatedData = {
//           ...localData,
//           selectedOption: option,
//         };

//         setLocalData(updatedData);
//         onDataChange(updatedData);
//       },
//       [localData, onDataChange]
//     );

//     const handleChildDataChange = useCallback(
//       (childData, childIndex) => {
//         if (childData === null) {
//           const newChildren = localData.children.filter(
//             (_, i) => i !== childIndex
//           );
//           const updatedData = {
//             ...localData,
//             children: newChildren,
//           };

//           setLocalData(updatedData);
//           onDataChange(updatedData);
//         } else {
//           const newChildren = [...localData.children];
//           newChildren[childIndex] = childData;
//           const updatedData = {
//             ...localData,
//             children: newChildren,
//           };

//           setLocalData(updatedData);
//           onDataChange(updatedData);
//         }
//       },
//       [localData, onDataChange]
//     );

//     const handleDrop = useCallback(
//       (droppedId) => {
//         if (droppedId !== id && !isFirstLevel) {
//           onMoveRelationship(droppedId, id);
//         }
//       },
//       [id, isFirstLevel, onMoveRelationship]
//     );

//     const isFirstInLevel = isFirstSibling;
//     const isLastInLevel = isLastSibling;
//     const hasMultipleSiblings = totalSiblingsInLevel > 1;
//     const hasChildren = localData.children && localData.children.length > 0;

//     const firstOpenCloseOperationActive = isFirstInLevel;

//     const secondOpenCloseOperationActive =
//       (totalSiblingsInLevel === 1 || isLastInLevel) && !hasChildren;

//     const thirdOpenCloseOperationVisible =
//       (hasMultipleSiblings && lastSiblingHasChildren) || hasChildren;
//     const typeIcons = {
//       contacts: <ContactIconColor />,
//       docs: <DocIconColor />,
//       assets: <AssetIconColor />,
//       blank: <TableIconColor />,
//     };

//     const typeVariable = {
//       textBox: <TextBoxIcon />,
//       number: <NumberIcon />,
//       unitOfMeasurement: <UnitOfMeasurementIcon />,
//       amount: <AmountIcon />,
//       percentage: <PercentageIcon />,
//       email: <EmailIcon />,
//       url: <UrlIcon />,
//       phone: <PhoneIcon />,
//       date: <DateIcon />,
//       hour: <DateIcon />,
//       dateAndHour: <DateIcon />,
//       chronometer: <ChronometerIcon />,
//       richTextEditor: <ChronometerIcon />,
//       tag: <TagIcon />,
//       html: <TagIcon />,
//       array: <TagIcon />,
//       object: <TagIcon />,
//       filesMedia: <FilesMediaIcon />,
//       voiceRecorder: <VoiceRecorderIcon />,
//       checklist: <ChecklistIcon />,
//       json: <ChecklistIcon />,
//       xml: <ChecklistIcon />,
//       currency: <ChecklistIcon />,
//       uuid: <ChecklistIcon />,
//       qr: <ChecklistIcon />,
//       barCode: <ChecklistIcon />,
//       digitalSignature: <ChecklistIcon />,
//       coordinates: <ChecklistIcon />,
//       location: <LocationIcon />,
//       colorList: <ContactIdentification />,
//       status: <StatusIcon />,
//       contact: <ContactIcon />,
//       asset: <AssetIcon />,
//       language: <LanguageIcon />,
//       audio: <LanguageIcon />,
//       formula: <FormulaIcon />,
//       assessment: <AssessmentIcon />,
//     };

//     const comparasionsIcons = {
//       equalTo: <IconIgualA />,
//       exactlyEqual: <IconExactamenteIgual />,
//       notEqualTo: <IconDistintoDe />,
//       greaterThan: <IconMayorQue />,
//       lessThan: <IconMenorQue />,
//       greaterThanOrEqual: <IconMayorIgual />,
//       lessThanOrEqual: <IconMenorIgual />,
//       booleanTrue: <IconEsVerdadero />,
//       booleanFalse: <IconEsFalso />,
//       between: <IconEntre />,
//       notInRange: <IconDistintoDeRango />,
//       inList: <IconEnLista />,
//       notInList: <IconNoEnLista />,
//       matchesAny: <IconCoincideConAlguna />,
//       matchesAll: <IconCoincideConTodos />,
//       contains: <IconContiene />,
//       doesNotContain: <IconNoContiene />,
//       startsWith: <IconEmpiezaCon />,
//       endsWith: <IconTerminaCon />,
//       regularExpression: <IconExpresionRegular />,
//       lengthEqualTo: <IconLongitudIgualA />,
//       lengthGreaterThan: <IconLongitudMayorQue />,
//       lengthLessThan: <IconLongitudMenorQue />,
//       lengthWithinRange: <IconLongitudDentro />,
//       isUppercase: <IconEsMayuscula />,
//       isLowercase: <IconEsMinuscula />,
//       onSpecificDate: <IconEnFechaEspecifica />,
//       before: <IconAntesDe />,
//       after: <IconDespuesDe />,
//       betweenDates: <IconEntreFechas />,
//       dayOfWeek: <IconDiaDeLaSemana />,
//       isToday: <IconEsHoy />,
//       isYesterday: <IconEsAyer />,
//       isTomorrow: <IconEsMañana />,
//       thisWeek: <IconEstaSemana />,
//       thisMonth: <IconEsteMes />,
//       thisYear: <IconEsteAño />,
//       isNull: <IconEsNulo />,
//       isNotNull: <IconNoEsNulo />,
//       isEmpty: <IconEstaVacio />,
//       isNotEmpty: <IconNoEstaVacio />,
//       verifyValueExistence: <IconVerificarExistencia />,
//       numericComparisonAsText: <IconComparacionNumerica />,
//       parseDateFromText: <IconParsearFecha />,
//       roundedEqualTo: <IconRedondeoIgualA />,
//       truncatedEqualTo: <IconTruncadoIgualA />,
//       prompt: <IconPrompt />,
//     };


//     return (
//       <div
//         ref={setNodeRef}
//         className={`${styles.relationship} ${styles[`relationshipLevel${level}`]}`}
//         data-dragging={isDragging}
//         data-over={isOver}
//         onDragEnter={() => setIsOver(true)}
//         onDragLeave={() => setIsOver(false)}
//         style={{ marginLeft: `${(level - 1) * 30}px`, ...style }}
//       >
//         <div className={styles.relationshipHeader} ref={headerRef}>
//           {!showButtonsOptions && (
//             <>
//               {!isFirstLevel && (
//                 <div
//                   className={styles.grabHandle}
//                   {...attributes}
//                   {...listeners}
//                   style={{ cursor: "grab" }}
//                 >
//                   <IconGrab />
//                 </div>
//               )}
//               <div
//                 className={`${styles.openCloseOperation} ${styles.firstOpenCloseOperation} ${!firstOpenCloseOperationActive ? styles.disabled : ""}`}
//               >
//                 (
//               </div>

//               <div
//                 className={styles.relationshipDropdownContainer}
//                 onClick={() => {
//                   setSelectedOptionType(
//                     localData?.comparasionData?.type || "variable"
//                   );
//                   window.isUpdatingComparasion = true;
//                   openOptionContent(data.id);
//                 }}
//                 style={{ cursor: "pointer" }}
//               >
//                 {localData?.comparasionData?.type !== "constant" &&
//                   localData?.comparasionData?.type !== "rules" &&
//                   (
//                     <div
//                       className={`${styles.relationshipDropdownIcon} ${!localData?.comparasionData?.tableType ? styles.defaultIcon : styles.customIcon}`}
//                       style={{
//                         color:
//                           localData?.comparasionData?.tableColor ||
//                           localData?.comparasionData?.color,
//                       }}
//                     >
//                       {typeIcons[localData?.comparasionData?.tableType] || typeVariable[localData?.comparasionData?.variableType] || (
//                         <IconClock />
//                       )}
//                     </div>
//                   )}
//                 {localData?.comparasionData?.tableName ||
//                   localData?.comparasionData?.name ||
//                   "table/Variable"}{" "}
//                 {localData?.comparasionData?.variableName &&
//                   `/ ${localData?.comparasionData?.variableName || localData?.comparasionData?.name}`}
//               </div>
//               {localData?.rightComparasionData && (
//                 <div className={styles.rightOperatorContainer}>
//                   <div
//                     className={styles.relationshipDropdownContainer}
//                     onClick={() => {
//                       setSelectedOptionType(
//                         localData?.rightComparasionData?.type || "variable"
//                       );
//                       window.isUpdatingRightComparasion = true;
//                       openOptionContent(data.id);
//                     }}
//                     style={{ cursor: "pointer" }}
//                   >
//                     {localData?.rightComparasionData?.type !== "constant" &&
//                       localData?.rightComparasionData?.type !== "value" && (
//                         <div
//                           style={{ color: localData.rightComparasionData.color }}
//                         >
//                         {comparasionsIcons[localData.rightComparasionData.name]}
//                           {typeIcons[localData.rightComparasionData.tableType]}
//                         </div>
//                       )}
//                     <span>
//                       {localData.rightComparasionData.variableName ||
//                         localData.rightComparasionData.name}
//                     </span>
//                   </div>
//                 </div>
//               )}

//               <div
//                 className={`${styles.openCloseOperation} ${styles.secondOpenCloseOperation} ${!secondOpenCloseOperationActive ? styles.disabled : ""}`}
//               >
//                 )
//               </div>

//               {!isFirstLevel && (
//                 <DeleteButton
//                   action={() => handleRemove()}
//                   customStyleAssetLine={{
//                     height: "20px",
//                     minWidth: "20px",
//                     maxWidth: "20px",
//                   }}
//                 />
//               )}
//             </>
//           )}

//           {level < maxLevels && (
//             <div
//               className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ""}`}
//               onClick={
//                 showButtonsOptions ? closeButtonsOptions : openButtonsOptions
//               }
//               title={
//                 level >= maxLevels
//                   ? `No se pueden agregar más niveles (máximo: ${maxLevels})`
//                   : showButtonsOptions
//                     ? "Cerrar opciones"
//                     : `Agregar relación de nivel ${level + 1}`
//               }
//               style={{
//                 opacity: level >= maxLevels ? 0.5 : 1,
//                 cursor: level >= maxLevels ? "not-allowed" : "pointer",
//               }}
//             >
//               <IconPlus />
//             </div>
//           )}

//           {showButtonsOptions && (
//             <ButtonOptions
//               showButtonsOptions={showButtonsOptions}
//               buttonOptions={buttonOptions}
//               onButtonClick={handleButtonOptionClick}
//               onClose={closeButtonsOptions}
//             />
//           )}

//           {isOptionContentOpen && (
//             <OptionContent
//               selectedOption={selectedOption}
//               onClose={handleCloseOptionContent}
//               onConfirm={handleOptionConfirm}
//               customContent={customContent}
//               onOperatorSelect={handleOptionConfirm}
//               labels={labels}
//               position={{
//                 top: "100%",
//                 left: "0",
//               }}
//               triggerElement={headerRef.current}
//             />
//           )}
//         </div>

//         {localData.children && localData.children.length > 0 && (
//           <div className={styles.relationshipChildren}>
//             {localData.children.map((child, index) => {
//               const isLastChild = index === localData.children.length - 1;
//               const lastChildHasChildren =
//                 isLastChild && child.children && child.children.length > 0;

//               return (
//                 <SortableRelationship
//                   key={
//                     child.id ||
//                     `${level}-${index}-${child.selectedOption || "empty"}`
//                   }
//                   id={child.id || `child-${level}-${index}`}
//                   level={level + 1}
//                   data={child}
//                   onDataChange={(change) =>
//                     handleChildDataChange(change, index)
//                   }
//                   onMoveRelationship={onMoveRelationship}
//                   maxLevels={maxLevels}
//                   customContent={customContent}
//                   isFirstSibling={index === 0}
//                   isLastSibling={isLastChild}
//                   hasSiblings={localData.children.length > 1}
//                   totalSiblingsInLevel={localData.children.length}
//                   lastSiblingHasChildren={lastChildHasChildren}
//                   labels={labels}
//                 />
//               );
//             })}
//           </div>
//         )}

//         {thirdOpenCloseOperationVisible && (
//           <div
//             className={`${styles.openCloseOperation} ${styles.thirdOpenCloseOperation}`}
//             style={{ marginLeft: `${(level - 1) * 27}px` }}
//           >
//             )
//           </div>
//         )}
//       </div>
//     );
//   }
// );

// SortableRelationship.displayName = "SortableRelationship";

// const Relationship = React.memo(
//   ({
//     level,
//     data,
//     onDataChange,
//     isFirstLevel = false,
//     onMoveRelationship,
//     maxLevels = 2,
//     customContent,
//     isFirstSibling = false,
//     isLastSibling = false,
//     hasSiblings = false,
//     totalSiblingsInLevel = 1,
//     lastSiblingHasChildren = false,
//     labels
//   }) => {
//     const [localData, setLocalData] = useState(data);
//     const { t } = useTranslation();
//     const {
//       showButtonsOptions,
//       buttonOptions,
//       handleButtonOptionClick,
//       closeButtonsOptions,
//       openButtonsOptions,
//       closeOptionContent,
//       isOptionContentOpen,
//       clearSelectedOptionType,
//       selectedOption,
//       setSelectedOptionType,
//       openOptionContent,
//     } = useButtonOptions(data.id, !!localData?.rightComparasionData);

//     const headerRef = useRef(null);
//     useEffect(() => {
//       const handleClickOutside = (event) => {
//         if (
//           showButtonsOptions &&
//           headerRef.current &&
//           !headerRef.current.contains(event.target)
//         ) {
//           closeButtonsOptions();
//         }
//       };

//       if (showButtonsOptions) {
//         document.addEventListener("mousedown", handleClickOutside);
//       }

//       return () => {
//         document.removeEventListener("mousedown", handleClickOutside);
//       };
//     }, [showButtonsOptions, closeButtonsOptions]);

//     useEffect(() => {
//       setLocalData(data);
//     }, [data]);

//     const handleOptionConfirm = useCallback(
//       (optionType, selectedValue) => {
//         const isUpdatingOperator = window.isUpdatingComparasion || false;
//         const isUpdatingRightOperator = window.isUpdatingRightComparasion || false;

//         if (
//           (optionType === "comparasion" ||
//             optionType === "action" ||
//             optionType === "variable" ||
//             optionType === "constant" ||
//             optionType === "value" ||
//             optionType === "rules") &&
//           selectedValue
//         ) {
//           if (isUpdatingRightOperator) {
//             const updatedData = {
//               ...localData,
//               rightComparasionData: {
//                 ...selectedValue,
//                 type: optionType,
//               },
//             };

//             setLocalData(updatedData);
//             onDataChange(updatedData);
//           } else if (isUpdatingOperator) {
//             if (
//               optionType === "variable" &&
//               localData.comparasionData &&
//               localData.comparasionData.type !== "variable"
//             ) {
//               const updatedData = {
//                 ...localData,
//                 comparasionData: {
//                   ...localData.comparasionData,

//                   tableName:
//                     selectedValue.table?.name ||
//                     selectedValue.table?.title ||
//                     selectedValue.tableName ||
//                     "",
//                   tableIcon: selectedValue.tableIcon,

//                   tableColor: selectedValue.table?.color || selectedValue.color,
//                 },
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             } else {
//               const updatedData = {
//                 ...localData,
//                 comparasionData: {
//                   ...selectedValue,

//                   type: optionType,
//                 },
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             }
//           } else {
//             if (optionType === "comparasion" || optionType === "action") {
//               const updatedData = {
//                 ...localData,
//                 rightComparasionData: {
//                   ...selectedValue,
//                   type: optionType,
//                 },
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             } else {
//               const newChild = {
//                 id: `relationship-${Date.now()}-${Math.random()}`,
//                 level: level + 1,
//                 selectedOption: selectedValue.name || selectedValue.displayName,
//                 comparasionData: {
//                   ...selectedValue,
//                   type: optionType,
//                 },
//                 children: [],
//               };

//               const updatedData = {
//                 ...localData,
//                 children: [...(localData.children || []), newChild],
//               };

//               setLocalData(updatedData);
//               onDataChange(updatedData);
//             }
//           }
//         }

//         closeOptionContent();
//         clearSelectedOptionType();
//         window.isUpdatingComparasion = false;
//         window.isUpdatingRightComparasion = false;
//       },
//       [
//         closeOptionContent,
//         clearSelectedOptionType,
//         level,
//         localData,
//         onDataChange,
//       ]
//     );

//     const handleOperatorUpdate = useCallback(
//       (optionType, selectedValue) => {
//         handleOptionConfirm(optionType, selectedValue, true);
//       },
//       [handleOptionConfirm]
//     );

//     const handleCloseOptionContent = useCallback(() => {
//       closeOptionContent();
//       clearSelectedOptionType();
//     }, [closeOptionContent, clearSelectedOptionType]);

//     const handleAddChild = useCallback(() => {
//       if (level >= maxLevels) {
//         return;
//       }

//       const newChild = {
//         id: `relationship-${Date.now()}-${Math.random()}`,
//         level: level + 1,
//         selectedOption: "",
//         children: [],
//       };

//       const updatedData = {
//         ...localData,
//         children: [...(localData.children || []), newChild],
//       };

//       setLocalData(updatedData);
//       onDataChange(updatedData);
//     }, [level, localData, onDataChange, maxLevels]);

//     const handleRemove = useCallback(() => {
//       if (!isFirstLevel) {
//         onDataChange(null);
//       }
//     }, [isFirstLevel, onDataChange]);

//     const handleOptionChange = useCallback(
//       (option) => {
//         const updatedData = {
//           ...localData,
//           selectedOption: option,
//         };

//         setLocalData(updatedData);
//         onDataChange(updatedData);
//       },
//       [localData, onDataChange]
//     );

//     const handleChildDataChange = useCallback(
//       (childData, childIndex) => {
//         if (childData === null) {
//           const newChildren = localData.children.filter(
//             (_, i) => i !== childIndex
//           );
//           const updatedData = {
//             ...localData,
//             children: newChildren,
//           };

//           setLocalData(updatedData);
//           onDataChange(updatedData);
//         } else {
//           const newChildren = [...localData.children];
//           newChildren[childIndex] = childData;
//           const updatedData = {
//             ...localData,
//             children: newChildren,
//           };

//           setLocalData(updatedData);
//           onDataChange(updatedData);
//         }
//       },
//       [localData, onDataChange]
//     );

//     const isFirstInLevel = isFirstSibling;
//     const isLastInLevel = isLastSibling;
//     const hasMultipleSiblings = totalSiblingsInLevel > 1;
//     const hasChildren = localData.children && localData.children.length > 0;

//     const firstOpenCloseOperationActive = isFirstInLevel && !hasChildren;

//     const secondOpenCloseOperationActive =
//       (totalSiblingsInLevel === 1 || isLastInLevel) && !hasChildren;

//     const thirdOpenCloseOperationVisible = hasMultipleSiblings;

//     const typeIcons = {
//       contacts: <ContactIconColor />,
//       docs: <DocIconColor />,
//       assets: <AssetIconColor />,
//       blank: <TableIconColor />,
//     };
//     const comparasionsIcons = {
//       equalTo: <IconIgualA />,
//       exactlyEqual: <IconExactamenteIgual />,
//       notEqualTo: <IconDistintoDe />,
//       greaterThan: <IconMayorQue />,
//       lessThan: <IconMenorQue />,
//       greaterThanOrEqual: <IconMayorIgual />,
//       lessThanOrEqual: <IconMenorIgual />,
//       booleanTrue: <IconEsVerdadero />,
//       booleanFalse: <IconEsFalso />,
//       between: <IconEntre />,
//       notInRange: <IconDistintoDeRango />,
//       inList: <IconEnLista />,
//       notInList: <IconNoEnLista />,
//       matchesAny: <IconCoincideConAlguna />,
//       matchesAll: <IconCoincideConTodos />,
//       contains: <IconContiene />,
//       doesNotContain: <IconNoContiene />,
//       startsWith: <IconEmpiezaCon />,
//       endsWith: <IconTerminaCon />,
//       regularExpression: <IconExpresionRegular />,
//       lengthEqualTo: <IconLongitudIgualA />,
//       lengthGreaterThan: <IconLongitudMayorQue />,
//       lengthLessThan: <IconLongitudMenorQue />,
//       lengthWithinRange: <IconLongitudDentro />,
//       isUppercase: <IconEsMayuscula />,
//       isLowercase: <IconEsMinuscula />,
//       onSpecificDate: <IconEnFechaEspecifica />,
//       before: <IconAntesDe />,
//       after: <IconDespuesDe />,
//       betweenDates: <IconEntreFechas />,
//       dayOfWeek: <IconDiaDeLaSemana />,
//       isToday: <IconEsHoy />,
//       isYesterday: <IconEsAyer />,
//       isTomorrow: <IconEsMañana />,
//       thisWeek: <IconEstaSemana />,
//       thisMonth: <IconEsteMes />,
//       thisYear: <IconEsteAño />,
//       isNull: <IconEsNulo />,
//       isNotNull: <IconNoEsNulo />,
//       isEmpty: <IconEstaVacio />,
//       isNotEmpty: <IconNoEstaVacio />,
//       verifyValueExistence: <IconVerificarExistencia />,
//       numericComparisonAsText: <IconComparacionNumerica />,
//       parseDateFromText: <IconParsearFecha />,
//       roundedEqualTo: <IconRedondeoIgualA />,
//       truncatedEqualTo: <IconTruncadoIgualA />,
//       prompt: <IconPrompt />,
//     };

//     return (
//       <div
//         className={`${styles.relationship} ${styles[`relationshipLevel${level}`]} ${styles.relationshipMain}`}
//       >
//         <div className={styles.relationshipHeader} ref={headerRef}>
//           {!showButtonsOptions && (
//             <>
//               {isFirstLevel && hasChildren && (
//                 <div
//                   className={`${styles.openCloseOperation} ${styles.firstOpenCloseOperation} ${!isFirstInLevel ? styles.disabled : ""}`}
//                 >
//                   (
//                 </div>
//               )}
//               {!isFirstLevel && (
//                 <div className={styles.grabHandle}>
//                   <IconGrab />
//                 </div>
//               )}
//               {!isFirstLevel && (
//                 <div
//                   className={`${styles.openCloseOperation} ${styles.secondOpenCloseOperation} ${!secondOpenCloseOperationActive ? styles.disabled : ""}`}
//                 >
//                   (
//                 </div>
//               )}

//               <div
//                 className={styles.relationshipDropdownContainer}
//                 onClick={() => {
//                   setSelectedOptionType(
//                     localData?.comparasionData?.type || "variable"
//                   );
//                   window.isUpdatingComparasion = true;
//                   openOptionContent(data.id);
//                 }}
//                 style={{ cursor: "pointer" }}
//               >
//                 {localData?.comparasionData?.type !== "constant" &&
//                   localData?.comparasionData?.type !== "value" && (
//                     <div
//                       className={`${styles.relationshipDropdownIcon} ${!localData?.comparasionData?.tableType ? styles.defaultIcon : styles.customIcon}`}
//                       style={{ color: localData?.comparasionData?.color }}
//                     >
//                       {typeIcons[localData?.comparasionData?.tableType] || (
//                         <IconClock />
//                       )}
//                     </div>
//                   )}
//                 {localData?.comparasionData?.tableName ||
//                   localData?.comparasionData?.name ||
//                   "table/Variable"}{" "}
//                 {localData?.comparasionData?.variableName &&
//                   `/ ${localData?.comparasionData?.variableName || localData?.comparasionData?.name}`}
//               </div>

//               {localData?.rightComparasionData && (
//                 <div className={styles.rightOperatorContainer}>
//                   <div
//                     className={styles.relationshipDropdownContainer}
//                     onClick={() => {
//                       setSelectedOptionType(
//                         localData?.rightComparasionData?.type || "variable"
//                       );
//                       window.isUpdatingRightComparasion = true;
//                       openOptionContent(data.id);
//                     }}
//                     style={{ cursor: "pointer" }}
//                   >
//                     {localData?.rightComparasionData?.type !== "constant" &&
//                       localData?.rightComparasionData?.type !== "value" && (
//                         <div
//                           style={{ color: localData?.rightComparasionData?.color }}
//                         >
//                           {comparasionsIcons[localData.rightComparasionData.name]}
//                           {typeIcons[localData.rightComparasionData.tableType]}
//                         </div>
//                       )}
//                     <span>
//                       {localData?.rightComparasionData?.variableName ||
//                         localData?.rightComparasionData?.name}
//                     </span>
//                   </div>
//                 </div>
//               )}

//               {!isFirstLevel && (
//                 <DeleteButton
//                   action={() => handleRemove()}
//                   customStyleAssetLine={{
//                     height: "20px",
//                     minWidth: "20px",
//                     maxWidth: "20px",
//                   }}
//                 />
//               )}
//             </>
//           )}

//           <div
//             className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ""}`}
//             onClick={
//               showButtonsOptions ? closeButtonsOptions : openButtonsOptions
//             }
//             title={
//               level >= maxLevels
//                 ? `No se pueden agregar más niveles (máximo: ${maxLevels})`
//                 : showButtonsOptions
//                   ? "Cerrar opciones"
//                   : `Agregar relación de nivel ${level + 1}`
//             }
//             style={{
//               opacity: level >= maxLevels ? 0.5 : 1,
//               cursor: level >= maxLevels ? "not-allowed" : "pointer",
//             }}
//           >
//             <IconPlus />
//           </div>

//           {showButtonsOptions && (
//             <ButtonOptions
//               showButtonsOptions={showButtonsOptions}
//               buttonOptions={buttonOptions}
//               onButtonClick={handleButtonOptionClick}
//               onClose={closeButtonsOptions}
//             />
//           )}

//           {isOptionContentOpen && (
//             <OptionContent
//               selectedOption={selectedOption}
//               onClose={handleCloseOptionContent}
//               onConfirm={handleOptionConfirm}
//               customContent={customContent}
//               onOperatorSelect={handleOptionConfirm}
//               position={{
//                 top: "100%",
//                 left: "0",
//               }}
//               labels={labels}
//               triggerElement={headerRef.current}
//             />
//           )}
//         </div>

//         {localData.children && localData.children.length > 0 && (
//           <div className={styles.relationshipChildren}>
//             {localData.children.map((child, index) => {
//               const isLastChild = index === localData.children.length - 1;
//               const lastChildHasChildren =
//                 isLastChild && child.children && child.children.length > 0;

//               return (
//                 <SortableRelationship
//                   key={
//                     child.id ||
//                     `${level}-${index}-${child.selectedOption || "empty"}`
//                   }
//                   id={
//                     child.id ||
//                     `child-${index}-${child.selectedOption || "empty"}`
//                   }
//                   level={level + 1}
//                   data={child}
//                   onDataChange={(change) =>
//                     handleChildDataChange(change, index)
//                   }
//                   onMoveRelationship={onMoveRelationship}
//                   maxLevels={maxLevels}
//                   customContent={customContent}
//                   isFirstSibling={index === 0}
//                   isLastSibling={isLastChild}
//                   hasSiblings={localData.children.length > 1}
//                   totalSiblingsInLevel={localData.children.length}
//                   lastSiblingHasChildren={lastChildHasChildren}
//                 />
//               );
//             })}
//           </div>
//         )}

//         {isFirstLevel && hasChildren && (
//           <div
//             className={`${styles.openCloseOperation} ${styles.thirdOpenCloseOperation}`}
//             style={{ marginLeft: `${(level - 1) * 27}px` }}
//           >
//             )
//           </div>
//         )}
//       </div>
//     );
//   }
// );

// Relationship.displayName = "Relationship";

const RelationshipsFormulas = ({
  parameterData,
  handleChange,
  maxLevels = 2,
  customContent = {},
  labels,
  type = "default",
  blockScrollClasses = ['formAutomateContainer'],
  maxVariables = 20
}) => {
  const { t } = useTranslation();
  const [relationships, setRelationships] = useState(() => {
    // Determinar el tipo de relación y obtener el relationships correspondiente
    const relationshipType = parameterData?.databaseRelationship;
    let relationshipsKey = "relationships"; // Por defecto

    if (relationshipType === "Uno a Uno" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
      relationshipsKey = "oneToOneRelationships";
    } else if (relationshipType === "Uno a Muchos" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
      relationshipsKey = "oneToManyRelationships";
    } else if (relationshipType === "Muchos a Muchos" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
      relationshipsKey = "manyToManyRelationships";
    }

    if (parameterData?.[relationshipsKey]) {
      return parameterData[relationshipsKey];
    }

    return {
      id: "main-relationship",
      level: 1,
      selectedOption: parameterData?.oneToOneSelectedOption || "",
      children: [],
    };
  });

  const [mainSelectedOption, setMainSelectedOption] = useState(null);

  // Función para contar las variables por ID en las relaciones
  const countVariables = useCallback((data) => {
    let count = 0;
    
    // Contar solo si existe un ID (indica que hay una relación/variable)
    if (data.id && data.id !== "main-relationship") {
      count++;
    }
    
    if (data.children && data.children.length > 0) {
      data.children.forEach(child => {
        count += countVariables(child);
      });
    }
    
    return count;
  }, []);

  const currentVariableCount = countVariables(relationships);

  const handleMainOptionConfirm = useCallback((optionType, selectedValue) => {
    console.log('seleccionadno este tipo:',optionType)
    console.log('seleccionado este valor:',selectedValue)
    if (
      (optionType === "comparasion" ||
        optionType === "logical" ||
        optionType === "action" ||
        optionType === "variable" ||
        optionType === "constant" ||
        optionType === "value" ||
        optionType === "rules") &&
      selectedValue
    ) {
      // Verificar límite de variables solo si se está agregando una variable
      if (optionType === "variable" && currentVariableCount >= maxVariables) {
        console.warn(`Se ha alcanzado el límite máximo de ${maxVariables} variables`);
        setMainSelectedOption(null);
        return;
      }

      const newChild = {
        id: `relationship-${Date.now()}-${Math.random()}`,
        level: 2,
        selectedOption: selectedValue.name,
        comparasionData: {
          ...selectedValue,
          type: optionType,
        },
        children: [],
      };

      setRelationships((prev) => ({
        ...prev,
        children: [...(prev.children || []), newChild],
      }));
    }

    setMainSelectedOption(null);
  }, [currentVariableCount, maxVariables]);

  const handleCloseMainOption = useCallback(() => {
    setMainSelectedOption(null);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  const moveRelationship = useCallback(
    (draggedId, targetId) => {
      if (draggedId === targetId) return;

      const findRelationship = (data, id) => {
        if (data.id === id) return data;
        if (data.children) {
          for (let child of data.children) {
            const found = findRelationship(child, id);
            if (found) return found;
          }
        }
        return null;
      };

      const removeRelationship = (data, id) => {
        if (data.children) {
          const index = data.children.findIndex((child) => child.id === id);
          if (index !== -1) {
            data.children.splice(index, 1);
            return true;
          }
          for (let child of data.children) {
            if (removeRelationship(child, id)) return true;
          }
        }
        return false;
      };

      const addRelationshipToTarget = (data, targetId, relationshipToAdd) => {
        if (data.id === targetId) {
          if (!data.children) data.children = [];
          const newRelationship = {
            ...relationshipToAdd,
            level: data.level + 1,
            children: relationshipToAdd.children || [],
          };
          data.children.push(newRelationship);
          return true;
        }
        if (data.children) {
          for (let child of data.children) {
            if (addRelationshipToTarget(child, targetId, relationshipToAdd)) {
              return true;
            }
          }
        }
        return false;
      };

      const draggedRelationship = findRelationship(relationships, draggedId);
      if (!draggedRelationship) return;

      const newRelationships = JSON.parse(JSON.stringify(relationships));

      removeRelationship(newRelationships, draggedId);

      addRelationshipToTarget(newRelationships, targetId, draggedRelationship);

      const updateLevels = (data, level) => {
        data.level = level;
        if (data.children) {
          data.children.forEach((child) => updateLevels(child, level + 1));
        }
      };
      updateLevels(newRelationships, 1);

      setRelationships(newRelationships);
    },
    [relationships]
  );

  const addFirstLevelRelationship = useCallback(() => {
    if (maxLevels < 1) {
      return;
    }

    const newRelationship = {
      id: `relationship-${Date.now()}-${Math.random()}`,
      level: 1,
      selectedOption: "",
      children: [],
    };

    setRelationships((prev) => ({
      ...prev,
      children: [...(prev.children || []), newRelationship],
    }));
  }, [maxLevels]);

  const updateMainRelationship = useCallback(
    (newData) => {
      if (newData === null) {
        return;
      }

      setRelationships(newData);

      // Determinar el tipo de relación y actualizar el relationships correspondiente
      const relationshipType = parameterData?.databaseRelationship;
      let relationshipsKey = "relationships"; // Por defecto

      if (relationshipType === "Uno a Uno" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
        relationshipsKey = "oneToOneRelationships";
      } else if (relationshipType === "Uno a Muchos" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
        relationshipsKey = "oneToManyRelationships";
      } else if (relationshipType === "Muchos a Muchos" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
        relationshipsKey = "manyToManyRelationships";
      }

      // Actualizar las relationships
      handleChange({
        name: relationshipsKey,
        newValue: newData,
      });

      // Generar y actualizar el formulaString inmediatamente
      const formulaString = generateFormulaString(newData);
      let formulaStringName = "formulaString"; // Por defecto

      if (relationshipType === "Uno a Uno" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
        formulaStringName = "oneToOneFormulaString";
      } else if (relationshipType === "Uno a Muchos" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
        formulaStringName = "oneToManyFormulaString";
      } else if (relationshipType === "Muchos a Muchos" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
        formulaStringName = "manyToManyFormulaString";
      }

      handleChange({
        name: formulaStringName,
        newValue: formulaString,
      });

      if (newData.selectedOption !== relationships.selectedOption) {
        handleChange({
          name: "oneToOneSelectedOption",
          newValue: newData.selectedOption,
        });
      }
    },
    [relationships.selectedOption, handleChange, parameterData?.databaseRelationship]
  );

  useEffect(() => {
    // Determinar el tipo de relación y obtener el relationships correspondiente
    const relationshipType = parameterData?.databaseRelationship;
    let relationshipsKey = "relationships"; // Por defecto

    if (relationshipType === "Uno a Uno" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
      relationshipsKey = "oneToOneRelationships";
    } else if (relationshipType === "Uno a Muchos" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
      relationshipsKey = "oneToManyRelationships";
    } else if (relationshipType === "Muchos a Muchos" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
      relationshipsKey = "manyToManyRelationships";
    }

    if (parameterData?.[relationshipsKey]) {
      setRelationships(parameterData[relationshipsKey]);
    } else if (
      parameterData?.oneToOneSelectedOption &&
      !relationships.selectedOption
    ) {
      setRelationships((prev) => ({
        ...prev,
        selectedOption: parameterData.oneToOneSelectedOption,
      }));
    }
  }, [
    parameterData?.oneToOneRelationships,
    parameterData?.oneToManyRelationships,
    parameterData?.manyToManyRelationships,
    parameterData?.oneToOneSelectedOption,
    relationships.selectedOption,
    parameterData?.databaseRelationship,
  ]);

  const generateFormulaString = (data) => {
    if (!data) return "";

    let formula = "";

    const getComparasionString = (comparasionData) => {
      if (!comparasionData) return "";

      if (comparasionData.type === "variable") {
        if (comparasionData.variableName) {
          return `(${comparasionData.tableName}:${comparasionData.variableName})`;
        } else {
          return `(${comparasionData.tableName}:)`;
        }
      } else if (comparasionData.type === "constant") {
        return `(${comparasionData.name})` || `(${comparasionData.displayName})` || "constante";
      } else if (comparasionData.type === "value") {
        return `(${comparasionData.name})` || `(${comparasionData.displayName})` || "valor";
      } else if (comparasionData.type === "rules") {
        return `(${comparasionData.name})` || `(${comparasionData.displayName})` || "regla";
      } else if (comparasionData.type === "automate") {
        return `(${comparasionData.name})` || `(${comparasionData.displayName})` || "automate";
      } else if (comparasionData.type === "logical") {
        // Para operadores lógicos, usar el nombre con espacios en blanco
        const logicalName = comparasionData.name || comparasionData.displayName || "logical";
        return ` ${logicalName} `;
      } else if (
        comparasionData.type === "comparasion" ||
        comparasionData.type === "action"
      ) {
        return (
          comparasionData.symbol ||
          comparasionData.name ||
          comparasionData.displayName ||
          "+"
        );
      } else {
        return comparasionData.name || comparasionData.displayName || "comparasion";
      }
    };

    if (data.comparasionData) {
      formula += getComparasionString(data.comparasionData);
    }

    if (data.rightComparasionData) {
      const comparasion = getComparasionString(data.rightComparasionData);
      formula += comparasion;
    }

    if (data.rightLogicalData) {
      const logical = getComparasionString(data.rightLogicalData);
      formula += logical;
    }

    if (data.children && data.children.length > 0) {
      formula += "(";
      data.children.forEach((child, index) => {
        if (index > 0) {
          formula += "  "; // Comparasion por defecto entre children
        }
        formula += generateFormulaString(child);
      });
      formula += ")";
    }

    return formula;
  };

  useEffect(() => {
    // Determinar el tipo de relación y obtener las claves correspondientes
    const relationshipType = parameterData?.databaseRelationship;
    let relationshipsKey = "relationships"; // Por defecto
    let formulaStringName = "formulaString"; // Por defecto

    if (relationshipType === "Uno a Uno" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
      relationshipsKey = "oneToOneRelationships";
      formulaStringName = "oneToOneFormulaString";
    } else if (relationshipType === "Uno a Muchos" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
      relationshipsKey = "oneToManyRelationships";
      formulaStringName = "oneToManyFormulaString";
    } else if (relationshipType === "Muchos a Muchos" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
      relationshipsKey = "manyToManyRelationships";
      formulaStringName = "manyToManyFormulaString";
    }

    // Actualizar las relationships solo si han cambiado realmente
    const currentRelationships = parameterData?.[relationshipsKey];
    if (
      currentRelationships &&
      JSON.stringify(currentRelationships) !== JSON.stringify(relationships)
    ) {
      handleChange({
        name: relationshipsKey,
        newValue: relationships,
      });
    }

    // Generar y actualizar el formulaString
    const formulaString = generateFormulaString(relationships);

    console.log("formulaString generado:", formulaString);
    console.log("relationships actuales:", relationships);
    console.log("tipo de relación:", relationshipType);
    console.log("clave de formulaString:", formulaStringName);
    
    // Actualizar el formulaString correspondiente
    handleChange({
      name: formulaStringName,
      newValue: formulaString,
    });
  }, [relationships, parameterData?.databaseRelationship]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={(event) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
          moveRelationship(active.id, over.id);
        }
      }}
    >
      <OptionsProvider>
        <div className={styles.relationshipsFormulasContainer}>
          <Relationship
            level={1}
            data={relationships}
            onDataChange={updateMainRelationship}
            isFirstLevel={true}
            onMoveRelationship={moveRelationship}
            maxLevels={maxLevels}
            customContent={customContent}
            isFirstSibling={true}
            isLastSibling={true}
            hasSiblings={false}
            labels={labels}
            totalSiblingsInLevel={1}
            blockScrollClasses={blockScrollClasses}
            lastSiblingHasChildren={
              relationships.children && relationships.children.length > 0
            }
            type={type}
            maxVariables={maxVariables}
            currentVariableCount={currentVariableCount}
          />

          {mainSelectedOption && (
            <OptionContent
              selectedOption={mainSelectedOption}
              onClose={handleCloseMainOption}
              onConfirm={handleMainOptionConfirm}
              customContent={customContent}
              onOperatorSelect={handleMainOptionConfirm}
              labels={labels}
              position={{
                top: "50px",
                left: "20px",
              }}
              blockScrollClasses={blockScrollClasses}
            />
          )}
        </div>
      </OptionsProvider>
    </DndContext>
  );
};

export default RelationshipsFormulas;
