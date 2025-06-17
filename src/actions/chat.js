import apiBackend from "@src/apiBackend.js";
import { logout } from "@src/actions/user.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchByMenu = createAsyncThunk(
  "chat/fetchByMenu",
  async ({ query = "" }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/chat/list?search=${encodeURIComponent(query)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );


      // La respuesta incluirá los chats con sus días de antigüedad
      return res.data;
    } catch (error) {
      if (error.response.status === 501) logout();

      console.error("Error fetching chats:", error);
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const fetchByChat = createAsyncThunk(
  "chat/fetchByChat",
  async ({ chatId }, { rejectWithValue }) => {
    try {
      console.log('buscando chat por este id:',chatId)
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(`/chat/${chatId}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error) {
      console.error("Error fetching chat messages:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);
export const getChatAgents = createAsyncThunk(
  "chat/getChatAgents",
  async ({ agentName,type }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/chat/${agentName}/agentChat/messages/${type}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error fetching chat messages:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const deleteChat = createAsyncThunk(
  "chat/deleteChat",
  async ({ chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.delete(`/chat/${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error) {
      console.error("Error deleting chat:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

// export const sendMessage = createAsyncThunk(
//   "chat/sendMessage",
//   async ({ agentId, chatId, text }, { rejectWithValue }) => {
//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         `/chat/${agentId}/${chatId}/messages`,
//         { text },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       return {
//         ...res.data,
//         chatId: chatId,
//       };
//     } catch (error) {
//       console.error("Error sending message:", error);

//       if (error.response.status === 501) logout();

//       return rejectWithValue(
//         error.response ? error.response.data : error.message
//       );
//     }
//   }
// );

export const restartLastMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/chat/${chatId}/restart-messages`,
        {  },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data
        

    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const searchInWebAction = createAsyncThunk(
  "chat/sendMessage",
  async ({ chatId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/chat/${chatId}/search-in-web`,
        {  },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data
        

    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const validateTokenGPT = createAsyncThunk(
  "chat/validateTokenGPT",
  async (id, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/chat/validate-token`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return {
        ...res.data,
        // chatId: chatId
      };
    } catch (error) {
      console.error("Error sending message:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const createAgent = createAsyncThunk(
  "/chat/createAgent",
  async ({ userData }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;
    try {
      const res = await apiBackend.post(
        `/chat/create-agent`,
        { agent: userData }, // Enviar los datos en el body como un objeto { agent: agentData }
        {
          headers: {
            Authorization: `Bearer ${token}`, // Enviar el token en los headers
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error(
        "Error Creating Agent:",
        error.response?.data || error.message
      );
      return rejectWithValue(error.response?.data || "Failed to create Agent");
    }
  }
);


export const getPublicAgents = createAsyncThunk(
  "/chat/getPublicAgents",
  async ( {searchTerm},{ rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;
    try {
      // Realizar solicitud GET para obtener los agentes según searchTerm
      const res = await apiBackend.get(`/chat/get-public-agents/${searchTerm}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        

      return res.data;  // Devolver los datos de la respuesta
    } catch (error) {
      console.error("Error fetching agents:", error);
      return rejectWithValue(
        error.response?.data || "Failed to fetch agents"
      );
    }
  }
);

export const updateAgent = createAsyncThunk(
  "/chat/updateAgent", // Acción única
  async ({ agentId, agentData }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return rejectWithValue("Token no disponible");
    }

    try {
      const res = await apiBackend.put(
        `/chat/update-agent/${agentId}`,
        { agent: agentData }, // Enviar los datos en el body como un objeto { agent: agentData }
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Si la actualización es exitosa, retorna la respuesta
      return res.data;
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
      // Devuelve el error para manejarlo en los reducers
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);


export const updateLikePinMessage = createAsyncThunk(
  "/chat/updateLikePinMessage", // Acción única
  async ({ chatId, timestamp, field }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return rejectWithValue("Token no disponible");
    }

    try {
      const res = await apiBackend.put(
        `/chat/${chatId}/messages/pin-like`,
        { timestamp, field }, // Enviar los datos en el body como un objeto { agent: agentData }
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Si la actualización es exitosa, retorna la respuesta
      return res.data;
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
      // Devuelve el error para manejarlo en los reducers
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);


export const deleteMessage = createAsyncThunk(
  "/chat/deleteMessage", // Acción única
  async ({ chatId, timestamp }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return rejectWithValue("Token no disponible");
    }

    try {
      const res = await apiBackend.put(
        `/chat/${chatId}/messages/delete`,
        { timestamp }, // Enviar los datos en el body como un objeto { agent: agentData }
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Si la actualización es exitosa, retorna la respuesta
      return res.data;
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
      // Devuelve el error para manejarlo en los reducers
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);

export const getAgentById = createAsyncThunk(
  "chat/searchAgent",
  async ({ idSelectedAgent, setUserData, setlanguage }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/chat/search-agent/${idSelectedAgent}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUserData(res.data.agent);
      setlanguage(res.data.agent.selectedLanguage);
      return res.data;
    } catch (error) {
      console.error("Error fetching user automations:", error);
      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

export const deleteAgent = createAsyncThunk(
  "/chat/deleteAgent", // Acción única
  async ({ agentId,agentName }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return rejectWithValue("Token no disponible");
    }

    try {
      const res = await apiBackend.post(`/chat/delete-agent/${agentId}`, 
        { agentName },
        {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // Si la actualización es exitosa, retorna la respuesta
      return res.data;
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
      // Devuelve el error para manejarlo en los reducers
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);

export const deleteChatAgent = createAsyncThunk(
  "/chat/deleteChatAgent", // Acción única
  async ({ name }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
      const res = await apiBackend.delete(`/chat/delete-chat-agent/${name}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error) {
      console.error("Error en la petición:", error.response?.data || error);
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);

export const deleteAllChatsAgent = createAsyncThunk(
  "/chat/deleteChatAgent", // Acción única
  async ({ type }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
   
   const res = await apiBackend.delete(`/chat/delete-all-chats-agents/${type}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

      return res.data;
    } catch (error) {
      console.error("Error en la petición:", error.response?.data || error);
      // Devuelve el error para manejarlo en los reducers
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);

export const getImagesAgents = createAsyncThunk(
  "/chat/getImagesAgents", // Acción única
  async ({ agentIds }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
   
   const res = await apiBackend.post(`/chat/get-images-agents`,
    { agentIds }, 
    {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

      return res.data;
    } catch (error) {
      console.error("Error en la petición:", error.response?.data || error);
      return rejectWithValue(error.response?.data || "Failed to update agent");
    }
  }
);
