import React from 'react';
import styles from './StyleSelector.module.css';
import {
  corporateQr,
  defaultQr,
  elegantQr,
  executiveQr,
  minimalQr,
  modernQr,
  neonQr,
  techwaveQr,
  vintageQr,
} from '../../assets';

const styleImages = {
  Default: defaultQr,
  Executive: executiveQr,
  Techwave: techwaveQr,
  'Elegant Gold': elegantQr,
  Minimalist: minimalQr,
  Corporate: corporateQr,
  Neon: neonQr,
  Vintage: vintageQr,
  'Modern Minimal': modernQr,
};

const stylesData = [
  {
    name: 'Default',
    preview: defaultQr,
    qrStyle: 'squares',
    fgColor: '#000000',
    bgColor: '#FFFFFF',
    eyeRadius: null,
    eyeColor: null,
  },
  {
    name: 'Executive',
    preview: executiveQr,
    qrStyle: 'dots',
    fgColor: '#000000',
    bgColor: '#FFFFFF',
    eyeRadius: null,
    eyeColor: null,
  },
  {
    name: 'Techwave',
    preview: techwaveQr,
    qrStyle: 'squares',
    fgColor: '#0078D7',
    bgColor: '#F0F8FF',
    eyeRadius: [10, 10, 10, 10],
    eyeColor: '#0078D7',
  },
  {
    name: 'Elegant Gold',
    preview: elegantQr,
    qrStyle: 'squares',
    fgColor: '#D4AF37',
    bgColor: '#FFFFFF',
    eyeRadius: null,
    eyeColor: '#D4AF37',
  },
  {
    name: 'Minimalist',
    preview: minimalQr,
    qrStyle: 'squares',
    fgColor: '#555555',
    bgColor: '#F5F5F5',
    eyeRadius: [5, 5, 5, 5],
    eyeColor: null,
  },
  {
    name: 'Corporate',
    preview: corporateQr,
    qrStyle: 'squares',
    fgColor: '#003366',
    bgColor: '#FFFFFF',
    eyeRadius: null,
    eyeColor: '#003366',
  },
  {
    name: 'Neon',
    preview: neonQr,
    qrStyle: 'dots',
    fgColor: '#00FF00',
    bgColor: '#000000',
    eyeRadius: null,
    eyeColor: '#00FF00',
  },
  {
    name: 'Vintage',
    preview: vintageQr,
    qrStyle: 'squares',
    fgColor: '#8B4513',
    bgColor: '#F5F5DC',
    eyeRadius: null,
    eyeColor: '#8B4513',
  },
  {
    name: 'Modern Minimal',
    preview: modernQr,
    qrStyle: 'dots',
    fgColor: '#333333',
    bgColor: '#FFFFFF',
    eyeRadius: [8, 8, 8, 8],
    eyeColor: null,
  },
];

const StyleSelector = ({ config, onConfigChange }) => {
  const selectedStyleName = config.qrStyleName || 'Default';

  const handleStyleSelect = (styleName) => {
    const selectedStyle = stylesData.find((style) => style.name === styleName);
    if (selectedStyle) {
      onConfigChange({
        qrStyle: selectedStyle.qrStyle,
        fgColor: selectedStyle.fgColor,
        bgColor: selectedStyle.bgColor,
        eyeRadius: selectedStyle.eyeRadius,
        eyeColor: selectedStyle.eyeColor,
        qrStyleName: styleName,
      });
    }
  };

  return (
    <div className={styles.styleSelector}>
      <div className={styles.selectedStyleDisplay}>
        <p className={styles.selectedStyleLabel}>Selected Style:</p>
        <p className={styles.selectedStyleName}>{selectedStyleName}</p>
      </div>
      <div className={styles.grid}>
        {stylesData.map((style) => (
          <div
            key={style.name}
            className={`${styles.styleItem} ${
              selectedStyleName === style.name ? styles.selected : ''
            }`}
            onClick={() => handleStyleSelect(style.name)}
            title={style.name}
          >
            <img
              src={styleImages[style.name]}
              alt={`${style.name} preview`}
              className={styles.previewImage}
            />
            <span className={styles.styleName}>{style.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;
