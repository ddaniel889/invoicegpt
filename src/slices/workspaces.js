// slices/workspaceSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getWorkspacesByIdAction } from "../actions/workspaces";

const workspaceSlice = createSlice({
  name: "workspace",
  initialState: {
    workspaces: [],
    loading: false,
    error: null,
    selectedWorkspaceId:null
  },
  reducers: {
    clearWorkspaces: (state) => {
      state.workspaces = [];
    },
    setSelectedWorkspaceId: (state, action) => {
      state.selectedWorkspaceId = action.payload; 
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getWorkspacesByIdAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getWorkspacesByIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.workspaces = action.payload?.workspaces || [];
      })
      .addCase(getWorkspacesByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error loading workspaces";
      });
  },
});

export const { clearWorkspaces,setSelectedWorkspaceId  } = workspaceSlice.actions;

export default workspaceSlice.reducer;
