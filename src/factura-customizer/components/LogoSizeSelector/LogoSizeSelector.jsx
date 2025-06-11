import React from 'react';
import styles from './LogoSizeSelector.module.css';

const sizeMap = {
  Tiny: { width: 32, height: 32 },
  Small: { width: 56, height: 56 },
  Medium: { width: 80, height: 80 },
  Large: { width: 104, height: 104 },
  'Extra Large': { width: 128, height: 128 },
  Maximum: { width: 152, height: 152 },
};

const sizes = Object.keys(sizeMap);

const findClosestSizeName = (currentWidth) => {
  let closest = 'Medium';
  let minDiff = Infinity;
  for (const [name, { width }] of Object.entries(sizeMap)) {
    const diff = Math.abs(width - currentWidth);
    if (diff < minDiff) {
      minDiff = diff;
      closest = name;
    }
  }
  return closest;
};

const LogoSizeSelector = ({ config, onConfigChange }) => {
  const selectedSize = findClosestSizeName(config.logoWidth || 60);

  const handleSelect = (size) => {
    const dims = sizeMap[size];
    if (dims) {
      onConfigChange({
        logoWidth: dims.width,
        logoHeight: dims.height,
      });
    }
  };

  return (
    <div className={styles.logoSizeSelector}>
      <label className={styles.label}>Logo Size</label>
      <div className={styles.grid}>
        {sizes.map((size) => (
          <div
            key={size}
            className={`${styles.sizeItem} ${
              selectedSize === size ? styles.selected : ''
            }`}
            onClick={() => handleSelect(size)}
            title={size}
          >
            <div className={styles.previewPlaceholder}></div>
            <span className={styles.sizeName}>{size}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoSizeSelector;
