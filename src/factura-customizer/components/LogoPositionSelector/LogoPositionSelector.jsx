import React from 'react';
import styles from './LogoPositionSelector.module.css';

const LogoPositionSelector = ({ config, onConfigChange }) => {
  const [selectedPosition, setSelectedPosition] = React.useState(
    'Centered (Hide Dots)'
  );

  const positions = [
    'Centered (Hide Dots)',
    'Centered (Show Dots)',
    'Small Margin',
    'Medium Margin',
    'Large Margin',
    'Overlay (Show Through)',
  ];

  const handlePositionSelect = (positionName) => {
    setSelectedPosition(positionName);
  };

  const currentSelectedVisual = selectedPosition;

  return (
    <div className={styles.logoPositionSelector}>
      <label className={styles.label}>Logo Position (Visual Only)</label>
      <div className={styles.grid}>
        {positions.map((position) => (
          <div
            key={position}
            className={`${styles.positionItem} ${
              currentSelectedVisual === position ? styles.selected : ''
            }`}
            onClick={() => handlePositionSelect(position)}
            title={`${position}${
              position.includes('Margin') ? ' - Not Supported' : ''
            }`}
          >
            <div className={styles.previewPlaceholder}></div>
            <span className={styles.positionName}>{position}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoPositionSelector;
