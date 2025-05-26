// En tu slice de Redux
import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    theme: 'light', // Puedes cambiar 'light' a 'dark' si prefieres iniciar con el tema oscuro
    colorCustom: '', 
  },
  reducers: {
    setTheme: (state,action) => {
        state.theme = action.payload; // Actualiza el tema con el valor recibido
      },
    setColorCustom: (state, action) => {
        state.colorCustom = action.payload; // Actualiza el color personalizado
      },
    },
});

export const { setTheme,setColorCustom } = themeSlice.actions;

export default themeSlice.reducer;
