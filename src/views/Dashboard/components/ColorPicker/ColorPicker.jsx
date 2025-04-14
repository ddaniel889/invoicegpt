import React, { useState } from "react";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import styles from "./ColorPicker.module.css";
import { SketchPicker } from "react-color";
import { useTranslation } from "react-i18next";

const ColorPicker = ({
  color,
  setColor,
  presetColors,
  setPresetColors,
  setShowColorPicker,
}) => {
  const { t } = useTranslation("navbarAdmin");

  // Estado temporal para el color seleccionado
  const [tempColor, setTempColor] = useState(color);

  // Función para manejar el cambio de color en tiempo real
  const handleColorChange = (newColor) => {
    const { r, g, b, a } = newColor.rgb; // Extrae los valores RGBA
    setTempColor(`rgba(${r}, ${g}, ${b}, ${a})`); // Guarda el color con opacidad
  };

  // Función para confirmar el color seleccionado
  const confirmColorSelection = () => {
    if (!presetColors.includes(tempColor)) {
      setPresetColors([...presetColors, tempColor]); // Agrega el color a presetColors
    }
    // setShowColorPicker(false);
  };

  return (
    <ModalBlackBgTemplate
      customStyle={{ width: "fit-content",minHeight:"40vh" }}
      close={() => setShowColorPicker(false)}
    >
      <div className={styles.NewCategoryContainer}>
        <HeaderCard
          title={t('selectColor')}
          setState={() => {
            setShowColorPicker(false);
          }}
        >
          <Button action={() => setShowColorPicker(false)} type="white">
            {t('cancel')}
          </Button>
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

        {/* Cuadro con el color temporal */}
        <div
          className={styles.colorBox}
          style={{ backgroundColor: tempColor }}
        />

        {/* Componente SketchPicker */}
        <div className={styles.colorPickerContainer}>
          <SketchPicker
            color={tempColor} // Usa el estado temporal
            onChange={handleColorChange} // Actualiza tempColor en tiempo real
            presetColors={presetColors} // Colores predeterminados personalizados
            styles={{
              default: {
                picker: {
                  width: "40%", // Hace que el picker ocupe todo el ancho
                  maxHeight: "500px", // Define una altura máxima
                  overflowY: "auto", // Habilita el scroll vertical cuando sea necesario
                  borderRadius: "8px", // Opcional: Bordes redondeados
                  border:"none",
                  boxShadow: "none",
                },
                saturation: {
                  border:"none",
                  borderRadius: "8px", // Bordes redondeados en el selector de color
                },
                // controls: {
                //   display: "none", // Oculta los controles de opacidad y colores rápidos
                // },
              },
            }}
          />
        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default ColorPicker;
