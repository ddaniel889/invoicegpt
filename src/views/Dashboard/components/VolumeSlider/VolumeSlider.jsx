import React, { useState } from 'react';
import styles from './VolumeSlider.module.css';

const VolumeSlider = () => {
    const [volume, setVolume] = useState(50);

    const handleVolumeChange = (event) => {
        setVolume(event.target.value);
    };

    return (
        <div className={styles.volumeSliderContainer}>
        <div className={styles.sliderContainer}>
            <div 
                className={styles.sliderBackground} 
                style={{ width: `${volume}%` }}
            ></div>
            <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className={styles.volumeSlider}
            />
        </div>
    </div>
    );
};
export default VolumeSlider;