import { SketchPicker } from "react-color";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState } from "react";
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

  const handleColorChange = (newColor) => {
    const { r, g, b, a } = newColor.rgb; 
    setTempColor(`rgba(${r}, ${g}, ${b}, ${a})`); 
  };

  const confirmColorSelection = () => {
    if (!presetColors.includes(tempColor)) {
      setPresetColors([...presetColors, tempColor]); 
    }
    
  };

  return (
    <ModalBlackBgTemplate
      customStyle={{ width: "fit-content",minHeight:"200px" }}
      close={() => setShowColorPicker(false)}
    >
      <div className={styles.NewCategoryContainer}>
        <HeaderCard
          setState={() => {
            setShowColorPicker(false);
          }}
        >
       
          <Button
            action={() => {
              setShowColorPicker(false);
              setColor(tempColor);
            }}
          >
            {t('select')}
          </Button>
          <Button action={confirmColorSelection}>{t('acept')}</Button>
        </HeaderCard>

        <div
          className={styles.colorBox}
          style={{ backgroundColor: tempColor }}
        />

        <div className={styles.colorPickerContainer}>
          <SketchPicker
            color={tempColor} 
            onChange={handleColorChange} 
            presetColors={presetColors} 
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