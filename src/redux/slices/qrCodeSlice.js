import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { connectDB } from '../../utils/db';

// Async thunk for saving QR config to db_id_qr
export const saveQRConfigToDb = createAsyncThunk(
  'qrCode/saveToDb',
  async ({ config, userId }) => {
    console.log('saveQRConfigToDb', 'config', config, 'userId', userId);
    try {
      const dbQr = await connectDB(`db_${userId}_qr`);
      const result = await dbQr.insert({
        ...config,
        _id: config.id || `qr-${Date.now()}`,
        type: 'qr_config',
        createdAt: new Date().toISOString()
      });
      return { ...config, _rev: result.rev };
    } catch (error) {
      console.error('Error saving QR config:', error);
      throw error;
    }
  }
);

// Async thunk for saving selected QR config to db_id_docs
export const saveSelectedQRConfigToDb = createAsyncThunk(
  'qrCode/saveSelectedToDb',
  async ({ config, userId, docId }) => {
    console.log('saveSelectedQRConfigToDb', 'config', config, 'userId', userId, 'docId', docId);
    try {
      const dbDocs = await connectDB(`db_${userId}_docs`);
      const doc = await dbDocs.get(docId).catch(() => ({ _id: docId }));
      const updatedDoc = {
        ...doc,
        qrConfig: config,
        updatedAt: new Date().toISOString()
      };
      const result = await dbDocs.insert(updatedDoc);
      return { config, docId, rev: result.rev };
    } catch (error) {
      console.error('Error saving selected QR config:', error);
      throw error;
    }
  }
);

const initialState = {
  savedConfigs: [],
  selectedConfig: null,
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveQRConfigToDb.pending, (state) => {
        state.loading = true;
      })
      .addCase(saveQRConfigToDb.fulfilled, (state, action) => {
        state.loading = false;
        // Update the saved config with the database revision
        const index = state.savedConfigs.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.savedConfigs[index] = action.payload;
        }
      })
      .addCase(saveQRConfigToDb.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(saveSelectedQRConfigToDb.pending, (state) => {
        state.loading = true;
      })
      .addCase(saveSelectedQRConfigToDb.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(saveSelectedQRConfigToDb.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { saveQRConfig, selectQRConfig, deleteQRConfig } = qrCodeSlice.actions;
export default qrCodeSlice.reducer;
