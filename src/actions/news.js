import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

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
  async ({ category, formatDateToNews, langCode }, { dispatch }) => { // 👈 Destructura el parámetro
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      console.log(langCode,'langCodeeeee')
      // 👇 Agrega el parámetro 'category' a la URL como query string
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