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
      formData.append("doc", JSON.stringify(doc)); // doc se convierte a string

      if (files && files.length > 0) {
        files.forEach((file) => {
          formData.append("files", file); // "files" debe coincidir con multer.array("files") en backend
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
      console.log('updates', updates)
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

      return res.data; // Retornar datos de la respuesta del servidor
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
  "docs/getOneDocs", // Nombre de la acción
  async ({ docId }, { rejectWithValue }) => {

    try {
      // Obtener el token de localStorage para la autenticación
      // const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      // Realizar la solicitud POST al servidor con los datos de la transacción
      const res = await apiBackend.get(
        `/docs/getOneDocs/${docId}`, // Endpoint
        {
          headers: { Authorization: `Bearer ${token}` }, // Enviar el token como parte de los encabezados
        }
      );

      // Retornar los datos de la respuesta si la solicitud es exitosa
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

      return res.data; // Retornar datos de la respuesta del servidor
    } catch (error) {
      console.error("Error deleting docs:", error);

      if (error.response.status === 501) logout()

      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

// Save QR config to db_id_qr for future use
// export const saveQRConfigToDb = createAsyncThunk(
//   "docs/saveQRConfig",
//   async ({ config }, { rejectWithValue }) => {
//     console.log("docId", docId)
//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;
//       const res = await apiBackend.put(
//         "/docs/updateDoc",
//         { 
//           docId: `qr-${config.id}`,
//           updates: {
//             type: 'qr_config',
//             ...config,
//             createdAt: new Date().toISOString()
//           }
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       return res.data;
//     } catch (error) {
//       console.error("Error saving QR config:", error);
//       return rejectWithValue(
//         error.response ? error.response.data : error.message
//       );
//     }
//   }
// );


export const saveQRConfigToDb = createAsyncThunk(
  'docs/saveQRConfig',
  async ({ config }, { rejectWithValue }) => {
    console.log('saveQRConfigToDb: config', config);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user.accessToken;

      // Uses the new dedicated QR code endpoint
      const res = await apiBackend.put(
        '/qrCode/saveConfig',
        { config },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log('saveQRConfigToDb: request successful', res.data);
      return res.data;
    } catch (error) {
      console.error('Error saving QR config:', error);
      console.log('saveQRConfigToDb: request failed');
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

// Save selected QR config to the document
export const saveSelectedQRConfigToDoc = createAsyncThunk(
  "docs/saveSelectedQRConfig",
  async ({ docId, config }, { rejectWithValue }) => {
    console.log('saveSelectedQRConfigToDoc: docId', docId);
    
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

      // This continues to use the updateDoc endpoint as it's updating an existing invoice document
      const res = await apiBackend.put(
        "/docs/updateDoc",
        { 
          docId,
          updates: {
            qrConfig: config, // Store the selected QR config in the document
            updatedAt: new Date().toISOString()
          }
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log('saveSelectedQRConfigToDoc: request successful', res.data);
      return res.data;
    } catch (error) {
      console.error("Error saving selected QR config:", error);
      console.log('saveSelectedQRConfigToDoc: request failed');
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

// -----------------------------------------

// Fetch all saved QR configurations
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

      console.log('fetchQRConfigurations: request successful', res.data);
      return res.data.configurations || [];
    } catch (error) {
      console.error("Error fetching QR configurations:", error);
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

// -----------------------------------------

// export const getAllProducts = createAsyncThunk(
//   "docs/getAllProducts",
//   async (_, { rejectWithValue }) => {
//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         "/docs/getAllProducts",
//         { },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       return res.data.products; // Retornar datos de la respuesta del servidor
//     } catch (error) {
//       console.error("Error deleting docs:", error);

//       if (error.response.status === 501) logout()

//       return rejectWithValue(
//         error.response ? error.response.data : error.message
//       );
//     }
//   }
// );






