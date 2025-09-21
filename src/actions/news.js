import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { LandPlot } from "lucide-react";

export const syncNews = createAsyncThunk(
    "news/sync",
    async ({data, date}, { dispatch }) => {
      try {
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;
         const response = await apiBackend.post(`/news/sync`, {data, date}, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  );
export const getNews = createAsyncThunk(
  "news/getNews",
  async ({ category, formatDateToNews, langCode }, { dispatch }) => { 
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      const response = await apiBackend.get(`/news/getNews?category=${encodeURIComponent(category)}&date=${formatDateToNews}&langCode=${encodeURIComponent(langCode)}`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);
export const checkNewsHour = createAsyncThunk(
  'news/checkNewsHourExistence',
  async (payload, { rejectWithValue }) => {
    if (!payload) {
      return rejectWithValue("No se proporcionaron parámetros para verificar la hora de noticias.");
    }

    const { date, hour, category, langCode } = payload; // <-- Ahora seguro

    if (!date || !category || !langCode) {
      return rejectWithValue("Faltan parámetros obligatorios: date, category, langCode");
    }

    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const response = await apiBackend.post(
        '/news/checkHour',
        { date, hour, category, langCode },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.exists;

    } catch (err) {
      if (err.status === 404 || err.message?.includes('missing') || err.error === 'not_found') {
        console.log(`ℹ️ Documento no encontrado: ${docId}`);
        return res.status(200).json({
          success: true,
          exists: false,
          message: "No existe registro para esta hora",
        });
      } else {
        console.error("❌ Error inesperado al obtener documento:", err);
      
        return res.status(500).json({
          success: false,
          message: "Error interno al verificar registro",
          error: err.message || "unknown_error"
        });
      }
    }
  }
);

export const getStock = createAsyncThunk(
    "news/getStock",
    async () => {
      try {
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;
        
        const response = await apiBackend.post(`/news/getStock`,{}, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  );  
export const recordNewsHour = createAsyncThunk(
  'news/recordNewsHour',
  async ({ date, hour, category, langCode }, { rejectWithValue }) => {
    console.log(date, hour, category,langCode,"AQUII")
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      // ✅ Axios: cuerpo como segundo argumento
      const response = await apiBackend.post(
        '/news/recordHour',
        { date, hour, category, langCode }, // 👈 cuerpo
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data; // ya parseado

    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const autocomplete = createAsyncThunk(
  'news/autocomplete',
  async ({ texto,maxTokens }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const response = await apiBackend.post(
        '/news/autocomplete',
        { texto,maxTokens }, // 👈 cuerpo
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data; // ya parseado

    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);