import React, { useState, useCallback, useEffect } from "react";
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
import { useTranslation } from "react-i18next";
import DeleteButton from "../../../DeleteButton/DeleteButton";

/**
 * Componente RelationshipsFormulas
 * 
 * Props:
 * - parameterData: Datos del parámetro
 * - handleChange: Función para manejar cambios
 * - maxLevels: Número máximo de niveles permitidos para las relaciones (por defecto: 2)
 *   - maxLevels = 1: Solo permite relaciones de nivel 1
 *   - maxLevels = 2: Permite relaciones de nivel 1 y 2
 *   - maxLevels > 2: Permite relaciones de nivel 1, 2, 3, etc.
 */

// Componente SortableRelationship que maneja el drag and drop
const SortableRelationship = React.memo(({ 
  id,
  level, 
  data, 
  onDataChange, 
  isFirstLevel = false,
  onMoveRelationship,
  maxLevels = 2
}) => {
  const [isOver, setIsOver] = useState(false);
  const { t } = useTranslation();
  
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

  // Estado local para este nivel de relación
  const [localData, setLocalData] = useState(data);
  
  // Sincronizar con los datos del padre cuando cambien
  useEffect(() => {
    setLocalData(data);
  }, [data]);

  const handleAddChild = useCallback(() => {
    // Verificar si se puede agregar un nivel adicional
    if (level >= maxLevels) {
      return; // No permitir agregar más niveles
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
      // Notificar al padre que debe eliminar esta relación
      onDataChange(null); // null indica que debe ser eliminada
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
      // Eliminar el hijo
      const newChildren = localData.children.filter((_, i) => i !== childIndex);
      const updatedData = {
        ...localData,
        children: newChildren
      };
      
      setLocalData(updatedData);
      onDataChange(updatedData);
    } else {
      // Actualizar el hijo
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
      <div className={styles.relationshipHeader}>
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
            {!isFirstLevel && level < maxLevels && (
      <>
          <div className={styles.openCloseOperation}>
           (
          </div>
     
      </>
        )}
            {!isFirstLevel  && (
     <div className={styles.operationDropdownContainer}>
     <CustomDropdown
          editable={true}
          editing={true}
          placeholder={'+'}
          options={[
            "+",
            '-',
            '*',
            '/',
          ]}
          generalStyleFilterSort={{width: "fit-content",minWidth: "fit-content"}}
        />
     </div>
        )}
         <div className={styles.relationshipDropdownContainer}>
              <div className={styles.relationshipDropdownIcon}>
                <IconClock />
              </div>
              <CustomDropdown
                editable={true}
                editing={true}
                options={[
                  t("length"),
                  t("weight"),
                  t("volumen"),
                  t("time"),
                  t("speed"),
                ]}
                selectedOption={localData?.oneToOneSelectedOption}
                setSelectedOption={handleOptionChange}
                father={"automate"}
                placeholder={t("table/Variable")}
              />
            </div>

            {!isFirstLevel && level < maxLevels && (
          <div className={styles.openCloseOperation}>
           )
          </div>
        )}
        
        {/* Botón para eliminar (solo si no es el primer nivel) */}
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
          // <div 
          //   className={styles.removeRelationshipContainer}
          //   onClick={handleRemove}
          //   title="Eliminar relación"
          // >
          //   ×
          // </div>
        )}
        {/* Botón para agregar relación de siguiente nivel */}
        {level < maxLevels && (
        <div 
          className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ''}`}
          onClick={level >= maxLevels ? undefined : handleAddChild}
          title={level >= maxLevels ? `No se pueden agregar más niveles (máximo: ${maxLevels})` : `Agregar relación de nivel ${level + 1}`}
          style={{ 
            opacity: level >= maxLevels ? 0.5 : 1,
            cursor: level >= maxLevels ? 'not-allowed' : 'pointer'
          }}
        >
          <IconPlus />
        </div>
        )}
      </div>
      
      {/* Contenedor para relaciones hijas */}
      {localData.children && localData.children.length > 0 && (
        <div className={styles.relationshipChildren}>
          {localData.children.map((child, index) => (
            <SortableRelationship
              key={child.id || `${level}-${index}-${child.selectedOption || 'empty'}`}
              id={child.id || `child-${level}-${index}`}
              level={level + 1}
              data={child}
              onDataChange={(change) => handleChildDataChange(change, index)}
              onMoveRelationship={onMoveRelationship}
              maxLevels={maxLevels}
            />
          ))}
        </div>
      )}
      
      {/* Indicador visual para mostrar que se puede soltar aquí */}
      {isOver && (
        <div className={styles.dropIndicator}>
          <div className={styles.dropZone}>
            <span>📥 Soltar aquí</span>
          </div>
        </div>
      )}
      
      {/* Paréntesis de cierre si tiene children */}
      {localData.children && localData.children.length > 0 && (
        <div className={`${styles.openCloseOperation} ${styles.openCloseOperationChildren}`}>
          )
        </div>
      )}
    </div>
  );
});

SortableRelationship.displayName = 'SortableRelationship';

// Componente Relationship reutilizable que maneja su propio estado
const Relationship = React.memo(({ 
  level, 
  data, 
  onDataChange, 
  isFirstLevel = false,
  onMoveRelationship,
  maxLevels = 2
}) => {
  const { t } = useTranslation();
  
  // Estado local para este nivel de relación
  const [localData, setLocalData] = useState(data);
  
  // Sincronizar con los datos del padre cuando cambien
  useEffect(() => {
    setLocalData(data);
  }, [data]);

  const handleAddChild = useCallback(() => {
    // Verificar si se puede agregar un nivel adicional
    if (level >= maxLevels) {
      return; // No permitir agregar más niveles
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
      // Notificar al padre que debe eliminar esta relación
      onDataChange(null); // null indica que debe ser eliminada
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
      // Eliminar el hijo
      const newChildren = localData.children.filter((_, i) => i !== childIndex);
      const updatedData = {
        ...localData,
        children: newChildren
      };
      
      setLocalData(updatedData);
      onDataChange(updatedData);
    } else {
      // Actualizar el hijo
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

  return (
    <div className={`${styles.relationship} ${styles[`relationshipLevel${level}`]} ${styles.relationshipMain}`}>

      <div className={styles.relationshipHeader}>
        {isFirstLevel && localData.children && localData.children.length > 0 && maxLevels !== 2 && (
          <div className={styles.openCloseOperation}>
           (
          </div>
        )}
        {!isFirstLevel && (
          <div className={styles.grabHandle}>
            <IconGrab />
          </div>
        )}
           {!isFirstLevel &&  (
          <div className={styles.openCloseOperation}>
           (
          </div>
        )}
        <div className={styles.relationshipDropdownContainer}>
          <div className={styles.relationshipDropdownIcon}>
            <IconClock />
          </div>
          <CustomDropdown
            editable={true}
            editing={true}
            options={[
              t("length"),
              t("weight"),
              t("volumen"),
              t("time"),
              t("speed"),
            ]}
            selectedOption={localData?.selectedOption}
            setSelectedOption={handleOptionChange}
            father={"automate"}
            placeholder={t("table/Variable")}
          />
        </div>
      
        {/* Botón para eliminar (solo si no es el primer nivel) */}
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
          // <div 
          //   className={styles.removeRelationshipContainer}
          //   onClick={handleRemove}
          //   title="Eliminar relación"
          // >
          //   ×
          // </div>
        )}
        {/* Botón para agregar relación de siguiente nivel */}
        <div 
          className={`${styles.addRelationshipContainer} ${level >= maxLevels ? styles.disabled : ''}`}
          onClick={level >= maxLevels ? undefined : handleAddChild}
          title={level >= maxLevels ? `No se pueden agregar más niveles (máximo: ${maxLevels})` : `Agregar relación de nivel ${level + 1}`}
          style={{ 
            opacity: level >= maxLevels ? 0.5 : 1,
            cursor: level >= maxLevels ? 'not-allowed' : 'pointer'
          }}
        >
          <IconPlus />
        </div>
        
      </div>
      
      {/* Contenedor para relaciones hijas */}
      {localData.children && localData.children.length > 0 && (
        <div className={styles.relationshipChildren}>
          {localData.children.map((child, index) => (
            <SortableRelationship
              key={child.id || `${level}-${index}-${child.selectedOption || 'empty'}`}
              id={child.id || `child-${level}-${index}`}
              level={level + 1}
              data={child}
              onDataChange={(change) => handleChildDataChange(change, index)}
              onMoveRelationship={onMoveRelationship}
              maxLevels={maxLevels}
            />
          ))}
        </div>
      )}
      
      {/* Paréntesis de cierre si tiene children */}
      {localData.children && localData.children.length > 0 && maxLevels !== 2 && (
        <div className={styles.openCloseOperation}>
          )
        </div>
      )}
    </div>
  );
});

Relationship.displayName = 'Relationship';

const RelationshipsFormulas = ({ parameterData, handleChange, maxLevels = 2 }) => {
  const { t } = useTranslation();
  console.log(parameterData);
  
  // Estado local para manejar las relaciones anidadas
  const [relationships, setRelationships] = useState(() => {
    // Si ya existe data, la usamos, sino creamos una estructura inicial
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

  // Sensores para dnd-kit
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  // Función para mover relationships entre diferentes niveles
  const moveRelationship = useCallback((draggedId, targetId) => {
    // Evitar mover una relación sobre sí misma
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

    // Crear una copia profunda de las relaciones
    const newRelationships = JSON.parse(JSON.stringify(relationships));
    
    // Remover la relación arrastrada
    removeRelationship(newRelationships, draggedId);
    
    // Agregar la relación al objetivo
    addRelationshipToTarget(newRelationships, targetId, draggedRelationship);
    
    // Actualizar niveles recursivamente
    const updateLevels = (data, level) => {
      data.level = level;
      if (data.children) {
        data.children.forEach(child => updateLevels(child, level + 1));
      }
    };
    updateLevels(newRelationships, 1);
    
    setRelationships(newRelationships);
  }, [relationships]);

  // Función para agregar una nueva relación de primer nivel
  const addFirstLevelRelationship = useCallback(() => {
    // Verificar si se puede agregar una relación de primer nivel
    if (maxLevels < 1) {
      return; // No permitir agregar relaciones de primer nivel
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

  // Función para actualizar los datos de la relación principal
  const updateMainRelationship = useCallback((newData) => {
    if (newData === null) {
      // No permitir eliminar la relación principal
      return;
    }
    
    setRelationships(newData);
    
    // También actualizar el parameterData original para mantener compatibilidad
    if (newData.selectedOption !== relationships.selectedOption) {
      handleChange({
        name: "oneToOneSelectedOption",
        newValue: newData.selectedOption,
      });
    }
  }, [relationships.selectedOption, handleChange]);

  // Sincronizar el estado local con el parameterData
  useEffect(() => {
    if (parameterData?.relationships) {
      setRelationships(parameterData.relationships);
    } else if (parameterData?.oneToOneSelectedOption && !relationships.selectedOption) {
      // Si no hay relationships pero sí hay oneToOneSelectedOption, sincronizar
      setRelationships(prev => ({
        ...prev,
        selectedOption: parameterData.oneToOneSelectedOption
      }));
    }
  }, [parameterData?.relationships, parameterData?.oneToOneSelectedOption, relationships.selectedOption]);

  // Sincronizar cambios locales con el estado padre
  useEffect(() => {
    // Solo sincronizar si hay cambios reales
    if (JSON.stringify(parameterData?.relationships) !== JSON.stringify(relationships)) {
      handleChange({
        name: "relationships",
        newValue: relationships,
      });
    }
  }, [relationships, handleChange, parameterData?.relationships]);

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
      <div className={styles.relationshipsFormulasContainer}>
      
        
        {/* Relación principal (primer nivel) */}
        <Relationship
          level={1}
          data={relationships}
          onDataChange={updateMainRelationship}
          isFirstLevel={true}
          onMoveRelationship={moveRelationship}
          maxLevels={maxLevels}
        />
        
        {/* Botón para agregar más relaciones de primer nivel */}
        {/* <div 
          className={styles.addFirstLevelRelationship}
          onClick={addFirstLevelRelationship}
          style={{ marginTop: '10px', cursor: 'pointer' }}
        >
          <IconPlus /> {t("Agregar relación de primer nivel")}
        </div> */}
      </div>
    </DndContext>
  );
};

export default RelationshipsFormulas;

