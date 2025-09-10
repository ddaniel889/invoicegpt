import React, { useState, useCallback, useEffect, useRef, createContext, useContext } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import styles from "./RelationshipsFormulas.module.css";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import { ReactComponent as IconClock } from "../../../../assets/ClockTimerIcon.svg";
import { ReactComponent as IconPlus } from "../../../../assets/addPlus.svg";
import { ReactComponent as WhiteXCloseIcon } from "../../../../assets/WhiteXCloseIcon.svg";
import { ReactComponent as IconGrab } from "../../../../assets/grabIcon.svg";
import { ReactComponent as IconVariable } from "../../../../assets/VariableIcon.svg";
import { ReactComponent as IconOperator } from "../../../../assets/OperatorIcon.svg";
import { ReactComponent as IconValue } from "../../../../assets/ValueIcon.svg";
import { ReactComponent as IconAction } from "../../../../assets/ActionIcon.svg";
import { ReactComponent as KIcon } from "../../../../assets/KIcon.svg";
import { ReactComponent as IconAutomate } from "../../../../assets/AutomationIcon.svg";
import { ReactComponent as IconConstants } from "../../../../assets/ConstantIcon.svg";
import { useTranslation } from "react-i18next";
import DeleteButton from "../../../DeleteButton/DeleteButton";
import Button from "../../../Button/Button";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import OptionContent from "./OptionContent";


const OptionsContext = createContext();


const useOptionsContext = () => {
  const context = useContext(OptionsContext);
  if (!context) {
    throw new Error('useOptionsContext debe usarse dentro de OptionsProvider');
  }
  return context;
};


const useButtonOptions = (relationshipId, hasRightOperator = false) => {
  const { t } = useTranslation();
  const {
    openButtonOptionsId,
    openOptionContentId,
    openButtonOptions,
    closeButtonOptions,
    openOptionContent,
    closeOptionContent
  } = useOptionsContext();


  const [selectedOptionType, setSelectedOptionType] = useState(null);

  const allButtonOptions = [
    { key: 'variable', label: t('variable'), icon: <IconVariable />, description: t('Add a variable to the formula') },
    { key: 'operator', label: t('operator'), icon: <IconOperator />, description: t('Add an operator to the formula') },
    { key: 'value', label: t('value'), icon: <IconValue />, description: t('Add a specific value') },
    // { key: 'action', label: t('action'), icon: <IconAction />, description: t('Add an action or function') },
    { key: 'automate', label: t('automate'), icon: <IconAutomate />, description: t('Add automation logic') },
    { key: 'constants', label: t('constants'), icon: <IconConstants />, description: t('Add a constant') }
  ];

  // Filtrar la opción de operator si ya existe rightOperatorData
  const buttonOptions = hasRightOperator 
    ? allButtonOptions.filter(option => option.key !== 'operator')
    : allButtonOptions;

  const handleButtonOptionClick = useCallback((optionKey) => {
    setSelectedOptionType(optionKey);
    
    closeButtonOptions();
    
    // Limpiar la bandera cuando se abre desde otros lugares (no desde operatorDisplay)
    window.isUpdatingOperator = false;
    openOptionContent(relationshipId);
    
    setSelectedOptionType(optionKey);
    return optionKey;
  }, [closeButtonOptions, openOptionContent, relationshipId]);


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
    openOptionContent
  };
};


const OptionsProvider = ({ children }) => {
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
      if (event.key === 'Escape' && (openButtonOptionsId || openOptionContentId)) {
        closeAllOptions();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [openButtonOptionsId, openOptionContentId, closeAllOptions]);

  return (
    <OptionsContext.Provider value={{
      openButtonOptionsId,
      openOptionContentId,
      openButtonOptions,
      closeButtonOptions,
      openOptionContent,
      closeOptionContent,
      closeAllOptions
    }}>
      {children}
    </OptionsContext.Provider>
  );
};


