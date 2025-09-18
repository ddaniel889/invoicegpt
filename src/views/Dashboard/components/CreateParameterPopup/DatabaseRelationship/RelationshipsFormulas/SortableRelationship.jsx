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
  import { ReactComponent as IconOperator } from "../../../../assets/OperatorIcon.svg";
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
  import Relationship from "./Relationship";
import { ButtonOptions, useButtonOptions } from "./RelationshipsFormulas";

const SortableRelationship = React.memo(
    ({
      id,
      level,
      data,
      onDataChange,
      isFirstLevel = false,
      onMoveRelationship,
      maxLevels = 2,
      customContent,
      isFirstSibling = false,
      isLastSibling = false,
      hasSiblings = false,
      totalSiblingsInLevel = 1,
      lastSiblingHasChildren = false,
      labels,
      type = "default",
      blockScrollClasses,
      maxVariables = 20,
      currentVariableCount = 0
    }) => {
      const [isOver, setIsOver] = useState(false);
      const { t } = useTranslation();
      const [localData, setLocalData] = useState(data);
      const {
        showButtonsOptions,
        selectedOption,
        buttonOptions,
        handleButtonOptionClick,
        closeButtonsOptions,
        openButtonsOptions,
        closeOptionContent,
        isOptionContentOpen,
        clearSelectedOptionType,
        setSelectedOptionType,
        openOptionContent,
      } = useButtonOptions(id, !!localData?.rightOperatorData, type, maxVariables, currentVariableCount);
  
      const headerRef = useRef(null);
  
      useEffect(() => {
        const handleClickOutside = (event) => {
          if (
            showButtonsOptions &&
            headerRef.current &&
            !headerRef.current.contains(event.target)
          ) {
            closeButtonsOptions();
          }
        };
  
        if (showButtonsOptions) {
          document.addEventListener("mousedown", handleClickOutside);
        }
  
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }, [showButtonsOptions, closeButtonsOptions]);
  
      const handleOptionConfirm = useCallback(
        (optionType, selectedValue) => {
          const isUpdatingOperator = window.isUpdatingOperator || false;
          const isUpdatingRightOperator = window.isUpdatingRightOperator || false;
          console.log("isUpdatingOperator", isUpdatingOperator);
          console.log("isUpdatingRightOperator", isUpdatingRightOperator);
  
          if (
            (optionType === "operator" ||
              optionType === "action" ||
              optionType === "variable" ||
              optionType === "constant" ||
              optionType === "value" ||
              optionType === "rules") &&
            selectedValue
          ) {
            if (isUpdatingRightOperator) {
              const updatedData = {
                ...localData,
                rightOperatorData: {
                  ...selectedValue,
                  type: optionType,
                },
              };
  
              setLocalData(updatedData);
              onDataChange(updatedData);
            } else if (isUpdatingOperator) {
              if (
                optionType === "variable" &&
                localData.operatorData &&
                localData.operatorData.type !== "variable"
              ) {
                const updatedData = {
                  ...localData,
                  operatorData: {
                    ...localData.operatorData,
                    tableName:
                      selectedValue.table?.name ||
                      selectedValue.table?.title ||
                      selectedValue.tableName ||
                      "",
                    tableIcon: selectedValue.tableIcon,
                    tableColor: selectedValue.table?.color || selectedValue.color,
                  },
                };
  
                setLocalData(updatedData);
                onDataChange(updatedData);
              } else {
                const updatedData = {
                  ...localData,
                  operatorData: {
                    ...selectedValue,
  
                    type: optionType,
                  },
                };
  
                setLocalData(updatedData);
                onDataChange(updatedData);
              }
            } else {
              if (optionType === "operator" || optionType === "action") {
                const updatedData = {
                  ...localData,
                  rightOperatorData: {
                    ...selectedValue,
                    type: optionType,
                  },
                };
  
                setLocalData(updatedData);
                onDataChange(updatedData);
              } else {
                const newChild = {
                  id: `relationship-${Date.now()}-${Math.random()}`,
                  level: level + 1,
                  selectedOption: selectedValue.name || selectedValue.displayName,
                  operatorData: {
                    ...selectedValue,
                    type: optionType,
                  },
                  children: [],
                };
  
                const updatedData = {
                  ...localData,
                  children: [...(localData.children || []), newChild],
                };
  
                setLocalData(updatedData);
                onDataChange(updatedData);
              }
            }
          }
  
          closeOptionContent();
          clearSelectedOptionType();
          window.isUpdatingOperator = false;
          window.isUpdatingRightOperator = false;
        },
        [
          closeOptionContent,
          clearSelectedOptionType,
          level,
          localData,
          onDataChange,
        ]
      );
  
      const handleOperatorUpdate = useCallback(
        (optionType, selectedValue) => {
          handleOptionConfirm(optionType, selectedValue, true);
        },
        [handleOptionConfirm]
      );
  
      const handleCloseOptionContent = useCallback(() => {
        closeOptionContent();
        clearSelectedOptionType();
      }, [closeOptionContent, clearSelectedOptionType]);
  
      const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
      } = useSortable({ id });
  
      const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      };
  
      useEffect(() => {
        setLocalData(data);
      }, [data]);
  
      const handleAddChild = useCallback(() => {
        if (level >= maxLevels) {
          return;
        }
  
        const newChild = {
          id: `relationship-${Date.now()}-${Math.random()}`,
          level: level + 1,
          selectedOption: "",
          children: [],
        };
  
        const updatedData = {
          ...localData,
          children: [...(localData.children || []), newChild],
        };
  
        setLocalData(updatedData);
        onDataChange(updatedData);
      }, [level, localData, onDataChange, maxLevels]);
  
      const handleRemove = useCallback(() => {
        if (!isFirstLevel) {
          onDataChange(null);
        }
      }, [isFirstLevel, onDataChange]);

      const handleRemoveOperatorData = useCallback(() => {
        const updatedData = {
          ...localData,
          operatorData: null,
        };
        setLocalData(updatedData);
        onDataChange(updatedData);
      }, [localData, onDataChange]);

      const handleRemoveRightOperatorData = useCallback(() => {
        const updatedData = {
          ...localData,
          rightOperatorData: null,
        };
        setLocalData(updatedData);
        onDataChange(updatedData);
      }, [localData, onDataChange]);
  
      const handleOptionChange = useCallback(
        (option) => {
          const updatedData = {
            ...localData,
            selectedOption: option,
          };
  
          setLocalData(updatedData);
          onDataChange(updatedData);
        },
        [localData, onDataChange]
      );
  
      const handleChildDataChange = useCallback(
        (childData, childIndex) => {
          if (childData === null) {
            const newChildren = localData.children.filter(
              (_, i) => i !== childIndex
            );
            const updatedData = {
              ...localData,
              children: newChildren,
            };
  
            setLocalData(updatedData);
            onDataChange(updatedData);
          } else {
            const newChildren = [...localData.children];
            newChildren[childIndex] = childData;
            const updatedData = {
              ...localData,
              children: newChildren,
            };
  
            setLocalData(updatedData);
            onDataChange(updatedData);
          }
        },
        [localData, onDataChange]
      );
  
      const handleDrop = useCallback(
        (droppedId) => {
          if (droppedId !== id && !isFirstLevel) {
            onMoveRelationship(droppedId, id);
          }
        },
        [id, isFirstLevel, onMoveRelationship]
      );
  
      const isFirstInLevel = isFirstSibling;
      const isLastInLevel = isLastSibling;
      const hasMultipleSiblings = totalSiblingsInLevel > 1;
      const hasChildren = localData.children && localData.children.length > 0;
  
      const firstOpenCloseOperationActive = isFirstInLevel;
  
      const secondOpenCloseOperationActive =
        (totalSiblingsInLevel === 1 || isLastInLevel) && !hasChildren;
  
      const thirdOpenCloseOperationVisible =
        (hasMultipleSiblings && lastSiblingHasChildren) || hasChildren;
      const typeIcons = {
        contacts: <ContactIconColor />,
        docs: <DocIconColor />,
        assets: <AssetIconColor />,
        blank: <TableIconColor />,
      };
  
      const typeVariable = {
        textBox: <TextBoxIcon style={{ fill: '#656b74' }}/>,
        number: <NumberIcon style={{ fill: '#656b74' }}/>,
        unitOfMeasurement: <UnitOfMeasurementIcon style={{ fill: '#656b74' }}/>,
        amount: <AmountIcon style={{ fill: '#656b74' }}/>,
        percentage: <PercentageIcon style={{ fill: '#656b74' }}/>,
        email: <EmailIcon style={{ fill: '#656b74' }}/>,
        url: <UrlIcon style={{ fill: '#656b74' }}/>,
        phone: <PhoneIcon style={{ fill: '#656b74' }}/>,
        date: <DateIcon style={{ fill: '#656b74' }}/>,
        hour: <DateIcon style={{ fill: '#656b74' }}/>,
        dateAndHour: <DateIcon style={{ fill: '#656b74' }}/>,
        chronometer: <ChronometerIcon style={{ fill: '#656b74' }}/>,
        richTextEditor: <ChronometerIcon style={{ fill: '#656b74' }}/>,
        tag: <TagIcon style={{ fill: '#656b74' }}/>,
        html: <TagIcon style={{ fill: '#656b74' }}/>,
        array: <TagIcon style={{ fill: '#656b74' }}/>,
        object: <TagIcon style={{ fill: '#656b74' }}/>,
        filesMedia: <FilesMediaIcon style={{ fill: '#656b74' }}/>,
        voiceRecorder: <VoiceRecorderIcon style={{ fill: '#656b74' }}/>,
        checklist: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        json: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        xml: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        currency: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        uuid: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        qr: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        barCode: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        digitalSignature: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        coordinates: <ChecklistIcon style={{ fill: '#656b74' }}/>,
        location: <LocationIcon style={{ fill: '#656b74' }}/>,
        colorList: <ContactIdentification style={{ fill: '#656b74' }}/>,
        status: <StatusIcon style={{ fill: '#656b74' }}/>,
        contact: <ContactIcon style={{ fill: '#656b74' }}/>,
        asset: <AssetIcon style={{ fill: '#656b74' }}/>,
        language: <LanguageIcon style={{ fill: '#656b74' }}/>,
        audio: <LanguageIcon style={{ fill: '#656b74' }}/>,
        formula: <FormulaIcon style={{ fill: '#656b74' }}/>,
        assessment: <AssessmentIcon style={{ fill: '#656b74' }}/>,
      };
  
      const operatorsIcons = {
        equalTo: <IconIgualA />,
        exactlyEqual: <IconExactamenteIgual />,
        notEqualTo: <IconDistintoDe />,
        greaterThan: <IconMayorQue />,
        lessThan: <IconMenorQue />,
        greaterThanOrEqual: <IconMayorIgual />,
        lessThanOrEqual: <IconMenorIgual />,
        booleanTrue: <IconEsVerdadero />,
        booleanFalse: <IconEsFalso />,
        between: <IconEntre />,
        notInRange: <IconDistintoDeRango />,
        inList: <IconEnLista />,
        notInList: <IconNoEnLista />,
        matchesAny: <IconCoincideConAlguna />,
        matchesAll: <IconCoincideConTodos />,
        contains: <IconContiene />,
        doesNotContain: <IconNoContiene />,
        startsWith: <IconEmpiezaCon />,
        endsWith: <IconTerminaCon />,
        regularExpression: <IconExpresionRegular />,
        lengthEqualTo: <IconLongitudIgualA />,
        lengthGreaterThan: <IconLongitudMayorQue />,
        lengthLessThan: <IconLongitudMenorQue />,
        lengthWithinRange: <IconLongitudDentro />,
        isUppercase: <IconEsMayuscula />,
        isLowercase: <IconEsMinuscula />,
        onSpecificDate: <IconEnFechaEspecifica />,
        before: <IconAntesDe />,
        after: <IconDespuesDe />,
        betweenDates: <IconEntreFechas />,
        dayOfWeek: <IconDiaDeLaSemana />,
        isToday: <IconEsHoy />,
        isYesterday: <IconEsAyer />,
        isTomorrow: <IconEsMañana />,
        thisWeek: <IconEstaSemana />,
        thisMonth: <IconEsteMes />,
        thisYear: <IconEsteAño />,
        isNull: <IconEsNulo />,
        isNotNull: <IconNoEsNulo />,
        isEmpty: <IconEstaVacio />,
        isNotEmpty: <IconNoEstaVacio />,
        verifyValueExistence: <IconVerificarExistencia />,
        numericComparisonAsText: <IconComparacionNumerica />,
        parseDateFromText: <IconParsearFecha />,
        roundedEqualTo: <IconRedondeoIgualA />,
        truncatedEqualTo: <IconTruncadoIgualA />,
        prompt: <IconPrompt />,
      };
  
  
      // console.log('localData',localData)
      return (
        <div
          ref={setNodeRef}
          className={`${styles.relationship} ${styles[`relationshipLevel${level}`]}`}
          data-dragging={isDragging}
          data-over={isOver}
          onDragEnter={() => setIsOver(true)}
          onDragLeave={() => setIsOver(false)}
          style={{ marginLeft: `${(level - 1) * 30}px`, ...style }}
        >
          <div className={styles.relationshipHeader} ref={headerRef}>
            {!showButtonsOptions && (
              <>
                {!isFirstLevel && (
                  <div
                    className={styles.grabHandle}
                    {...attributes}
                    {...listeners}
                    style={{ cursor: "grab" }}
                  >
                    <IconGrab />
                  </div>
                )}
                <div
                  className={`${styles.openCloseOperation} ${styles.firstOpenCloseOperation} ${!firstOpenCloseOperationActive ? styles.disabled : ""}`}
                >
                  (
                </div>
  
                <div
                  className={styles.relationshipDropdownContainer}
                  onClick={() => {
                    setSelectedOptionType(
                      localData?.operatorData?.type || "variable"
                    );
                    window.isUpdatingOperator = true;
                    openOptionContent(data.id);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {localData?.operatorData?.type !== "constant" &&
                    localData?.operatorData?.type !== "rules" &&
                    (
                      <div
                        className={`${styles.relationshipDropdownIcon} ${!localData?.operatorData?.tableType ? styles.defaultIcon : styles.customIcon}`}
                        style={{
                          color: localData?.operatorData?.variableName 
                            ? ('#656b74')
                            : (localData?.operatorData?.tableColor || localData?.operatorData?.color),
                            fill: localData?.operatorData?.variableName 
                            ? ('#656b74')
                            : (localData?.operatorData?.tableColor || localData?.operatorData?.color)
                        }}
                      >
                        {typeVariable[localData?.operatorData?.variableType] || typeIcons[localData?.operatorData?.tableType] || (
                          <IconClock />
                        )}
                      </div>
                    )}
                  {localData?.operatorData?.tableName ||
                    localData?.operatorData?.name ||
                    "table/Variable"}{" "}
                  {localData?.operatorData?.variableName &&
                    `/ ${localData?.operatorData?.variableName || localData?.operatorData?.name}`}
                    <DeleteButton action={handleRemoveOperatorData}/>
                </div>
                {localData?.rightOperatorData && (
                  <div className={styles.rightOperatorContainer}>
                    <div
                      className={styles.relationshipDropdownContainer}
                      onClick={() => {
                        setSelectedOptionType(
                          localData?.rightOperatorData?.type || "variable"
                        );
                        window.isUpdatingRightOperator = true;
                        openOptionContent(data.id);
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      {localData?.rightOperatorData?.type !== "constant" &&
                        localData?.rightOperatorData?.type !== "value" && (
                          <div
                            style={{
                              color: localData.rightOperatorData.variableName 
                                ? ('#656b74')
                                : (localData.rightOperatorData.tableColor || localData.rightOperatorData.color),
                              fill: localData.rightOperatorData.variableName 
                                ? ('#656b74')
                                : (localData.rightOperatorData.tableColor || localData.rightOperatorData.color),
                                display: 'flex',
                            }}
                          >
                          {operatorsIcons[localData.rightOperatorData.name]}
                            {typeVariable[localData.rightOperatorData.variableType] || typeIcons[localData.rightOperatorData.tableType]}
                          </div>
                        )}
                      <span>
                        {localData.rightOperatorData.variableName ||
                          localData.rightOperatorData.name}
                      </span>
                    <DeleteButton action={handleRemoveRightOperatorData}/>

                    </div>
                  </div>
                )}
  
                <div
                  className={`${styles.openCloseOperation} ${styles.secondOpenCloseOperation} ${!secondOpenCloseOperationActive ? styles.disabled : ""}`}
                >
                  )
                </div>
  
                {!isFirstLevel && (
                  <DeleteButton
                    action={() => handleRemove()}
                    customStyleAssetLine={{
                      height: "20px",
                      minWidth: "20px",
                      maxWidth: "20px",
                    }}
                  />
                )}
              </>
            )}
  
            {level < maxLevels && currentVariableCount < maxVariables && (
              <div
                className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ""}`}
                onClick={
                  showButtonsOptions ? closeButtonsOptions : openButtonsOptions
                }
                title={
                  level >= maxLevels
                    ? `No se pueden agregar más niveles (máximo: ${maxLevels})`
                    : showButtonsOptions
                      ? "Cerrar opciones"
                      : `Agregar relación de nivel ${level + 1}`
                }
                style={{
                  opacity: level >= maxLevels ? 0.5 : 1,
                  cursor: level >= maxLevels ? "not-allowed" : "pointer",
                }}
              >
                <IconPlus />
              </div>
            )}
  
            {showButtonsOptions && (
              <ButtonOptions
                showButtonsOptions={showButtonsOptions}
                buttonOptions={buttonOptions}
                onButtonClick={handleButtonOptionClick}
                onClose={closeButtonsOptions}
              />
            )}
  
            {isOptionContentOpen && (
              <OptionContent
                selectedOption={selectedOption}
                onClose={handleCloseOptionContent}
                onConfirm={handleOptionConfirm}
                customContent={customContent}
                onOperatorSelect={handleOptionConfirm}
                blockScrollClasses={blockScrollClasses}
                labels={labels}
                position={{
                  top: "100%",
                  left: "0",
                }}
                triggerElement={headerRef.current}
              />
            )}
          </div>
  
          {localData.children && localData.children.length > 0 && (
            <div className={styles.relationshipChildren}>
              {localData.children.map((child, index) => {
                const isLastChild = index === localData.children.length - 1;
                const lastChildHasChildren =
                  isLastChild && child.children && child.children.length > 0;
  
                return (
                  <SortableRelationship
                    key={
                      child.id ||
                      `${level}-${index}-${child.selectedOption || "empty"}`
                    }
                    id={child.id || `child-${level}-${index}`}
                    level={level + 1}
                    data={child}
                    onDataChange={(change) =>
                      handleChildDataChange(change, index)
                    }
                    onMoveRelationship={onMoveRelationship}
                    maxLevels={maxLevels}
                    customContent={customContent}
                    isFirstSibling={index === 0}
                    isLastSibling={isLastChild}
                    hasSiblings={localData.children.length > 1}
                    totalSiblingsInLevel={localData.children.length}
                    lastSiblingHasChildren={lastChildHasChildren}
                    labels={labels}
                    type={type}
                    blockScrollClasses={blockScrollClasses}
                    maxVariables={maxVariables}
                    currentVariableCount={currentVariableCount}
                  />
                );
              })}
            </div>
          )}
  
          {thirdOpenCloseOperationVisible && (
            <div
              className={`${styles.openCloseOperation} ${styles.thirdOpenCloseOperation}`}
              style={{ marginLeft: `${(level - 1) * 27}px` }}
            >
              )
            </div>
          )}
        </div>
      );
    }
  );
  
  export default SortableRelationship;
  SortableRelationship.displayName = "SortableRelationship";
  