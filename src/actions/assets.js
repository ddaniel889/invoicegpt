import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";


export const getAllAssets = createAsyncThunk(
    "docs/getAllAssets",
    async (_, { rejectWithValue }) => {
      try {
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;
  
        const res = await apiBackend.post(
          "/assets/getAllAssets",
          { },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
  
        console.log('reees product', res)
  
        return res.data.assets; // Retornar datos de la respuesta del servidor
      } catch (error) {
        console.error("Error deleting docs:", error);
  
        if (error.response.status === 501) logout()
  
        return rejectWithValue(
          error.response ? error.response.data : error.message
        );
      }
    }
  );
  
  