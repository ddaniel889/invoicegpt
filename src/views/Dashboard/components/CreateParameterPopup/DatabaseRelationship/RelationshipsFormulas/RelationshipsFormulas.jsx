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
const FormulaJSONContext = createContext();

export const useOptionsContext = () => {
  const context = useContext(OptionsContext);
  if (!context) {
    throw new Error("useOptionsContext debe usarse dentro de OptionsProvider");
  }
  return context;
};

export const useFormulaJSONContext = () => {
  const context = useContext(FormulaJSONContext);
  if (!context) {
    throw new Error("useFormulaJSONContext debe usarse dentro de FormulaJSONProvider");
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

export const FormulaJSONProvider = ({ children }) => {
  const [formulaJSON, setFormulaJSON] = useState([]);

  const addToFormulaJSON = useCallback((item) => {
    setFormulaJSON(prev => [...prev, item]);
  }, []);

  const updateFormulaJSON = useCallback((newFormulaJSON) => {
    setFormulaJSON(newFormulaJSON);
  }, []);

  const clearFormulaJSON = useCallback(() => {
    setFormulaJSON([]);
  }, []);

  return (
    <FormulaJSONContext.Provider
      value={{
        formulaJSON,
        addToFormulaJSON,
        updateFormulaJSON,
        clearFormulaJSON,
      }}
    >
      {children}
    </FormulaJSONContext.Provider>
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
    const relationshipType = parameterData?.databaseRelationship;
    let relationshipsKey = "relationships";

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

  const countVariables = useCallback((data) => {
    let count = 0;
    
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

      const relationshipType = parameterData?.databaseRelationship;
      let relationshipsKey = "relationships";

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
    const relationshipType = parameterData?.databaseRelationship;
    let relationshipsKey = "relationships";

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

  const generateFormulaJSON = (data, level = 1) => {
    if (!data) return null;

    const createOperand = (comparasionData) => {
      if (!comparasionData) return null;

      if (comparasionData.type === "variable") {
        return {
          type: "column",
          tableId: comparasionData.table?._id || comparasionData.tableId || `table_${Date.now()}`,
          columnName: comparasionData.variableName || comparasionData.name,
          tableAlias: comparasionData.tableName || comparasionData.table?.name,
          columnAlias: comparasionData.variableName || comparasionData.name,
          source: "local",
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "constant") {
        return {
          type: "constant",
          value: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Constante: ${comparasionData.name}`,
          valueResolved: parseFloat(comparasionData.value) || 0,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "value") {
        return {
          type: "constant",
          value: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Valor: ${comparasionData.name}`,
          valueResolved: parseFloat(comparasionData.value) || 0,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "logical") {
        return {
          type: "logical",
          operator: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Operador lógico: ${comparasionData.name}`,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else if (comparasionData.type === "comparasion" || comparasionData.type === "action") {
        return {
          type: "operator",
          operator: comparasionData.name || comparasionData.displayName,
          symbol: comparasionData.symbol || comparasionData.name,
          description: comparasionData.description || `Operador: ${comparasionData.name}`,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      } else {
        return {
          type: "unknown",
          value: comparasionData.name || comparasionData.displayName,
          description: `Elemento: ${comparasionData.name}`,
          _id: comparasionData._id || `item-${Date.now()}-${Math.random()}`
        };
      }
    };

    // Si es un elemento simple (solo tiene comparasionData y no tiene children)
    if (data.comparasionData && (!data.children || data.children.length === 0)) {
      return createOperand(data.comparasionData);
    }

    // Si tiene children, es una operación compleja
    if (data.children && data.children.length > 0) {
      const operands = [];
      let operator = "and"; // Operador por defecto

      // Determinar el operador basado en los datos disponibles
      if (data.rightLogicalData?.name) {
        operator = data.rightLogicalData.name;
      } else if (data.rightComparasionData?.name) {
        operator = data.rightComparasionData.name;
      } else if (data.comparasionData?.name) {
        operator = data.comparasionData.name;
      }

      // Si tiene comparasionData Y children, el comparasionData es el operando principal
      // y los children son operaciones anidadas
      if (data.comparasionData) {
        const mainOperand = createOperand(data.comparasionData);
        if (mainOperand) {
          // Si el operando principal tiene children, procesarlos recursivamente
          if (data.children && data.children.length > 0) {
            const nestedOperands = [];
            data.children.forEach((child) => {
              const childResult = generateFormulaJSON(child, level + 1);
              if (childResult) {
                nestedOperands.push(childResult);
              }
            });
            
            // Crear una estructura anidada
            mainOperand.operands = nestedOperands;
            mainOperand.operator = operator;
            mainOperand.level = level;
          }
          operands.push(mainOperand);
        }
      } else {
        // Si no tiene comparasionData pero tiene children, procesar los children directamente
        data.children.forEach((child) => {
          const childResult = generateFormulaJSON(child, level + 1);
          if (childResult) {
            operands.push(childResult);
          }
        });
      }

      // Agregar operadores adicionales si existen
      if (data.rightComparasionData) {
        const rightOperand = createOperand(data.rightComparasionData);
        if (rightOperand) operands.push(rightOperand);
      }

      if (data.rightLogicalData) {
        const logicalOperand = createOperand(data.rightLogicalData);
        if (logicalOperand) operands.push(logicalOperand);
      }

      // Si solo hay un operando y no es una operación compleja, devolverlo directamente
      if (operands.length === 1 && !operands[0].operator) {
        return operands[0];
      }

      return {
        operator: operator,
        operands: operands,
        level: level
      };
    }

    // Si solo tiene comparasionData pero no children, es un operando simple
    if (data.comparasionData) {
      return createOperand(data.comparasionData);
    }

    return null;
  };

  useEffect(() => {
    const relationshipType = parameterData?.databaseRelationship;
    let relationshipsKey = "relationships"; 
    let formulaStringName = "formulaString";
    let formulaJSONName = "formulaJSON";

    if (relationshipType === "Uno a Uno" || relationshipType === "One to One" || relationshipType?.includes("oneToOne")) {
      relationshipsKey = "oneToOneRelationships";
      formulaStringName = "oneToOneFormulaString";
      formulaJSONName = "oneToOneFormulaJSON";
    } else if (relationshipType === "Uno a Muchos" || relationshipType === "One to Many" || relationshipType?.includes("oneToMany")) {
      relationshipsKey = "oneToManyRelationships";
      formulaStringName = "oneToManyFormulaString";
      formulaJSONName = "oneToManyFormulaJSON";
    } else if (relationshipType === "Muchos a Muchos" || relationshipType === "Many to Many" || relationshipType?.includes("manyToMany")) {
      relationshipsKey = "manyToManyRelationships";
      formulaStringName = "manyToManyFormulaString";
      formulaJSONName = "manyToManyFormulaJSON";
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

    // Generar y actualizar el formulaJSON
    const formulaJSON = generateFormulaJSON(relationships);

    // Log temporal para mostrar el JSON generado
    // console.log('Datos de relationships para procesar:', JSON.stringify(relationships, null, 2));
    if (formulaJSON && (formulaJSON.operands?.length > 0 || formulaJSON.operator)) {
      console.log('FormulaJSON generado (estructura jerárquica):', JSON.stringify(formulaJSON, null, 2));
    } else {
      console.log('No se pudo generar formulaJSON o está vacío');
    }

    handleChange({
      name: formulaStringName,
      newValue: formulaString,
    });

    handleChange({
      name: formulaJSONName,
      newValue: formulaJSON,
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
        <FormulaJSONProvider>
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
        </FormulaJSONProvider>
      </OptionsProvider>
    </DndContext>
  );
};

export default RelationshipsFormulas;
