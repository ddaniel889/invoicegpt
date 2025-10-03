import { SketchPicker } from "react-color";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";
import styles from "./ColorPicker.module.css";
import Button from "../Button/Button";
import HeaderCard from "../HeaderCard/HeaderCard";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";

const ColorPicker = ({
  color,
  setColor,
  presetColors,
  setPresetColors,
  setShowColorPicker,
  selectedFileKey
}) => {
  const { t } = useTranslation("navbarAdmin");
  const dispatch = useDispatch()
  const [tempColor, setTempColor] = useState(color);
  const [tempPresetColors, setTempPresetColors] = useState(presetColors || []);

  useEffect(() => {
    setTempColor(color);
  }, [color]);

  useEffect(() => {
    setTempPresetColors(presetColors || []);
  }, [presetColors]);

  const handleColorChange = (newColor) => {
    const { r, g, b, a } = newColor.rgb; 
    setTempColor(`rgba(${r}, ${g}, ${b}, ${a})`); 
  };

  const confirmColorSelection = () => {
    if (!tempPresetColors.includes(tempColor)) {
      const newPresetColors = [...tempPresetColors, tempColor];
      setTempPresetColors(newPresetColors);
      if (setPresetColors) {
        setPresetColors(newPresetColors);
      }
    }
  };

  const handleSelect = () => {
    if (setColor) {
      setColor(tempColor);
    }
    if (setShowColorPicker) {
      setShowColorPicker();
    }
  };

  return (
    <ModalBlackBgTemplate
      close={() => setShowColorPicker && setShowColorPicker()}
      customStyle={{ width: "fit-content",minHeight:"200px" }}
    >
      <div className={styles.NewCategoryContainer}>
        <HeaderCard
          setState={() => {
            if (setShowColorPicker) {
              setShowColorPicker();
            }
          }}
        >
       
          <Button action={confirmColorSelection}>{t('acept')}</Button>
          <Button
            action={handleSelect}
          >
            {t('select')}
          </Button>
        </HeaderCard>

        <div
          className={styles.colorBox}
          style={{ backgroundColor: tempColor }}
        />

        <div className={styles.colorPickerContainer}>
          <SketchPicker
            color={tempColor} 
            onChange={handleColorChange} 
            presetColors={tempPresetColors} 
            styles={{
              default: {
                picker: {
                  overflowY: "auto", 
                  borderRadius: "8px", 
                  border:"none",
                  boxShadow: "none",
                },
                saturation: {
                  border:"none",
                  borderRadius: "8px", 
                },
               
              },
            }}
          />
        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default ColorPicker;