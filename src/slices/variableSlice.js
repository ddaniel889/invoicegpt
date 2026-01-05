import { createVariable, getVariable } from "../actions/user";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    variables: [],
    loading: false,
    error: null,
    currentCode: null,
  };
  

const variableSlice = createSlice({
  name: "variables",
  initialState,
  reducers: {
    setCurrentCode: (state, action) => {
      state.currentCode = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getVariable.pending, (state) => {
        state.loading = true;
      })
      .addCase(getVariable.fulfilled, (state, action) => {
        state.loading = false;
        state.variables = action.payload; 
      })
      .addCase(getVariable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      
  },
});
export const { setCurrentCode } = variableSlice.actions;
export default variableSlice.reducer;
