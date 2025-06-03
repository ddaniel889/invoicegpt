import apiBackend from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

// ==================================== STRIPE ===========================================

// export const createPaymentRecurrent = createAsyncThunk(
//   "stripe/createPaymentRecurrent",
//   async (_) => {
//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         `/stripe/create-payment-recurrent`,
//         { },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       console.log("Error adding new payment intent:", error);
//       throw new Error("Failed to add new payment intent");
//     }
//   }
// );

// ==================================== STRIPE ===========================================

export const attachCustomPaymentMethod = createAsyncThunk(
  "stripe/attachCustomPaymentMethod",
  async (paymentMethodId) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/stripe/attach-custom-payment-method`,
        { paymentMethodId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("attachCustomPaymentMethod", res.data);
      return res.data;
    } catch (error) {
      console.log("Error adding new payment intent:", error);
      throw new Error("Failed to add new payment intent");
    }
  }
);


export const createPaymentIntent = createAsyncThunk(
  "stripe/createPaymentIntent",
  async ({ amount, currency }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/stripe/create-payment-intent`,
        { amount, currency },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error adding new payment intent:", error);
      throw new Error("Failed to add new payment intent");
    }
  }
);



export const createSetupIntent = createAsyncThunk(
  "stripe/createSetupIntent",
  async (_, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      
      const res = await apiBackend.post(
        `/stripe/create-setup-intent`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return { clientSecret: res.data.clientSecret };
    } catch (error) {
      console.error(
        "Error creating setup intent:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data || "Failed to create setup intent"
      );
    }
  }
);

export const deletePaymentIntent = createAsyncThunk(
  "stripe/deletePaymentIntent",
  async ({ paymentMethodId }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/stripe/delete-payment-method`,
        { paymentMethodId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error adding new payment intent:", error);
      throw new Error("Failed to add new payment intent");
    }
  }
);



export const defaultPaymentIntent = createAsyncThunk(
  "stripe/defaultPaymentIntent",
  async ({ paymentMethodId }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/stripe/default-payment-method`,
        { paymentMethodId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log("Error adding new payment intent:", error);
      throw new Error("Failed to add new payment intent");
    }
  }
);



// export const createCustomPaymentIntent = createAsyncThunk(
//   // 
//   "stripe/createCustomPaymentIntent",
//   async ({ amount, currency = "usd" }) => {
//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         `/stripe/create-custom-payment-intent`,
//         { amount, currency },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       console.log("Error adding new payment intent:", error);
//       throw new Error("Failed to add new payment intent");
//     }
//   }
// );
