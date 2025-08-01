import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const createWorkspacesAction = createAsyncThunk(
  "workspace/createWorkspacesAction",
  async ({ workspace, createdBy,owner }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/workspace/create-workspace`,
        { workspace, createdBy,owner },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response?.status === 501 || error.response?.status === 502)
        logout();
    }
  }
);
export const getWorkspacesByIdAction = createAsyncThunk(
  "workspace/getWorkspacesByIdAction",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/workspace/get-workspace-by-id/${userId}`,

        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response?.status === 501 || error.response?.status === 502)
        logout();
    }
  }
);

export const inviteMembersToWorkspaceAction = createAsyncThunk(
  "workspace/invite-members-to-workspace",
  async ({ emails, workspaceId, role }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/workspace/invite-members-to-workspace`,
        { emails, workspaceId, role },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response?.status === 501 || error.response?.status === 502)
        logout();
    }
  }
);
export const getMembersSelectedWorkspacesAction = createAsyncThunk(
  "workspace/get-members-selected-workspaces",
  async (_, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/workspace/get-members-selected-workspaces`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response?.status === 501 || error.response?.status === 502)
        logout();
    }
  }
);

  export const updateMemberStatusAction = createAsyncThunk(
    "workspace/update-member-status",
    async ({userId, workspaceId, type}, { rejectWithValue }) => {
      try {
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;
  
        const res = await apiBackend.post(
          `/workspace/update-member-status`,
          {userId, workspaceId, type},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
  
        return res.data;
      } catch (error) {
        console.error("Error sending message:", error);
  
        if (error.response?.status === 501 || error.response?.status === 502)
          logout();
      }
    }
  );