import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  showColorPicker: false,
  colorPickerProps: {
    color: '',
    setColor: null,
    presetColors: [],
    setPresetColors: null,
    selectedFileKey: null,
    onConfirm: null,
    onCancel: null,
  }
};

const colorPickerSlice = createSlice({
  name: 'colorPicker',
  initialState,
  reducers: {
    setShowColorPicker: (state, action) => {
      state.showColorPicker = action.payload;
    },
    setColorPickerProps: (state, action) => {
      state.colorPickerProps = { ...state.colorPickerProps, ...action.payload };
    },
    clearColorPickerProps: (state) => {
      state.colorPickerProps = {
        color: '',
        setColor: null,
        presetColors: [],
        setPresetColors: null,
        selectedFileKey: null,
        onConfirm: null,
        onCancel: null,
      };
    },
    openColorPicker: (state, action) => {
      state.showColorPicker = true;
      console.log('abriendo color picker')
      state.colorPickerProps = { ...state.colorPickerProps, ...action.payload };
    },
    closeColorPicker: (state) => {
      state.showColorPicker = false;
      state.colorPickerProps.onCancel()
      state.colorPickerProps = {
        color: '',
        setColor: null,
        presetColors: [],
        setPresetColors: null,
        selectedFileKey: null,
        onConfirm: null,
        onCancel: null,
      };
    },
  },
});

export const {
  setShowColorPicker,
  setColorPickerProps,
  clearColorPickerProps,
  openColorPicker,
  closeColorPicker,
} = colorPickerSlice.actions;

export default colorPickerSlice.reducer;
