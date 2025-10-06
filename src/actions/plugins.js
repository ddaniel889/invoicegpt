import { logout } from "./user.js";
import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";



export const getPlugins = createAsyncThunk(
  "chat/getPlugins",
  async ({  }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/plugins`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();

      console.error("Error fetching chats:", error);

    }
  }
);


export const getPlugin = createAsyncThunk(
  "chat/getPlugin",
  async ({ pluginId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/plugins/${pluginId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();

      console.error("Error fetching chats:", error);

    }
  }
);



export const postPlugin = createAsyncThunk(
  "chat/postPlugin",
  async ({ query = "" }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/plugins/${pluginId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();   
    }
  }
);



export const deletePlugin = createAsyncThunk(
  "chat/deletePlugin",
  async ({ query = "" }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.delete(
        `/plugins/${pluginId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);

export const clonePlugin = createAsyncThunk(
  "chat/clonePlugin",
  async ({ pluginId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/plugins/${pluginId}/clone`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);




export const getChatPlugin = createAsyncThunk(
  "chat/getChatPlugin",
  async ({ pluginId, chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get( 
        `/plugins/${pluginId}/${chatId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);



export const gptPlugin = createAsyncThunk(
  "chat/gptPlguin",
  async ({ pluginId, chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/plugins/${pluginId}/${chatId}/gpt`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);

      