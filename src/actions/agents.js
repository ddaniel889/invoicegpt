import { createAsyncThunk } from "@reduxjs/toolkit";
import apiBackend from "@src/apiBackend.js";

export const getAgents = createAsyncThunk(
    "/chat/getAgents",
    async ( { rejectWithValue }) => {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

  console.log('tokentokentokentokentokentokentoken11',token)
      try {
        // Realizar solicitud GET para obtener los agentes según searchTerm
        const res = await apiBackend.get(`/chat/get-agents`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          
          console.log('res.datares.datares.datares.datares.data',res.data)
  
        return res.data;  // Devolver los datos de la respuesta
      } catch (error) {
        console.error("Error fetching agents:", error);
        return rejectWithValue(
          error.response?.data || "Failed to fetch agents"
        );
      }
    }
  );