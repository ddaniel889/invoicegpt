import React from 'react';
import styles from './ColorPicker.module.css';

const ColorPicker = ({ initialColor, onChange }) => {
  // Placeholder implementation - a real color picker would be more complex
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
      {/* Basic input type="color" for simplicity, replace with a proper library if needed */}
      <input
        type='color'
        value={color}
        onChange={handleChange}
        className={styles.colorInputHidden}
        id={`color-picker-${initialColor}`} // Basic unique ID
      />
    </div>
  );
};

export default ColorPicker;
