import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const createContact = createAsyncThunk(
  "contacts/createContact",
  async ({ data }) => {
    // console.log("data from createContact", {
    //   userId,
    //   email,
    //   clientData,
    // });
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      console.log("EXECUTE CREATE CLIENT");
      const res = await apiBackend.post(
        `/contacts/createContact`,
        { data },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error creating client:", error);
      if (error.response.status === 501) logout();
    }
  }
);

export const createContacts = createAsyncThunk(
  "contacts/createContacts",
  async ({ userId, contactsData }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      // Realiza la solicitud POST a la API
      const res = await apiBackend.post(
        `/contacts/createContacts`, // Ruta de la API en Next.js
        { userId, contactsData },
        {
          headers: {
            Authorization: `Bearer ${token}`, // Autenticación con el token
          },
        }
      );

      // Verifica que la respuesta contenga datos válidos
      if (!res.data) {
        throw new Error("El servidor no devolvió datos válidos.");
      }

      // Devuelve los datos recibidos como `payload`
      return res.data;
    } catch (error) {
      console.error("Error creating contacts:", error);

      if (error.response.status === 501) logout();

      return rejectWithValue(error.response?.data || "Error inesperado");
    }
  }
);

export const getAllContacts = createAsyncThunk(
  "contacts/getAllContacts",
  async ({ search = "", limit = 20, skip = 0,sortAlpha, statusFilter, sortQuantity  }) => {
    // console.log("Fetching contacts for userId (REDUX):", userId);
    console.log(limit);
    console.log(skip);
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/contacts/getAllContacts?search=${search}&limit=${limit}&skip=${skip}`,
        { sortAlpha,statusFilter,sortQuantity},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("errr", res);

      return res.data;
    } catch (error) {
      console.log("Error fetching user automations:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

export const updateContact = createAsyncThunk(
  "contacts/updateContact",
  async ({ id, contactData }) => {
    console.log("Updating client with ID:", id, "with data:", contactData);
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        `/contacts/updateContact/${id}`,
        { id, contactData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error updating client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

export const getOneContact = createAsyncThunk(
  "/getContact/contacts",
  async ({ userId, clientId }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      console.log('esto es userid en action get one contact', userId)
      console.log('esto es clientId en action get one contact', clientId)

      const res = await apiBackend.get(
        `/contacts/getContact/${clientId}/${userId}`,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error get client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);
export const deleteContacts = createAsyncThunk(
  "contacts/deleteContacts",
  async ({ contactsSelected }) => {
    console.log("contactSelected",contactsSelected);
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.delete(
        `/contacts/deleteContacts`,
        {  
          headers: {
            Authorization: `Bearer ${token}`,
          },
          data:{contactsSelected}
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error updating client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);


export const getContactImage = createAsyncThunk(
  "/getContact/contacts",
  async ({  contactId }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      console.log('contactId image action',contactId)
      const response = await apiBackend.get(
        `/contacts/getContactImage/${contactId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
      console.log("errr", response);
      return response.data
    } catch (error) {
      console.log("Error get client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);