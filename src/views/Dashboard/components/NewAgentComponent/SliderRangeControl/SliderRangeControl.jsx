import React, { useState, useEffect } from "react";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import styles from "./SliderRangeControl.module.css";
import VolumeSlider, { MinimalistVolumeSlider } from "../../VolumeSlider/VolumeSlider";
import Button from "../../Button/Button";
import DeleteButton from "../../DeleteButton/DeleteButton";
import {ReactComponent as PencilEdit} from '../../../assets/pencilEdit.svg'
import {ReactComponent as GrabIcon} from '../../../assets/grabIcon.svg'
import { useTranslation } from "react-i18next";

const valueToPercentage = (value, min, max) =>
  ((value - min) / (max - min)) * 100;

const percentageToValue = (percentage, min, max) =>
  Math.round(min + (percentage / 100) * (max - min));


export const SliderRangeControlWithoutButtons = ({
  subtitle = "Subtítulo",
  desc,
  fieldName = "tone",
  value = 0,
  onChange,
  leftButtonText = "Menor",
  rightButtonText = "Mayor",
  LeftIcon = null,
  RightIcon = null,
  min = -100,
  max = 100,
  deleteTemperature,
  onSubtitleChange,
  onDescChange,
  index,
  id
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editSubtitle, setEditSubtitle] = useState(subtitle);
  const [editDesc, setEditDesc] = useState(desc);
  const [editValue, setEditValue] = useState(value || min);
  const [t] = useTranslation("ChatView");
  const currentValue = value || min;

  // Lógica de drag and drop con @dnd-kit
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: id || index });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  
  const handleChange = (newValue) => {
    onChange({ name: fieldName, newValue });
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Guardar cambios
      if (onSubtitleChange) onSubtitleChange(editSubtitle);
      if (onDescChange) onDescChange(editDesc);
      handleChange(editValue);
    }
    setIsEditing(!isEditing);
  };
  const handleSubtitleChange = (e) => {
    setEditSubtitle(e.target.value);
  };

  const handleDescChange = (e) => {
    setEditDesc(e.target.value);
  };

  const handleSliderChange = (percentage) => {
    if (isEditing) {
      setEditValue(percentage);
    } else {
      handleChange(percentage);
    }
  };

  // Actualizar editValue cuando cambie el value externo
  useEffect(() => {
    if (!isEditing) {
      setEditValue(value || min);
    }
  }, [value, min, isEditing]);

  // Actualizar editSubtitle y editDesc cuando cambien las props externas
  useEffect(() => {
    setEditSubtitle(subtitle);
    setEditDesc(desc);
  }, [subtitle, desc]);

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`${styles.MinimalistVolumeSliderContainer} ${isDragging ? styles.dragging : ''}`}
    >
      <div 
        className={styles.grabIconContainer}
        {...attributes}
        {...listeners}
      >
        <GrabIcon />
      </div>
      <div className={styles.subtitleContainer}>
        {isEditing ? (
          <>
            <input
              type="text"
              value={editSubtitle}
              onChange={handleSubtitleChange}
              className={styles.editInput}
              placeholder={t('titleTemperature')}
            />
            <input
              type="text"
              value={editDesc}
              onChange={handleDescChange}
              className={styles.editInput}
              placeholder={t('descTemperature')}
            />
          </>
        ) : (
          <>
            <p>{subtitle || t('titleTemperature') }</p>
            <span>{desc || t('descTemperature') }</span>
          </>
        )}
      </div>
  <div className={styles.quantitySliderContainer}>
  <div>
  <p className={styles.quantitySlider}>- 100</p>
      <MinimalistVolumeSlider 
        value={isEditing ? editValue : currentValue}
        onChange={handleSliderChange}
        disabled={!isEditing}
      />
      <p className={styles.quantitySlider}>+ 100</p>
  </div>
      <Button 
        action={handleEditToggle}
        type={ "white"}
        headerStyle={{padding: "5px"}}
      >
         <PencilEdit />
      </Button>
      
      <DeleteButton
        action={() => deleteTemperature()}
      />
  </div>
    </div>
  )
}


const SliderRangeControl = ({
  subtitle = "Subtítulo",
  fieldName = "tone",
  value = 0,
  onChange,
  leftButtonText = "Menor",
  rightButtonText = "Mayor",
  LeftIcon = null,
  RightIcon = null,
  min = -100,
  max = 100,
}) => {
  const currentValue = value || min;

  const handleChange = (newValue) => {
    onChange({ name: fieldName, newValue });
  };

  return (
    <div>
      <p className={styles.subTitle}>{subtitle} (1-5)</p>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <Button
          action={() =>
            handleChange(Math.max(min, currentValue - 1))
          }
          type="border"
          headerStyle={{
            flexBasis: "120px",
            flexShrink: 0,
            fontSize: "12px",
          }}
        >
          {LeftIcon && <LeftIcon />} {leftButtonText}
        </Button>

        <div style={{ flex: 1, height: "20px" }}>
          <VolumeSlider
            value={valueToPercentage(currentValue, min, max)}
            onChange={(percentage) =>
              handleChange(percentageToValue(percentage, min, max))
            }
          />
        </div>

        <Button
          action={() =>
            handleChange(Math.min(max, currentValue + 1))
          }
          type="border"
          headerStyle={{
            flexBasis: "120px",
            flexShrink: 0,
            fontSize: "12px",
          }}
        >
          {RightIcon && <RightIcon />} {rightButtonText}
        </Button>
      </div>
    </div>
  );
};

export default SliderRangeControl;
