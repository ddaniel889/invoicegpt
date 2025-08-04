// slices/workspaceSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getMembersSelectedWorkspacesAction, getWorkspacesByIdAction } from "../actions/workspaces";

const workspaceSlice = createSlice({
  name: "workspace",
  initialState: {
    workspaces: [],
    loading: false,
    error: null,
    selectedWorkspaceId:null,
    membersWorkspaceSelected:[],
    accountInfoInSelectedWorkspace:null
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
        console.log('obteniendo workspace slice',action)
      })
      .addCase(getWorkspacesByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error loading workspaces";
      })
      .addCase(getMembersSelectedWorkspacesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMembersSelectedWorkspacesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.membersWorkspaceSelected = action.payload?.members || [];
        state.accountInfoInSelectedWorkspace = action.payload?.accountInfo || null;
      })
      .addCase(getMembersSelectedWorkspacesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error loading workspaces";
      });
  },
});

export const { clearWorkspaces,setSelectedWorkspaceId  } = workspaceSlice.actions;

export default workspaceSlice.reducer;
