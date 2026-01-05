import { logout } from "./user.js";
import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const updateChatsAgents = createAsyncThunk(
  "/chat/updateChatsAgents",
  async ({ automationId, userId, agents }, { rejectWithValue }) => {
    try {

      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(`/chat/update-chats-agents`,
        { automationId, userId, agents },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });


      return res.data;
    } catch (error) {
      console.error("Error fetching agents:", error);

    }
  }
)



export const getAgentsByIds = createAsyncThunk(
  "/chat/getAgentsByIds",
  async (ids, { rejectWithValue }) => {
    try {

      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(`/chat/get-agents-by-ids`,
        { ids },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });


      return res.data;
    } catch (error) {
      console.error("Error fetching agents:", error);

    }
  }
)

export const getAgents = createAsyncThunk(
  "/chat/getAgents",
  async ({ search, sortDate, dateOrder, orderByType, sortAlpha, workspaceId }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
      let url = `/chat/get-agents?search=${search || ''}&sortDate=${sortDate || ''}&dateOrder=${dateOrder || ''}&orderByType=${orderByType || ''}&sortAlpha=${sortAlpha || ''}`;
      
      if (workspaceId) {
        url += `&workspaceId=${workspaceId}`;
      }

      const res = await apiBackend.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data; 
    } catch (error) {
      console.error("Error fetching agents:", error);
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);
export const getAgentsControllerByAccount = createAsyncThunk(
  "/chat/getAgentsAccount",
  async ({ search, sortDate, dateOrder, orderByType, sortAlpha, workspaceId, publicOrPublished }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
      let url = `/chat/get-agentsAccount?search=${search || ''}&sortDate=${sortDate || ''}&dateOrder=${dateOrder || ''}&orderByType=${orderByType || ''}&sortAlpha=${sortAlpha || ''}&publicOrPublished=${publicOrPublished || ''}`;
      
      if (workspaceId) {
        url += `&workspaceId=${workspaceId}`;
      }

      const res = await apiBackend.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data; 
    } catch (error) {
      console.error("Error fetching agents:", error);
      if (error.response?.status === 501 || error.response?.status === 502) logout();
    }
  }
);
export const getWorksSpacePublic = createAsyncThunk(
  "/chat/workspacePublic",
  async ({search, publicOrPublished, sortAlpha, sortDate, dateOrder, orderByType}, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {

      const res = await apiBackend.post('/chat/get-workspacePublic', {search, publicOrPublished, sortAlpha, sortDate, dateOrder, orderByType}, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      return res.data; 
    } catch (error) {
      console.error("Error fetching agents:", error);
      if (error.response?.status === 501 || error.response?.status === 502) {
        logout();
      }
      return rejectWithValue(error.response?.data || "Error desconocido");
    }
  }
);
export const fetchRatingStar = createAsyncThunk(
  "/chat/fetchRatingStar",
  async ({stars, agentId, type, isGlobal }, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;
   try {
      const res = await apiBackend.post(
        "/chat/fetchRatingStar", 
        {
          agentId,
          stars,
          type,
          isGlobal
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error fetching rating star data:", error);

      if (error.response?.status === 501 || error.response?.status === 502) {
        logout(); // Asumiendo que `logout` está importado
      }

      return rejectWithValue(error.response?.data || "Unknown error");
    }
  }
);
export const fetchTablesByWorkspaceId = createAsyncThunk(
  "/chat/fetchTablesByWorkspaceId",
  async ({agentId}, { rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;
    console.log(agentId,'agentId')
   try {
      const res = await apiBackend.post(
        "/chat/fetchTablesByWorkspaceId", 
        {
          agentId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error fetching rating star data:", error);

      if (error.response?.status === 501 || error.response?.status === 502) {
        logout(); // Asumiendo que `logout` está importado
      }

      return rejectWithValue(error.response?.data || "Unknown error");
    }
  }
);

export const duplicateAgent = createAsyncThunk(
  "/chat/duplicate-agent",
  async ({agent, workspaceId},{ rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
      const res = await apiBackend.post(`/chat/duplicate-agent`,
        { agent, workspaceId }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data; 
    } catch (error) {
      console.error("Error fetching agents:", error);

    }
  }
);


export const getDefaultAutomateAgent = createAsyncThunk(
  "/chat/default-automate-agent",
  async (params, { rejectWithValue }) => {

    const { type } = params; 

    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
      const res = await apiBackend.get(`/chat/default-automate-agent`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },

        params: {
          type: type, 
        },
      });

      return res.data;
    } catch (error) {
      console.error("Error fetching agents:", error);
      return rejectWithValue(error.response?.data || "Error desconocido");
    }
  }
);


export const getRecommendedAgents = createAsyncThunk(
  "/chat/get-recommended-agents",
  async (_,{ rejectWithValue }) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    try {
      const res = await apiBackend.get(`/chat/recommended-agents`,
         {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data; 
    } catch (error) {
      console.error("Error fetching agents:", error);

    }
  }
);

