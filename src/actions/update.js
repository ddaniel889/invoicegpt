
import apiBackend, { axiosMonitor } from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getUpdate = createAsyncThunk(
  "update/getUpdate",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiBackend.get("/update");
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);




export const updateNote = createAsyncThunk(
  "user/updateNote",
  async (data, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/update`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error deleting notification:", error);

    }
  }
);


export const updateReactionNote = createAsyncThunk(
  "user/updateReactionNote",
  async (data, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/update/reaction`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error deleting notification:", error);

    }
  }
);


export const translateNote = createAsyncThunk(
  "user/translateNote",
  async (data, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/update/translate`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error deleting notification:", error);

    }
  }
);


export const fixedNote = createAsyncThunk(
  "user/fixedNote",
  async (data, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/update/fixed`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error deleting notification:", error);

    }
  }
);

export const getUpdateNotes = createAsyncThunk(
  "user/getUpdateNotes",
  async ({lan, id, search }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const response = await apiBackend.get(`/update`, {
        params: {
          lan: lan,
          id: id,
          search: search,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;

    } catch (error) {
      console.error("Error getting backup:", error);
      throw error;
    }
  }
);


export const deleteCategoryNote = createAsyncThunk(
  "user/deleteCategoryNote",
  async ({ id, lan }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const response = await apiBackend.post(`/update/deleteCategory`, {
        id,
        lan
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;

    } catch (error) {
      console.error("Error deleting notification:", error);

    }
  }
);

export const deleteUpdateNote = createAsyncThunk(
  "user/deleteUpdateNote",
  async ({ id, lan }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      console.log('id-delete-upgrade note', id);
      const response = await apiBackend.post(`/update/delete`, {
        id,
        lan
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log('response-delete-upgrade note', response);
      return response.data;

    } catch (error) {
      console.error("Error deleting notification:", error);
 
    }
  }
);