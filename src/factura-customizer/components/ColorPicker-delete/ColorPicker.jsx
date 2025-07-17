import React from 'react';
import styles from './ColorPicker.module.css';

const ColorPicker = ({ initialColor, onChange }) => {
  
  const [color, setColor] = React.useState(initialColor || '#333333');

  const handleChange = (event) => {
    const newColor = event.target.value;
    setColor(newColor);
    if (onChange) {
      onChange(newColor);
    }
  };

  const handleContainerClick = () => {
    document.getElementById(`color-picker-${initialColor}`).click();
  };

  return (
    <div className={styles.colorPickerContainer} onClick={handleContainerClick}>
      <div
        className={styles.colorPreview}
        style={{ backgroundColor: color }}
      ></div>
      <span className={styles.colorValue}>{color.toUpperCase()}</span>
      <input
        type='color'
        value={color}
        onChange={handleChange}
        className={styles.colorInputHidden}
        id={`color-picker-${initialColor}`} 
      />
    </div>
  );
};

export default ColorPicker;
