import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";


export const createWorkspacesAction = createAsyncThunk(
    "chat/sendMessage",
    async ({ workspace,createdBy }, { rejectWithValue }) => {
      try {
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;
  
        const res = await apiBackend.post(
          `/workspace/create-workspace`,
          {workspace,createdBy},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
  
        return res.data
  
  
      } catch (error) {
        console.error("Error sending message:", error);
  
        if (error.response?.status === 501 || error.response?.status === 502) logout();
  
      }
    }
  );
export const getWorkspacesByIdAction = createAsyncThunk(
    "chat/sendMessage",
    async ({userId}, { rejectWithValue }) => {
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
  
        return res.data
  
  
      } catch (error) {
        console.error("Error sending message:", error);
  
        if (error.response?.status === 501 || error.response?.status === 502) logout();
  
      }
    }
  );