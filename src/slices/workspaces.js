import { createSlice } from "@reduxjs/toolkit";
import { getMembersSelectedWorkspacesAction, getSelectedWorkspace, getWorkspacesByIdAction, getUserInfoInWorkspaceAction } from "../actions/workspaces";

const workspaceSlice = createSlice({
  name: "workspace",
  initialState: {
    workspaces: [],
    workspaceSelected: {},
    loading: false,
    error: null,
    selectedWorkspaceId:null,
    membersWorkspaceSelected:[],
    accountInfoInSelectedWorkspace:null,
    currentUserWorkspaceInfo: null,
    permissionsUserInWorkspace: {
      inviteUsers: false,
      approveDocuments: false,
      manageAutomation: 2,
      manageTables: 2,
      manageBots: 2,
      manageConversations: 2,
      type:null
    },
    loadingUserInfo: false,
    errorUserInfo: null
  },
  reducers: {

    setSelectedWorkspaceId: (state, action) => {
      state.selectedWorkspaceId = action.payload; 
    },
    setSelectWorkspace: (state, action) => {
      state.workspaceSelected = action.payload; 
    },
    clearCurrentUserWorkspaceInfo: (state) => {
      state.currentUserWorkspaceInfo = null;
      state.loadingUserInfo = false;
      state.errorUserInfo = null;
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
      })
      .addCase(getSelectedWorkspace.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSelectedWorkspace.fulfilled, (state, action) => {
        state.loading = false;
        state.workspaceSelected = action.payload?.workspace;
      })
      .addCase(getSelectedWorkspace.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error loading workspaces";
      })
      .addCase(getUserInfoInWorkspaceAction.pending, (state) => {
        state.loadingUserInfo = true;
        state.errorUserInfo = null;
      })
      .addCase(getUserInfoInWorkspaceAction.fulfilled, (state, action) => {
        state.loadingUserInfo = false;
        state.currentUserWorkspaceInfo = action.payload?.userWorkspaceInfo || null;
        console.log('action.payload?.userWorkspaceInfo',action.payload?.userWorkspaceInfo)
        state.errorUserInfo = null;
        
        // Extraer valores del role si existe
        if (action.payload?.userWorkspaceInfo?.role) {
          const role = action.payload.userWorkspaceInfo.role;
          
          // Extraer inviteUsers y approveDocuments
          state.permissionsUserInWorkspace.inviteUsers = role.inviteUsers || false;
          state.permissionsUserInWorkspace.approveDocuments = role.approveDocuments || false;
          state.permissionsUserInWorkspace.type = role.type || null;
          // Extraer permissions del string de 5 números
            const permissions = role?.permissions?.split('').map(Number);
            
            state.permissionsUserInWorkspace.manageAutomation = permissions?.[0] || 2;
            state.permissionsUserInWorkspace.manageTables = permissions?.[1] || 2;
            state.permissionsUserInWorkspace.manageBots = permissions?.[2] || 2;
            state.permissionsUserInWorkspace.manageConversations = permissions?.[3] || 2;
            // El 5to número (permissions[4]) no se utiliza por ahora
        }
      })
      .addCase(getUserInfoInWorkspaceAction.rejected, (state, action) => {
        state.loadingUserInfo = false;
        state.errorUserInfo = action.payload || "Error obteniendo información del usuario en el workspace";
      });
  },
});

export const { clearWorkspaces,setSelectedWorkspaceId,setSelectWorkspace,clearCurrentUserWorkspaceInfo } = workspaceSlice.actions;

export default workspaceSlice.reducer;
