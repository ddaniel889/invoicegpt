import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";


export const addDoc = createAsyncThunk(
  "docs/addDoc",
  async ({ doc, files }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const formData = new FormData();
        formData.append("doc", JSON.stringify(doc)); 

      if (files && files.length > 0) {
        files.forEach((file) => {
          formData.append("files", file); 
        });
      }

      const res = await apiBackend.post("/docs/addDocs", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      return res.data;
    } catch (error) {
      console.error("Error saving docs:", error);

      if (error.response?.status === 501) logout();

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const updateContactId = createAsyncThunk(
  "docs/updateContactId",
  async ({ docId,contactId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        "/docs/updateContactId",
        { docId,contactId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error saving docs:", error);

      if (error.response.status === 501) logout()


      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);
export const updateDoc = createAsyncThunk(
  "docs/updateDoc",
  async ({ docId,updates }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        "/docs/updateDoc",
        { docId,updates },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error saving docs:", error);

      if (error.response.status === 501) logout()


      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const getAllDocsByContact = createAsyncThunk(
  "docs/allDocsByContact",
  async ({ contactId ,search = "", limit = 20, skip = 0,sortAlpha, statusFilter, sortQuantity, sortDate, dateOrder }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/docs/alldocsByContact?search=${search}&limit=${limit}&skip=${skip}`,
        { contactId ,sortAlpha, statusFilter, sortQuantity, sortDate, dateOrder},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error saving docs:", error);

      if (error.response.status === 501) logout()


      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const deleteDocs = createAsyncThunk(
  "docs/deleteDocs",
  async ({ docsIds }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        "/docs/deleteDocs",
        { docsIds },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data; 
    } catch (error) {
      console.error("Error deleting docs:", error);

      if (error.response.status === 501) logout()

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);


export const getOneDocsById = createAsyncThunk(
  "docs/getOneDocs", 
  async ({ docId }, { rejectWithValue }) => {

    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        `/docs/getOneDocs/${docId}`, 
        {
          headers: { Authorization: `Bearer ${token}` }, 
        }
      );

      return res.data;
    } catch (error) {
      console.error('error dbd', error)
      if (error.response.status === 501) logout()

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);


export const deleteAssetFromDocs = createAsyncThunk(
  "docs/deleteAssetFromDocs",
  async ({ docId, productRef }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        "/docs/deleteProductFromDocs",
        { docId, productRef },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

        return res.data; 
    } catch (error) {
      console.error("Error deleting docs:", error);

      if (error.response.status === 501) logout()

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);



export const saveQRConfigToDb = createAsyncThunk(
  'docs/saveQRConfig',
  async ({ config }, { rejectWithValue }) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user.accessToken;

      const res = await apiBackend.put(
        '/qrCode/saveConfig',
        { config },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error('Error saving QR config:', error);
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const saveSelectedQRConfigToDoc = createAsyncThunk(
  "docs/saveSelectedQRConfig",
  async ({ docId, config }, { rejectWithValue }) => {
    
    if (!docId) {
      return rejectWithValue("Document ID is required");
    }
    
    if (!config) {
      return rejectWithValue("QR configuration is required");
    }
    
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        "/docs/updateDoc",
        { 
          docId,
          updates: {
            qrConfig: config, 
            updatedAt: new Date().toISOString()
          }
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error saving selected QR config:", error);
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

  

export const fetchQRConfigurations = createAsyncThunk(
  "docs/fetchQRConfigurations",
  async (_, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(
        "/qrCode/getAllConfigs",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res.data.configurations || [];
    } catch (error) {
      console.error("Error fetching QR configurations:", error);
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);






