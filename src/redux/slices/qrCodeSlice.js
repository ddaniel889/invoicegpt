import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  savedConfigs: [], // Stores all saved QR configurations in db_id_qr
  selectedConfig: null, // Currently selected configuration for the current document
  loading: false,
  error: null
};

const qrCodeSlice = createSlice({
  name: 'qrCode',
  initialState,
  reducers: {
    saveQRConfig: (state, action) => {
      const config = action.payload;
      const existingIndex = state.savedConfigs.findIndex(
        (saved) => saved.id === config.id
      );

      if (existingIndex !== -1) {
        state.savedConfigs[existingIndex] = config;
      } else {
        state.savedConfigs.push({
          ...config,
          id: `qr-${Date.now()}`,
        });
      }
    },
    selectQRConfig: (state, action) => {
      state.selectedConfig = action.payload;
    },
    deleteQRConfig: (state, action) => {
      state.savedConfigs = state.savedConfigs.filter(
        (config) => config.id !== action.payload
      );
      if (state.selectedConfig?.id === action.payload) {
        state.selectedConfig = null;
      }
    },
  }
});

export const { saveQRConfig, selectQRConfig, deleteQRConfig } = qrCodeSlice.actions;
export default qrCodeSlice.reducer;
