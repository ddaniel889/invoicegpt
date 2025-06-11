import React from 'react';
import styles from './ColorPaletteSelector.module.css';

const palettes = {
  Default: { fgColor: '#000000', bgColor: '#FFFFFF' },
  Vibrant: { fgColor: '#FF00FF', bgColor: '#FFFF00' },
  Monochrome: { fgColor: '#cccc', bgColor: '#CCCCCC' },
  BlueOcean: { fgColor: '#0077CC', bgColor: '#E0F7FA' },
  Forest: { fgColor: '#228B22', bgColor: '#F0FFF0' },
  Sunset: { fgColor: '#FF8C00', bgColor: '#FFF8DC' },
  NeonLights: { fgColor: '#39FF14', bgColor: '#222222' },
  Corporate: { fgColor: '#004080', bgColor: '#F8F9FA' },
  Earthy: { fgColor: '#8B4513', bgColor: '#F5F5DC' },
  DarkMode: { fgColor: '#222222', bgColor: '#222222' },
  Custom: { fgColor: null, bgColor: null },
};

const paletteNames = Object.keys(palettes);

const ColorPaletteSelector = ({ config, onConfigChange }) => {
  let selectedPaletteName = 'Custom';
  for (const [name, colors] of Object.entries(palettes)) {
    if (
      config.fgColor === colors.fgColor &&
      config.bgColor === colors.bgColor
    ) {
      selectedPaletteName = name;
      break;
    }
  }

  const handlePaletteSelect = (paletteName) => {
    const selected = palettes[paletteName];
    if (selected && selected.fgColor !== null) {
      onConfigChange({
        fgColor: selected.fgColor,
        bgColor: selected.bgColor,
      });
    }
  };

  return (
    <div className={styles.colorPaletteSelector}>
      <div className={styles.grid}>
        {paletteNames.map((paletteName) => {
          const palette = palettes[paletteName];
          if (paletteName === 'Custom') return null;
          return (
            <div
              key={paletteName}
              className={`${styles.paletteItem} ${
                selectedPaletteName === paletteName ? styles.selected : ''
              }`}
              onClick={() => handlePaletteSelect(paletteName)}
              title={paletteName}
            >
              <div className={styles.previewPlaceholder}>
                <div
                  className={styles.colorCircle}
                  style={{ backgroundColor: palette.fgColor }}
                ></div>
              </div>
              <span className={styles.paletteName}>{paletteName}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ColorPaletteSelector;
