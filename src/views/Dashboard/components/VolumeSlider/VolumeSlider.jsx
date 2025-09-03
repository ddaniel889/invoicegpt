import React, { useEffect, useState } from "react";
import styles from "./VolumeSlider.module.css";

export const MinimalistVolumeSlider = ({ value = 0, onChange, disabled = false }) => {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    if (value !== internalValue) {
      setInternalValue(value);
    }
  }, [value]);

  const handleChange = (val) => {
    if (disabled) return;
    setInternalValue(val);
    onChange?.(val);
  };

  // Convertir el valor de -100 a 100 a un porcentaje de 0 a 100 para la visualización
  const getVisualPercentage = (val) => {
    return ((val + 100) / 200) * 100;
  };


  return (
    <div className={styles.volumeSliderContainerMinimal}>
      <div className={`${styles.sliderContainerMinimal} ${disabled ? styles.disabled : ''}`}>
        <div className={styles.sliderLineMinimal} />
        <div
          className={styles.sliderActiveLineMinimal}
          style={{
            width: `${getVisualPercentage(internalValue)}%`,
            left: '0%',
          }}
        />
        <div
          className={styles.sliderIndicatorMinimal}
          style={{ left: `${getVisualPercentage(internalValue)}%` }}
        />
        <input
          type="range"
          min="-100"
          max="100"
          value={internalValue}
          onChange={(e) => handleChange(Number(e.target.value))}
          className={styles.nativeSliderMinimal}
          disabled={disabled}
        />
      </div>
    </div>
  );
};

const VolumeSlider = ({ value, onChange }) => {
    return (
        <div className={styles.volumeSliderContainer}>
            <div className={styles.sliderContainer}>
                <div
                    className={styles.sliderBackground}
                    style={{ width: `${value}%` }}
                ></div>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className={styles.volumeSlider}
                />
            </div>
        </div>
    );
};

export default VolumeSlider;
