
import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    theme: 'light', 
    colorCustom: '', 
  },
  reducers: {
    setTheme: (state,action) => {
        state.theme = action.payload; 
      },
    setColorCustom: (state, action) => {
        state.colorCustom = action.payload; 
      },
    },
});

export const { setTheme,setColorCustom } = themeSlice.actions;

export default themeSlice.reducer;
