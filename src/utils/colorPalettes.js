// Shared Color Palette Utility
// This file provides centralized color definitions and utilities for consistent
// color management across the application

// Standard color palettes for general use
export const standardColorPalettes = {
  Default: { primary: '#000000', secondary: '#FFFFFF', name: 'Default' },
  Vibrant: { primary: '#FF00FF', secondary: '#FFFF00', name: 'Vibrant' },
  Monochrome: { primary: '#CCCCCC', secondary: '#CCCCCC', name: 'Monochrome' },
  BlueOcean: { primary: '#0077CC', secondary: '#E0F7FA', name: 'Blue Ocean' },
  Forest: { primary: '#228B22', secondary: '#F0FFF0', name: 'Forest' },
  Sunset: { primary: '#FF8C00', secondary: '#FFF8DC', name: 'Sunset' },
  NeonLights: { primary: '#39FF14', secondary: '#222222', name: 'Neon Lights' },
  Corporate: { primary: '#004080', secondary: '#F8F9FA', name: 'Corporate' },
  Earthy: { primary: '#8B4513', secondary: '#F5F5DC', name: 'Earthy' },
  DarkMode: { primary: '#222222', secondary: '#222222', name: 'Dark Mode' },
};

// QR Code specific palettes (maintaining existing structure for backward compatibility)
export const qrColorPalettes = {
  Default: { fgColor: '#000000', bgColor: '#FFFFFF' },
  Vibrant: { fgColor: '#FF00FF', bgColor: '#FFFF00' },
  Monochrome: { fgColor: '#CCCCCC', bgColor: '#CCCCCC' },
  BlueOcean: { fgColor: '#0077CC', bgColor: '#E0F7FA' },
  Forest: { fgColor: '#228B22', bgColor: '#F0FFF0' },
  Sunset: { fgColor: '#FF8C00', bgColor: '#FFF8DC' },
  NeonLights: { fgColor: '#39FF14', bgColor: '#222222' },
  Corporate: { fgColor: '#004080', bgColor: '#F8F9FA' },
  Earthy: { fgColor: '#8B4513', bgColor: '#F5F5DC' },
  DarkMode: { fgColor: '#222222', bgColor: '#222222' },
  Custom: { fgColor: null, bgColor: null },
};

// Preset colors for simple color pickers (maintaining existing structure)
export const presetColors = [
  "#000000",
  "#6B46C1",
  "#D6BCFA", 
  "#2B6CB0",
  "#90CDF4",
  "#E53E3E",
  "#ED8936",
  "#38A169",
  "#4FD1C5",
  "#ECC94B",
];

// Calendar specific colors (matching existing calendar component)
export const calendarColors = [
  { hex: '#FF5733', label: 'Red' },
  { hex: '#33FF57', label: 'Green' },
  { hex: '#3357FF', label: 'Blue' },
  { hex: '#FF33F1', label: 'Pink' },
  { hex: '#F1FF33', label: 'Yellow' },
  { hex: '#33FFF1', label: 'Cyan' },
  { hex: '#FF8C33', label: 'Orange' },
  { hex: '#8C33FF', label: 'Purple' },
  { hex: '#33FF8C', label: 'Light Green' },
  { hex: '#FF3333', label: 'Bright Red' },
];

// Utility functions for color palette management
export const colorPaletteUtils = {
  /**
   * Get palette names for a specific palette type
   * @param {string} paletteType - Type of palette ('standard', 'qr', 'preset', 'calendar')
   * @returns {Array} Array of palette names
   */
  getPaletteNames: (paletteType = 'standard') => {
    switch (paletteType) {
      case 'qr':
        return Object.keys(qrColorPalettes);
      case 'preset':
        return presetColors;
      case 'calendar':
        return calendarColors.map(color => color.label);
      case 'standard':
      default:
        return Object.keys(standardColorPalettes);
    }
  },

  /**
   * Get a specific palette by name and type
   * @param {string} paletteName - Name of the palette
   * @param {string} paletteType - Type of palette
   * @returns {Object|null} Palette object or null if not found
   */
  getPalette: (paletteName, paletteType = 'standard') => {
    switch (paletteType) {
      case 'qr':
        return qrColorPalettes[paletteName] || null;
      case 'calendar':
        return calendarColors.find(color => color.label === paletteName) || null;
      case 'standard':
      default:
        return standardColorPalettes[paletteName] || null;
    }
  },

  /**
   * Find palette name by colors
   * @param {Object} colors - Color object to match
   * @param {string} paletteType - Type of palette to search in
   * @returns {string} Palette name or 'Custom'
   */
  findPaletteName: (colors, paletteType = 'standard') => {
    let palettes;
    switch (paletteType) {
      case 'qr':
        palettes = qrColorPalettes;
        for (const [name, palette] of Object.entries(palettes)) {
          if (colors.fgColor === palette.fgColor && colors.bgColor === palette.bgColor) {
            return name;
          }
        }
        break;
      case 'standard':
      default:
        palettes = standardColorPalettes;
        for (const [name, palette] of Object.entries(palettes)) {
          if (colors.primary === palette.primary && colors.secondary === palette.secondary) {
            return name;
          }
        }
        break;
    }
    return 'Custom';
  },

  /**
   * Convert between different color palette formats
   * @param {Object} palette - Source palette
   * @param {string} fromFormat - Source format ('standard', 'qr')
   * @param {string} toFormat - Target format ('standard', 'qr')
   * @returns {Object} Converted palette
   */
  convertPaletteFormat: (palette, fromFormat, toFormat) => {
    if (fromFormat === 'standard' && toFormat === 'qr') {
      return {
        fgColor: palette.primary,
        bgColor: palette.secondary,
      };
    }
    if (fromFormat === 'qr' && toFormat === 'standard') {
      return {
        primary: palette.fgColor,
        secondary: palette.bgColor,
        name: palette.name || 'Custom',
      };
    }
    return palette;
  },

  /**
   * Validate if a color string is valid
   * @param {string} color - Color string to validate
   * @returns {boolean} True if valid color
   */
  isValidColor: (color) => {
    if (!color || typeof color !== 'string') return false;
    // Check hex colors
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)) return true;
    // Check rgb/rgba colors
    if (/^rgba?\([\d\s,\.]+\)$/.test(color)) return true;
    // Check named colors (basic check)
    const namedColors = ['black', 'white', 'red', 'green', 'blue', 'yellow', 'purple', 'orange', 'pink', 'gray', 'grey'];
    if (namedColors.includes(color.toLowerCase())) return true;
    return false;
  },
};

// Export default for convenience
export default {
  standardColorPalettes,
  qrColorPalettes,
  presetColors,
  calendarColors,
  colorPaletteUtils,
}; 