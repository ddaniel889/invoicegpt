import { logout } from "./user.js";
import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";



export const sendMessagePlugin = createAsyncThunk(
  "plugins/sendMessagePlugin",
  async ({ pluginId, message }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(`/plugins/${pluginId}/send-message`, { message }, { headers: { Authorization: `Bearer ${token}` } });
      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const getPlugins = createAsyncThunk(
  "plugins/getPlugins",
  async (_payload, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      try {
        const res = await apiBackend.get(`/plugins`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return res.data; // { success, plugins }
      } catch (errPrimary) {
        // Fallback to legacy path
        const resFallback = await apiBackend.get(`/plugin`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return resFallback.data;
      }
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
      console.error("Error fetching plugins:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const getPlugin = createAsyncThunk(
  "plugins/getPlugin",
  async ({ pluginId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      try {
        const res = await apiBackend.get(`/plugins/${pluginId}` , {
          headers: { Authorization: `Bearer ${token}` },
        });
        return res.data; // { success, id, name, description, ... }
      } catch (errPrimary) {
        const resFallback = await apiBackend.get(`/plugin/${pluginId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return resFallback.data;
      }
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
      console.error("Error fetching plugin:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);



export const postPlugin = createAsyncThunk(
  "plugins/postPlugin",
  async ({ pluginId, name, description, uis, states, status, debug, messages, logs }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      try {
        const res = await apiBackend.post(
          `/plugins/${pluginId}`,
          { name, description, uis, states, status, debug, messages, logs },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        return res.data; // { success, ok, id, rev }
      } catch (errPrimary) {
        const resFallback = await apiBackend.post(
          `/plugin/${pluginId}`,
          { name, description, uis, states, status, debug, messages, logs },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        return resFallback.data;
      }
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();  
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);



export const deletePlugin = createAsyncThunk(
  "plugins/deletePlugin",
  async ({ pluginId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      try {
        const res = await apiBackend.delete(`/plugins/${pluginId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return res.data; // { success, ok, id, rev }
      } catch (errPrimary) {
        const resFallback = await apiBackend.delete(`/plugin/${pluginId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return resFallback.data;
      }
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const clonePlugin = createAsyncThunk(
  "plugins/clonePlugin",
  async ({ pluginId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      try {
        const res = await apiBackend.post(
          `/plugins/${pluginId}/clone`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        return res.data; // { success, newId }
      } catch (errPrimary) {
        const resFallback = await apiBackend.post(
          `/plugin/${pluginId}/clone`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        return resFallback.data;
      }
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);




export const getChatPlugin = createAsyncThunk(
  "plugins/getChatPlugin",
  async ({ pluginId, chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(`/plugins/${pluginId}/${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);



export const gptPlugin = createAsyncThunk(
  "plugins/gptPlugin",
  async ({ pluginId, chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(`/plugins/${pluginId}/${chatId}/gpt`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);

      