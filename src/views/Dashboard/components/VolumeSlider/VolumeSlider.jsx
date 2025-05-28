// VolumeSlider.jsx
import React from 'react';
import styles from './VolumeSlider.module.css';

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
