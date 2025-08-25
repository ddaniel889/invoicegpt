
import apiBackend, { axiosMonitor } from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getUpgrade = createAsyncThunk(
  "upgrade/getUpgrade",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiBackend.get("/upgrade");
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);