const ButtonOptions = React.memo(({ 
  showButtonsOptions, 
  buttonOptions, 
  onButtonClick, 
  onClose 
}) => {
  if (!showButtonsOptions) return null;

  return (
    <div 
      className={styles.buttonsOptions}
      role="dialog"
      aria-label="Opciones de fórmula"
      aria-modal="true"
    >
      {buttonOptions.map(({ key, label, icon, description }) => (
        <Button 
          key={key}
          action={() => onButtonClick(key)}
          headerStyle={{ 
            borderRadius: "999px",
            transition: "all 0.2s ease-in-out",
            minWidth: "120px",
            justifyContent: "center",
            gap: "8px"
          }}
          type="white"
          title={description || `${label} - ${key}`}
          aria-label={`Agregar ${label.toLowerCase()}`}
        >
          <span role="img" aria-label={key} style={{ fontSize: '16px' }}>
            {icon}
          </span>
          <span>{label}</span>
        </Button>
      ))}
    </div>
  );
});

ButtonOptions.displayName = 'ButtonOptions';


const SortableRelationship = React.memo(({ 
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
  lastSiblingHasChildren = false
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
    openOptionContent
  } = useButtonOptions(id, !!localData?.rightOperatorData);


  
  const headerRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showButtonsOptions && headerRef.current && !headerRef.current.contains(event.target)) {
        closeButtonsOptions();
      }
    };

    if (showButtonsOptions) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showButtonsOptions, closeButtonsOptions]);
  
  const handleOptionConfirm = useCallback((optionType, selectedValue) => {
    console.log('selectedValue', selectedValue)
    const isUpdatingOperator = window.isUpdatingOperator || false;
    const isUpdatingRightOperator = window.isUpdatingRightOperator || false;
    console.log('isUpdatingOperator', isUpdatingOperator)
    console.log('isUpdatingRightOperator', isUpdatingRightOperator)
    
    if ((optionType === 'operator' || optionType === 'action' || optionType === 'variable') && selectedValue) {
      if (isUpdatingRightOperator) {
        // Actualizar el operador a la derecha
        const updatedData = {
          ...localData,
          rightOperatorData: {
            ...selectedValue,
            type: optionType
          }
        };
        
        setLocalData(updatedData);
        onDataChange(updatedData);
      } else if (isUpdatingOperator) {
        // Si es una variable y el operatorData actual no es de tipo variable, solo actualizar tableName e icono
        if (optionType === 'variable' && localData.operatorData && localData.operatorData.type !== 'variable') {
          const updatedData = {
            ...localData,
            operatorData: {
              ...localData.operatorData,
              tableName: selectedValue.table?.name || selectedValue.table?.title || '',
              tableIcon: selectedValue.tableIcon,
              tableColor: selectedValue.table?.color || selectedValue.color
            }
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        } else {
          // Actualizar el operador existente sin crear nuevo children
          // Preservar datos de tabla si existen
          const updatedData = {
            ...localData,
            operatorData: {
              ...selectedValue,
              type: optionType,
              // Preservar datos de tabla si existen en el operatorData actual
              ...(localData.operatorData?.tableName && {
                tableName: localData.operatorData.tableName,
                tableIcon: localData.operatorData.tableIcon,
                tableColor: localData.operatorData.tableColor
              })
            }
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        }
      } else {
        // Solo crear rightOperatorData para operadores y acciones
        if (optionType === 'operator' || optionType === 'action') {
          const updatedData = {
            ...localData,
            rightOperatorData: {
              ...selectedValue,
              type: optionType
            }
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        } else {
          // Para otros tipos (variable, value, constant, etc.), crear children
          const newChild = {
            id: `relationship-${Date.now()}-${Math.random()}`,
            level: level + 1,
            selectedOption: selectedValue.name || selectedValue.displayName,
            operatorData: {
              ...selectedValue,
              type: optionType
            },
            children: []
          };
          
          const updatedData = {
            ...localData,
            children: [...(localData.children || []), newChild]
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        }
      }
    }
    
    closeOptionContent();
    clearSelectedOptionType();
    // Limpiar las banderas después de usar
    window.isUpdatingOperator = false;
    window.isUpdatingRightOperator = false;
  }, [closeOptionContent, clearSelectedOptionType, level, localData, onDataChange]);

  const handleOperatorUpdate = useCallback((optionType, selectedValue) => {
    handleOptionConfirm(optionType, selectedValue, true);
  }, [handleOptionConfirm]);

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
      children: []
    };
    
    const updatedData = {
      ...localData,
      children: [...(localData.children || []), newChild]
    };
    
    setLocalData(updatedData);
    onDataChange(updatedData);
  }, [level, localData, onDataChange, maxLevels]);

  const handleRemove = useCallback(() => {
    if (!isFirstLevel) {
      onDataChange(null); 
    }
  }, [isFirstLevel, onDataChange]);

  const handleOptionChange = useCallback((option) => {
    const updatedData = {
      ...localData,
      selectedOption: option
    };
    
    setLocalData(updatedData);
    onDataChange(updatedData);
  }, [localData, onDataChange]);

  const handleChildDataChange = useCallback((childData, childIndex) => {
    if (childData === null) {
      const newChildren = localData.children.filter((_, i) => i !== childIndex);
      const updatedData = {
        ...localData,
        children: newChildren
      };
      
      setLocalData(updatedData);
      onDataChange(updatedData);
    } else {
      const newChildren = [...localData.children];
      newChildren[childIndex] = childData;
      const updatedData = {
        ...localData,
        children: newChildren
      };
      
      setLocalData(updatedData);
      onDataChange(updatedData);
    }
  }, [localData, onDataChange]);

  const handleDrop = useCallback((droppedId) => {
    if (droppedId !== id && !isFirstLevel) {
      onMoveRelationship(droppedId, id);
    }
  }, [id, isFirstLevel, onMoveRelationship]);

  // Lógica para determinar el estado de los opencloseoperation
  const isFirstInLevel = isFirstSibling;
  const isLastInLevel = isLastSibling;
  const hasMultipleSiblings = totalSiblingsInLevel > 1;
  const hasChildren = localData.children && localData.children.length > 0;
  
  // firstOpenCloseOperation: activo si es el primero del nivel Y no tiene children, disabled si no
  const firstOpenCloseOperationActive = isFirstInLevel ;
  
  // secondOpenCloseOperation: activo si (hay 1 relationship en el nivel o si es el último) Y no tiene children
  const secondOpenCloseOperationActive = (totalSiblingsInLevel === 1 || isLastInLevel) && !hasChildren;
  
  // thirdOpenCloseOperation: visible si hay más de 1 relationship en el nivel y si el último tiene children
  const thirdOpenCloseOperationVisible = hasMultipleSiblings && lastSiblingHasChildren || hasChildren;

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
                style={{ cursor: 'grab' }}
              >
                <IconGrab />
              </div>
            )}
                <div className={`${styles.openCloseOperation} ${styles.firstOpenCloseOperation} ${!firstOpenCloseOperationActive ? styles.disabled : ''}`}>
                 ( 
                </div>
            {/* {!isFirstLevel  && (
              <div className={styles.operationDropdownContainer}>
                {localData?.operatorData ? (
                  <div 
                    className={styles.relationshipDropdownContainer}
                    onClick={() => {
                      setSelectedOptionType(localData.operatorData.type || 'operator');
                      // Marcar que estamos actualizando un operador existente
                      window.isUpdatingOperator = true;
                      openOptionContent(data.id);
                    }}
                    // style={{ 
                    //   display: 'flex', 
                    //   alignItems: 'center', 
                    //   gap: '8px',
                    //   cursor: 'pointer',
                    //   padding: '8px 12px',
                    //   border: '1px solid #ddd',
                    //   borderRadius: '4px',
                    //   backgroundColor: '#f9f9f9',
                    //   minWidth: 'fit-content',
                     
                    // }}
                  >
                   <div style={{color: localData.operatorData.color}}>
                   {localData.operatorData.icon}
                   </div>
                    <span>{ localData.operatorData.variableName || localData.operatorData.name}</span>
                  </div>
                ) : (
                  <div 
                    className={styles.operatorPlaceholder}
                    onClick={() => {
                      setSelectedOptionType(localData.operatorData.type || 'operator');
                      // Marcar que estamos actualizando un operador existente
                      window.isUpdatingOperator = true;
                      openOptionContent(data.id);
                    }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      cursor: 'pointer',
                      padding: '8px 12px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      backgroundColor: '#f9f9f9',
                      minWidth: '40px',
                      fontSize: '18px',
                      fontWeight: 'bold'
                    }}
                  >
                    +
                  </div>
                )}
              </div>
            )} */}
            <div 
              className={styles.relationshipDropdownContainer}
              onClick={() => {
                setSelectedOptionType('variable');
                window.isUpdatingOperator = true;
                openOptionContent(data.id);
              }}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.relationshipDropdownIcon} style={{color: localData?.operatorData?.tableColor || localData?.operatorData?.color}}>
                {localData?.operatorData?.tableIcon || <IconClock />}
              </div>
              {localData?.operatorData?.tableName || 'table/Variable'} {localData?.operatorData?.variableName && `/ ${localData?.operatorData?.variableName || localData?.operatorData?.name}`}
            </div>

            {/* Operador a la derecha del secondOpenCloseOperation */}
            {localData?.rightOperatorData && (
              <div className={styles.rightOperatorContainer}>
                <div 
                  className={styles.relationshipDropdownContainer}
                  onClick={() => {
                    setSelectedOptionType(localData?.rightOperatorData?.type || 'operator');
                    window.isUpdatingRightOperator = true;
                    openOptionContent(data.id);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div style={{color: localData.rightOperatorData.color}}>
                    {localData.rightOperatorData.icon}
                  </div>
                  <span>{localData.rightOperatorData.variableName || localData.rightOperatorData.name}</span>
                </div>
              </div>
            )}

            <div className={`${styles.openCloseOperation} ${styles.secondOpenCloseOperation} ${!secondOpenCloseOperationActive ? styles.disabled : ''}`}>
             )
            </div>
          
          {!isFirstLevel && (
            <DeleteButton
            action={() => handleRemove()}
            type={"black"}
            CustonIcon={WhiteXCloseIcon}
            customIconStyles={{
              height: "20px",
              minWidth: "20px",
              maxWidth:"20px",
              background: "#6E6E80",
            }}
            />
          )}
        </>
      )}
      
      {level < maxLevels && (
      <div 
        className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ''}`}
        onClick={showButtonsOptions ? closeButtonsOptions : openButtonsOptions}
        title={level >= maxLevels ? `No se pueden agregar más niveles (máximo: ${maxLevels})` : showButtonsOptions ? 'Cerrar opciones' : `Agregar relación de nivel ${level + 1}`}
        style={{ 
          opacity: level >= maxLevels ? 0.5 : 1,
          cursor: level >= maxLevels ? 'not-allowed' : 'pointer'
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
          position={{
            top: '100%', 
            left: '0'
          }}
        />
      )}
    </div>
      
      {localData.children && localData.children.length > 0 && (
        <div className={styles.relationshipChildren}>
          {localData.children.map((child, index) => {
            const isLastChild = index === localData.children.length - 1;
            const lastChildHasChildren = isLastChild && child.children && child.children.length > 0;
            
            return (
              <SortableRelationship
                key={child.id || `${level}-${index}-${child.selectedOption || 'empty'}`}
                id={child.id || `child-${level}-${index}`}
                level={level + 1}
                data={child}
                onDataChange={(change) => handleChildDataChange(change, index)}
                onMoveRelationship={onMoveRelationship}
                maxLevels={maxLevels}
                customContent={customContent}
                isFirstSibling={index === 0}
                isLastSibling={isLastChild}
                hasSiblings={localData.children.length > 1}
                totalSiblingsInLevel={localData.children.length}
                lastSiblingHasChildren={lastChildHasChildren}
              />
            );
          })}
        </div>
      )}
{/*       
      {isOver && (
        <div className={styles.dropZone}>
          <span>📥 Soltar aquí</span>
        </div>
      )} */}
      
      
        {thirdOpenCloseOperationVisible && (
          <div className={`${styles.openCloseOperation} ${styles.thirdOpenCloseOperation}`}>
            ) 
          </div>
        )}
    </div>
  );
});

SortableRelationship.displayName = 'SortableRelationship';

const Relationship = React.memo(({ 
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
  lastSiblingHasChildren = false
}) => {
  const [localData, setLocalData] = useState(data);
  const { t } = useTranslation();
    const {
    showButtonsOptions,
    buttonOptions,
    handleButtonOptionClick,
    closeButtonsOptions,
    openButtonsOptions,
    closeOptionContent,
    isOptionContentOpen,
    clearSelectedOptionType,
    selectedOption,
    setSelectedOptionType,
    openOptionContent
  } = useButtonOptions(data.id, !!localData?.rightOperatorData);

  
  const headerRef = useRef(null);
  console.log('localData', localData)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showButtonsOptions && headerRef.current && !headerRef.current.contains(event.target)) {
        closeButtonsOptions();
      }
    };

    if (showButtonsOptions) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showButtonsOptions, closeButtonsOptions]);
  
  useEffect(() => {
    setLocalData(data);
  }, [data]);


  const handleOptionConfirm = useCallback((optionType, selectedValue) => {
    console.log('selectedValue', selectedValue)
    const isUpdatingOperator = window.isUpdatingOperator || false;
    const isUpdatingRightOperator = window.isUpdatingRightOperator || false;
    console.log('isUpdatingOperator', isUpdatingOperator)
    console.log('isUpdatingRightOperator', isUpdatingRightOperator)
    
    if ((optionType === 'operator' || optionType === 'action' || optionType === 'variable') && selectedValue) {
      if (isUpdatingRightOperator) {
        // Actualizar el operador a la derecha
        const updatedData = {
          ...localData,
          rightOperatorData: {
            ...selectedValue,
            type: optionType
          }
        };
        
        setLocalData(updatedData);
        onDataChange(updatedData);
      } else if (isUpdatingOperator) {
        // Si es una variable y el operatorData actual no es de tipo variable, solo actualizar tableName e icono
        if (optionType === 'variable' && localData.operatorData && localData.operatorData.type !== 'variable') {
          const updatedData = {
            ...localData,
            operatorData: {
              ...localData.operatorData,
              tableName: selectedValue.table?.name || selectedValue.table?.title || '',
              tableIcon:selectedValue.tableIcon,
              tableColor: selectedValue.table?.color || selectedValue.color
            }
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        } else {
          // Actualizar el operador existente sin crear nuevo children
          // Preservar datos de tabla si existen
          const updatedData = {
            ...localData,
            operatorData: {
              ...selectedValue,
              type: optionType,
              // Preservar datos de tabla si existen en el operatorData actual
              ...(localData.operatorData?.tableName && {
                tableName: localData.operatorData.tableName,
                tableIcon: localData.operatorData.tableIcon,
                tableColor: localData.operatorData.tableColor
              })
            }
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        }
      } else {
        // Solo crear rightOperatorData para operadores y acciones
        if (optionType === 'operator' || optionType === 'action') {
          const updatedData = {
            ...localData,
            rightOperatorData: {
              ...selectedValue,
              type: optionType
            }
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        } else {
          // Para otros tipos (variable, value, constant, etc.), crear children
          const newChild = {
            id: `relationship-${Date.now()}-${Math.random()}`,
            level: level + 1,
            selectedOption: selectedValue.name || selectedValue.displayName,
            operatorData: {
              ...selectedValue,
              type: optionType
            },
            children: []
          };
          
          const updatedData = {
            ...localData,
            children: [...(localData.children || []), newChild]
          };
          
          setLocalData(updatedData);
          onDataChange(updatedData);
        }
      }
    }
    
    closeOptionContent();
    clearSelectedOptionType();
    // Limpiar las banderas después de usar
    window.isUpdatingOperator = false;
    window.isUpdatingRightOperator = false;
  }, [closeOptionContent, clearSelectedOptionType, level, localData, onDataChange]);

  const handleOperatorUpdate = useCallback((optionType, selectedValue) => {
    handleOptionConfirm(optionType, selectedValue, true);
  }, [handleOptionConfirm]);

  const handleCloseOptionContent = useCallback(() => {
    closeOptionContent();
    clearSelectedOptionType(); 
  }, [closeOptionContent, clearSelectedOptionType]);

  const handleAddChild = useCallback(() => {
    if (level >= maxLevels) {
      return; 
    }
    
    const newChild = {
      id: `relationship-${Date.now()}-${Math.random()}`,
      level: level + 1,
      selectedOption: "",
      children: []
    };
    
    const updatedData = {
      ...localData,
      children: [...(localData.children || []), newChild]
    };
    
    setLocalData(updatedData);
    onDataChange(updatedData);
  }, [level, localData, onDataChange, maxLevels]);

  const handleRemove = useCallback(() => {
    if (!isFirstLevel) {
      onDataChange(null); 
    }
  }, [isFirstLevel, onDataChange]);

  const handleOptionChange = useCallback((option) => {
    const updatedData = {
      ...localData,
      selectedOption: option
    };
    
    setLocalData(updatedData);
    onDataChange(updatedData);
  }, [localData, onDataChange]);

  const handleChildDataChange = useCallback((childData, childIndex) => {
    if (childData === null) {
      const newChildren = localData.children.filter((_, i) => i !== childIndex);
      const updatedData = {
        ...localData,
        children: newChildren
      };
      
      setLocalData(updatedData);
      onDataChange(updatedData);
    } else {
      const newChildren = [...localData.children];
      newChildren[childIndex] = childData;
      const updatedData = {
        ...localData,
        children: newChildren
      };
      
      setLocalData(updatedData);
      onDataChange(updatedData);
    }
  }, [localData, onDataChange]);

  // Lógica para determinar el estado de los opencloseoperation
  const isFirstInLevel = isFirstSibling;
  const isLastInLevel = isLastSibling;
  const hasMultipleSiblings = totalSiblingsInLevel > 1;
  const hasChildren = localData.children && localData.children.length > 0;
  
  // firstOpenCloseOperation: activo si es el primero del nivel Y no tiene children, disabled si no
  const firstOpenCloseOperationActive = isFirstInLevel && !hasChildren;
  
  // secondOpenCloseOperation: activo si (hay 1 relationship en el nivel o si es el último) Y no tiene children
  const secondOpenCloseOperationActive = (totalSiblingsInLevel === 1 || isLastInLevel) && !hasChildren;
  
  // thirdOpenCloseOperation: visible si hay más de 1 relationship en el nivel y si el último tiene children
  const thirdOpenCloseOperationVisible = hasMultipleSiblings ;

  return (
    <div className={`${styles.relationship} ${styles[`relationshipLevel${level}`]} ${styles.relationshipMain}`}>

      <div className={styles.relationshipHeader} ref={headerRef}>
        {!showButtonsOptions && (
          <>
              {isFirstLevel && hasChildren && (
                <div className={`${styles.openCloseOperation} ${styles.firstOpenCloseOperation} ${!isFirstInLevel ? styles.disabled : ''}`}>
                 (
                </div>
              )}
            {!isFirstLevel && (
              <div className={styles.grabHandle}>
                <IconGrab />
              </div>
            )}
            {!isFirstLevel && (
              <div className={`${styles.openCloseOperation} ${styles.secondOpenCloseOperation} ${!secondOpenCloseOperationActive ? styles.disabled : ''}`}>
               (
              </div>
            )}
            
            {/* {!isFirstLevel && (
              <div className={styles.operationDropdownContainer}>
                {localData?.operatorData ? (
                  <div 
                    className={styles.relationshipDropdownContainer}
                    onClick={() => {
                      setSelectedOptionType(localData.operatorData.type || 'operator');
                      // Marcar que estamos actualizando un operador existente
                      window.isUpdatingOperator = true;
                      openOptionContent(data.id);
                    }}
                    // style={{ 
                    //   display: 'flex', 
                    //   alignItems: 'center', 
                    //   gap: '8px',
                    //   cursor: 'pointer',
                    //   padding: '8px 12px',
                    //   border: '1px solid #ddd',
                    //   borderRadius: '4px',
                    //   backgroundColor: '#f9f9f9',
                    //   minWidth: 'fit-content'
                    // }}
                  >
                    {localData.operatorData.icon}
                    <span>{localData.operatorData.variableName || localData.operatorData.name}</span>
                  </div>
                ) : (
                  <div 
                    className={styles.operatorPlaceholder}
                    onClick={() => {
                      setSelectedOptionType(localData.operatorData.type || 'operator');
                      // Marcar que estamos actualizando un operador existente
                      window.isUpdatingOperator = true;
                      openOptionContent(data.id);
                    }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      cursor: 'pointer',
                      padding: '8px 12px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      backgroundColor: '#f9f9f9',
                      minWidth: '40px',
                      fontSize: '18px',
                      fontWeight: 'bold'
                    }}
                  >
                    +
                  </div>
                )}
              </div>
            )} */}
            
            <div 
              className={styles.relationshipDropdownContainer}
              onClick={() => {
                setSelectedOptionType('variable');
                window.isUpdatingOperator = true;
                openOptionContent(data.id);
              }}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.relationshipDropdownIcon} style={{color: localData?.operatorData?.color}}>
               {localData?.operatorData?.icon}
              </div>
              {localData?.operatorData?.displayName || localData?.operatorData?.name || 'table/Variable'} / {localData?.operatorData?.variableName || localData?.operatorData?.name}
            </div>

            {/* Operador a la derecha del secondOpenCloseOperation */}
            {localData?.rightOperatorData && (
              <div className={styles.rightOperatorContainer}>
                <div 
                  className={styles.relationshipDropdownContainer}
                  onClick={() => {
                    setSelectedOptionType(localData.rightOperatorData.type || 'operator');
                    window.isUpdatingRightOperator = true;
                    openOptionContent(data.id);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div style={{color: localData?.rightOperatorData?.color}}>
                    {localData.rightOperatorData.icon}
                  </div>
                  <span>{localData?.rightOperatorData?.variableName || localData?.rightOperatorData?.name}</span>
                </div>
              </div>
            )}
          
            {!isFirstLevel && (
              <DeleteButton
              action={() => handleRemove()}
              type={"black"}
              CustonIcon={WhiteXCloseIcon}
              customIconStyles={{
                height: "20px",
                minWidth: "20px",
                maxWidth:"20px",
                background: "#6E6E80",
              }}
              />
            )}
          </>
        )}
        
        <div 
          className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ''}`}
          onClick={showButtonsOptions ? closeButtonsOptions : openButtonsOptions}
          title={level >= maxLevels ? `No se pueden agregar más niveles (máximo: ${maxLevels})` : showButtonsOptions ? 'Cerrar opciones' : `Agregar relación de nivel ${level + 1}`}
          style={{ 
            opacity: level >= maxLevels ? 0.5 : 1,
            cursor: level >= maxLevels ? 'not-allowed' : 'pointer'
          }}
        >
          <IconPlus />
        </div>
        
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
            position={{
              top: '100%',
              left: '0'
            }}
          />
        )}
      </div>
      
      {localData.children && localData.children.length > 0 && (
        <div className={styles.relationshipChildren}>
          {localData.children.map((child, index) => {
            const isLastChild = index === localData.children.length - 1;
            const lastChildHasChildren = isLastChild && child.children && child.children.length > 0;
            
            return (
              <SortableRelationship
                key={child.id || `${level}-${index}-${child.selectedOption || 'empty'}`}
                id={child.id || `child-${index}-${child.selectedOption || 'empty'}`}
                level={level + 1}
                data={child}
                onDataChange={(change) => handleChildDataChange(change, index)}
                onMoveRelationship={onMoveRelationship}
                maxLevels={maxLevels}
                customContent={customContent}
                isFirstSibling={index === 0}
                isLastSibling={isLastChild}
                hasSiblings={localData.children.length > 1}
                totalSiblingsInLevel={localData.children.length}
                lastSiblingHasChildren={lastChildHasChildren}
              />
            );
          })}
        </div>
      )}
      
      {isFirstLevel && hasChildren && (
        <div className={`${styles.openCloseOperation} ${styles.thirdOpenCloseOperation}`}>
          )
        </div>
      )}
    </div>
  );
});

Relationship.displayName = 'Relationship';

const RelationshipsFormulas = ({ 
  parameterData, 
  handleChange, 
  maxLevels = 2,
  customContent = {} 
}) => {
  const { t } = useTranslation();
  
  const [relationships, setRelationships] = useState(() => {
    if (parameterData?.relationships) {
      return parameterData.relationships;
    }
    
    return {
      id: 'main-relationship',
      level: 1,
      selectedOption: parameterData?.oneToOneSelectedOption || "",
      children: []
    };
  });

  const [mainSelectedOption, setMainSelectedOption] = useState(null);

  const handleMainOptionConfirm = useCallback((optionType, selectedValue) => {
    
    if ((optionType === 'operator' || optionType === 'action' || optionType === 'variable') && selectedValue) {
      const newChild = {
        id: `relationship-${Date.now()}-${Math.random()}`,
        level: 2,
        selectedOption: selectedValue.name,
        operatorData: {
          ...selectedValue,
          type: optionType
        },
        children: []
      };
      
      setRelationships(prev => ({
        ...prev,
        children: [...(prev.children || []), newChild]
      }));
    }
    
    setMainSelectedOption(null);
  }, []);

  const handleCloseMainOption = useCallback(() => {
    setMainSelectedOption(null);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  const moveRelationship = useCallback((draggedId, targetId) => {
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
        const index = data.children.findIndex(child => child.id === id);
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
          children: relationshipToAdd.children || []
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
        data.children.forEach(child => updateLevels(child, level + 1));
      }
    };
    updateLevels(newRelationships, 1);
    
    setRelationships(newRelationships);
  }, [relationships]);

  const addFirstLevelRelationship = useCallback(() => {
    if (maxLevels < 1) {
      return; 
    }
    
    const newRelationship = {
      id: `relationship-${Date.now()}-${Math.random()}`,
      level: 1,
      selectedOption: "",
      children: []
    };

    setRelationships(prev => ({
      ...prev,
      children: [...(prev.children || []), newRelationship]
    }));
  }, [maxLevels]);

  const updateMainRelationship = useCallback((newData) => {
    if (newData === null) {
      return;
    }
    
    setRelationships(newData);
    
    if (newData.selectedOption !== relationships.selectedOption) {
      handleChange({
        name: "oneToOneSelectedOption",
        newValue: newData.selectedOption,
      });
    }
  }, [relationships.selectedOption, handleChange]);

  useEffect(() => {
    if (parameterData?.relationships) {
      setRelationships(parameterData.relationships);
    } else if (parameterData?.oneToOneSelectedOption && !relationships.selectedOption) {
      setRelationships(prev => ({
        ...prev,
        selectedOption: parameterData.oneToOneSelectedOption
      }));
    }
  }, [parameterData?.relationships, parameterData?.oneToOneSelectedOption, relationships.selectedOption]);

  // Función para generar el string de la fórmula
  const generateFormulaString = (data) => {
    if (!data) return '';
    
    let formula = '';
    
    // Función auxiliar para obtener el string de un operador
    const getOperatorString = (operatorData) => {
      if (!operatorData) return '';
      
      if (operatorData.type === 'variable') {
        if (operatorData.variableName) {
          return `${operatorData.tableName}:${operatorData.variableName}`;
        } else {
          return operatorData.tableName;
        }
      } else if (operatorData.type === 'constants') {
        return operatorData.name || operatorData.displayName || 'constante';
      } else if (operatorData.type === 'value') {
        return operatorData.name || operatorData.displayName || 'valor';
      } else if (operatorData.type === 'automate') {
        return operatorData.name || operatorData.displayName || 'automate';
      } else if (operatorData.type === 'operator' || operatorData.type === 'action') {
        return operatorData.symbol || operatorData.name || operatorData.displayName || '+';
      } else {
        return operatorData.name || operatorData.displayName || 'operador';
      }
    };
    
    // Si tiene operatorData, agregar la información principal
    if (data.operatorData) {
      formula += getOperatorString(data.operatorData);
    }
    
    // Si tiene rightOperatorData, agregar el operador y su información
    if (data.rightOperatorData) {
      const operator = getOperatorString(data.rightOperatorData);
      formula += operator;
    }
    
    // Si tiene children, procesarlos recursivamente
    if (data.children && data.children.length > 0) {
      formula += '(';
      data.children.forEach((child, index) => {
        if (index > 0) {
          formula += '+'; // Operador por defecto entre children
        }
        formula += generateFormulaString(child);
      });
      formula += ')';
    }
    
    return formula;
  };

  useEffect(() => {
    const currentRelationships = parameterData?.relationships;
    if (currentRelationships && JSON.stringify(currentRelationships) !== JSON.stringify(relationships)) {
      handleChange({
        name: "relationships",
        newValue: relationships,
      });
    }
    
    // Generar y guardar el string de la fórmula
    const formulaString = generateFormulaString(relationships);
    console.log('Fórmula generada:', formulaString);
    
    // Aquí puedes guardar la fórmula en el estado o pasarla al componente padre
    handleChange({
      name: "formulaString",
      newValue: formulaString,
    });
  }, [relationships]);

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
            totalSiblingsInLevel={1}
            lastSiblingHasChildren={relationships.children && relationships.children.length > 0}
          />
          
          {mainSelectedOption && (
            <OptionContent
              selectedOption={mainSelectedOption}
              onClose={handleCloseMainOption}
              onConfirm={handleMainOptionConfirm}
              customContent={customContent}
              onOperatorSelect={handleMainOptionConfirm} 
              position={{
                top: '50px', 
                left: '20px'
              }}
            />
          )}
          
        
        </div>
      </OptionsProvider>
    </DndContext>
  );
};

export default RelationshipsFormulas;



