import apiBackend, { axiosMonitor } from "@src/apiBackend.js";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setNotification as _setNotification, setNotificationNotViewed } from "../slices/userSlices";
import { getNotificationsViewed } from "../utils/notification";


// export const checkWorkBackend = createAsyncThunk(
//   "user/checkWorkBackend",
//   async (_ ,{ rejectWithValue }) => {
//     try {
//       const res = await apiBackend.get(`/user/checkWorkBackend`);
//       return res.data;
//     } catch (error) {
//       console.error("Error checking work backend:", error);
//       throw error;
//     }
//   }
// );


export const getBackup = createAsyncThunk(
  "user/getBackup",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiBackend.get(`/user/db/backup`);
      return response.data;
      
    } catch (error) {
      console.error("Error getting backup:", error);
      throw error;
    }
  }
);

export const uploadBackup = createAsyncThunk(
  "user/uploadBackup",
  async (fileContent, { rejectWithValue }) => {
    try {
      const response = await apiBackend.post(`/user/uploadBackup`, {
        file: fileContent
      });
      return response.data;
      
    } catch (error) {
      console.error("Error uploading backup:", error);
      throw error;
    }
  }
);

export const processBackupImport = createAsyncThunk(
  "user/processBackupImport",
  async (backupData, { rejectWithValue }) => {
    try {
      const response = await apiBackend.post(`/user/processBackupImport`, {
        backupData
      });
      return response.data;
      
    } catch (error) {
      console.error("Error processing backup import:", error);
      throw error;
    }
  }
);

export const setNotification = createAsyncThunk(
  "user/setNotification",
  async (data, { dispatch }) => {
    try {
      dispatch(_setNotification(data));
    } catch (error) {
      console.log(error, 'Error setting notification');
      throw error;
    }
  }
);

export const sendEmail = createAsyncThunk(
  "user/sendEmail",
  async ({ email, data, template }, { dispatch }) => {
    try {
      // const user = localStorage.getItem("user");
      // const userJson = JSON.parse(user);
      // const token = userJson.accessToken;

      const resp = await apiBackend.post(
        `/user/send-email`,
        { email, data, template },
        {
          headers: {
            // 'Authorization': `Bearer ${token}`
          },
        }
      );

      return resp.data;
    } catch (error) {
      throw error;
    }
  }
);

export const createAccount = createAsyncThunk(
  "user/createAccount",
  // async ({ nombre, email, password }) => {
  // async ({ nombre, email, password }) => {
  async (clientData) => {
    try {
      // const user = localStorage.getItem("user");
      // const userJson = JSON.parse(user);
      // const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/createAccount`,
        { ...clientData },
        {
          headers: {
            // Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error creating account:", error);
    }
  }
);

export const loginToManager = createAsyncThunk(
  "user/loginToManager",
  async ({ email, password, accessToken }) => {
    try {
      console.log('loginToManager', email, password, accessToken);
      const res = await apiBackend.post(
        `/user/loginToManager`,
        { email, password, accessToken },
        {
          headers: {
            // Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('res loginToManager', res);
      return res.data;
    } catch (error) {
      console.log('error loginToManager', error);
      if (error.response.status === 502) {
        // logout();
        try {
          // console.log('apiii', apiUrl)
          const res = await axiosMonitor.get(`/`)
          console.log('res monitor', res);
          return 'Please log in again in a few minutes';
        } catch (error) {
          console.log('error monitor', error);
        }
      } else if (error.response.status === 401) {
        logout();
        // return error.response.data;
      }
      console.error("Error during login:", error.response.data);
      // throw new Error(error.response.data.message);
      // throw new Error(error.response.data.message);
      return 'Backend is not working, please try again later';
    }
  }
);
export const validateSecondFactorAuth = createAsyncThunk(
  "user/validateSecondFactorAuth",
  async ({ email, password, accessToken }) => {
    try {
      const res = await apiBackend.post(
        `/user/validateSecondFactorAuth`,
        { email, password, accessToken },
        {
          headers: {
            // Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error during login:", error.response.data);
      // throw new Error(error.response.data.message);
      // throw new Error(error.response.data.message);
      return error.response.data;
    }
  }
);

export const getAllAccounts = createAsyncThunk(
  "user/getAllAccounts",
  async ({
    search = "",
    limit = 20,
    skip = 0,
    sortAlpha,
    sortDocuments,
    sortContacts,
    sortAssets,
    sortMontly,
    sortTotal,
  }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/getAllAccounts?searssch=${search}&limit=${limit}&skip=${skip}`,
        {
          sortAlpha,
          sortDocuments,
          sortContacts,
          sortAssets,
          sortMontly,
          sortTotal,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('res busqueda', res)

      return res.data;
    } catch (error) {
      console.error("Error fetching accounts:", error);
      throw new Error("Failed to fetch accounts");
    }
  }
);
export const getImageAccunt = createAsyncThunk(
  "user/getImageAccounts",
  async ({
    id
  }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      const res = await apiBackend.post(
        `/user/getImageAccount/${id}/avatar`,
        {

        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error fetching accounts:", error);
      throw new Error("Failed to fetch accounts");
    }
  }
);

// export const getAllClients = createAsyncThunk(
//   "user/getAllClients",
//   async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await apiBackend.get(`/user/getAllClients`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       return res.data;
//     } catch (error) {
//       console.error("Error fetching clients:", error);
//       throw new Error("Failed to fetch clients");
//     }
//   }
// );

// export const addNewClient = createAsyncThunk(
//   "user/addNewClient",
//   async ({ clientData }) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await apiBackend.post(
//         `/user/addNewClient`,
//         { clientData },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       console.error("Error adding new client:", error);
//       throw new Error("Failed to add new client");
//     }
//   }
// );

// export const deleteClient = createAsyncThunk(
//   "user/deleteClient",
//   async ({ clientId }) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await apiBackend.delete(`/user/deleteClient`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         data: { clientId },
//       });
//       return res.data;
//     } catch (error) {
//       console.error("Error deleting client:", error);
//       throw new Error("Failed to delete client");
//     }
//   }
// );

// export const updateClient = createAsyncThunk(
//   "user/updateClient",
//   async ({ clientId, toUpdate }) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await apiBackend.put(
//         `/user/updateClient`,
//         { clientId, toUpdate },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       console.error("Error updating client:", error);

//       if(error.response.status === 501) logout()

//       throw new Error("Failed to update client");
//     }
//   }
// );

export const updateAccount = createAsyncThunk(
  "user/updateAccount",
  async ({
    data
  }) => {
    try {

      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      const res = await apiBackend.put(
        `/user/updateAccount`,
        {
          data
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error updating account:", error);
      if (error.response.status === 501) logout();

      throw new Error("Failed to update account");
    }
  }
);

export const deleteAccount = createAsyncThunk(
  "user/deleteAccount",
  async ({ id }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/deleteAccount`,
        { id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error updating account:", error);

      if (error.response.status === 501) logout();

      throw new Error("Failed to update account");
    }
  }
);
export const deleteBillingDetail = createAsyncThunk(
  "user/deleteBillingDetail",
  async ({ email, billingDetailId }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.delete(
        `/user/deleteBillingDetail/${email}/${billingDetailId}`,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error updating account:", error);

      if (error.response.status === 501) logout();

      throw new Error("Failed to update account");
    }
  }
);

export const updateAccountPassword = createAsyncThunk(
  "user/updateAccountPassword",
  async ({ email, newPassword }) => {
    try {
      const res = await apiBackend.post(`/user/updateAccountPassword`, {
        email,
        newPassword,
      });
      return res.data;
    } catch (error) {
      console.error("Error updating user password:", error);
      throw new Error("Failed to update user password");
    }
  }
);

export const sendOTP = createAsyncThunk(
  "user/send-otp",
  async ({ nombre, email, language }, { rejectWithValue }) => {
    try {
      const res = await apiBackend.post(`/user/send-otp`, {
        nombre,
        email,
        language,
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error sending OTP:",
        error.response?.data || error.message
      );
      return rejectWithValue(error.response?.data || "Failed to send OTP");
    }
  }
);
export const send2FACode = createAsyncThunk(
  "user/send-code",
  async ({ nombre, email, language, code }, { rejectWithValue }) => {
    try {
      const res = await apiBackend.post(`/user/send-code`, {
        nombre,
        email,
        language,
        code
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error sending 2Fa code:",
        error.response?.data || error.message
      );
      return rejectWithValue(error.response?.data || "Failed to send 2Fa code");
    }
  }
);
export const testEmails = createAsyncThunk(
  "user/testEmails",
  async ({ nombre, email, language,type  }, { rejectWithValue }) => {
    try {
      const res = await apiBackend.post(`/user/testEmails`, {
        nombre,
        email,
        language,
        type
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error sending 2Fa code:",
        error.response?.data || error.message
      );
      return rejectWithValue(error.response?.data || "Failed to send 2Fa code");
    }
  }
);


export const logicalDeletedAccount = createAsyncThunk(
  "user/logical-deleted-account",
  async ({ id }) => {
    try {
      // const user = localStorage.getItem("user");
      // const userJson = JSON.parse(user);
      // const token = userJson.accessToken;

      const res = await apiBackend.put(
        `/user/logical-deleted-account`,
        { id },
        {
          // headers: {
          //   Authorization: `Bearer ${token}`,
          // },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error updating account:", error);

      if (error.response.status === 501) logout();

      throw new Error("Failed to update account");
    }
  }
);
export const getTotalContactsAssetsDocuments = createAsyncThunk(
  "user/get-total-contactsAssetsDocuments",
  async ({ type }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/get-total-contactsAssetsDocuments`,
        { type },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error updating account:", error);

      if (error.response.status === 501) logout();

      throw new Error("Failed to update account");
    }
  }
);

export const verifyOTP = createAsyncThunk(
  "user/verify-otp",
  async ({ nombre, email, otp }, { rejectWithValue }) => {
    try {
      const res = await apiBackend.post(`/user/verify-otp`, {
        nombre,
        email,
        otp,
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error verifying OTP:",
        error.response?.data || error.message
      );
      return rejectWithValue(error.response?.data || "Failed to verify OTP");
    }
  }
);

export const sendRecoveryCode = createAsyncThunk(
  "user/send-recovery-code",
  async ({ email, language, name }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(`/user/send-recovery-code`, {
        email,
        language,
        name,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error sending recovery code:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data || "Failed to send recovery code"
      );
    }
  }
);

export const verifyRecoveryCode = createAsyncThunk(
  "emailManager/verify-recovery-code",
  async ({ email, recoveryCode }, { rejectWithValue }) => {
    try {
      const res = await apiBackend.post(`/emailManager/verify-recovery-code`, {
        email,
        recoveryCode,
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error verifying recovery code:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data || "Failed to verify recovery code"
      );
    }
  }
);

// Acción para enviar el correo
export const sendEmailNewsletter = createAsyncThunk(
  "user/newsletter",
  async ({ name, email, message }, { rejectWithValue }) => {
    try {
      const res = await apiBackend.post(`/user/newsletter`, {
        name,
        email,
        message,
      });
      return res.data;
    } catch (error) {
      console.error(
        "Error sending email:",
        error.response?.data || error.message
      );

      return rejectWithValue(error.response?.data || "Failed to send email");
    }
  }
);

// Stripe para hacer pagos

// ==================================== STRIPE ===========================================

// export const createPaymentCurrent = createAsyncThunk(
//   "user/createPaymentCurrent",
//   async (_) => {

//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         `/stripe/create-payment-current`,
//         { },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       if (error.response.status === 501) logout();

//       throw new Error("Failed to add new payment intent");
//     }
//   }
// );

// export const createPaymentIntent = createAsyncThunk(
//   "user/createPaymentIntent",
//   async ({ }) => {

//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         `/stripe/create-payment-intent`,
//         {  },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       console.error("Error adding new payment intent:", error);
//       if (error.response.status === 501) logout();

//       throw new Error("Failed to add new payment intent");
//     }
//   }
// );

// export const createSetupIntent = createAsyncThunk(
//   "user/createSetupIntent",
//   async (_, { rejectWithValue }) => {
//     try {
//       const user = localStorage.getItem("user");
//       const userJson = JSON.parse(user);
//       const token = userJson.accessToken;

//       const res = await apiBackend.post(
//         `/stripe/create-setup-intent`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       return res.data;
//     } catch (error) {
//       console.error(
//         "Error creating setup intent:",
//         error.response?.data || error.message
//       );

//       if (error.response.status === 501) logout();

//       return rejectWithValue(
//         error.response?.data || "Failed to create setup intent"
//       );
//     }
//   }
// );

export const logout = async (_) => {
  try {
    // Limpiar el almacenamiento local
    localStorage.removeItem("user");
    localStorage.removeItem("lastPath");
    localStorage.removeItem("token"); // También deberíamos eliminar el token

    window.location.href = "/login";
    // Es mejor usar navigate de react-router-dom en el componente
    // pero si necesitas hacerlo aquí, podrías retornar un valor
    // para manejar la redirección en el componente
    return { success: true };
  } catch (error) {
    console.error("Error during logout:", error);
    // return rejectWithValue("Failed to logout");
  }
};

// ==================================== Notification ===========================================

export const deleteResume = createAsyncThunk(
  "user/deleteResume",
  async (_, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/deleteResume`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error adding notification:", error);
      return rejectWithValue(
        error.response?.data || "Failed to add notification"
      );
    }
  }
);

export const addNotification = createAsyncThunk(
  "user/addNotification",
  async (notification, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(`/user/addNotification`, notification, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error) {
      console.error("Error adding notification:", error);
      return rejectWithValue(
        error.response?.data || "Failed to add notification"
      );
    }
  }
);

export const getAllNotifications = createAsyncThunk(
  "user/getAllNotifications",
  async (
    {
      search = "",
      limit = 20,
      skip = 0,
      sortDate,
      sortAlpha,
      sortType
    },
    { rejectWithValue }
  ) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/getAllNotifications?search=${search}&limit=${limit}&skip=${skip}`,
        { sortDate, sortAlpha, sortType },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error fetching user automations:", error);
      return rejectWithValue(
        error.response?.data || "Failed to get all notifications"
      );

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);
export const getAllNotificationsNotViewed = createAsyncThunk(
  "user/getAllNotificationsNotViewed",
  async (
    _,
    { rejectWithValue, dispatch }
  ) => {
    try {
      const res = await getNotificationsViewed()
      dispatch(setNotificationNotViewed(res?.data?.docs?.length || 0))
      return {
        success: true,
      };
    } catch (error) {
      console.error("Error fetching user automations:", error);
      return rejectWithValue(
        error.response?.data || "Failed to get all notifications"
      );
    }
  }
);

export const deleteNotification = createAsyncThunk(
  "user/deleteNotification",
  async ({ notification, type = "pay" }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/deleteNotification`,
        {
          notification,
          type
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error deleting notification:", error);
      return rejectWithValue(
        error.response?.data || "Failed to delete notification"
      );
    }
  }
);
export const finishTutorial = createAsyncThunk(
  "user/finishTutorial",
  async ({ data }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        `/user/finishTutorial`,
        {
          data
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error deleting notification:", error);
      return rejectWithValue(
        error.response?.data || "Failed to delete notification"
      );
    }
  }
);

export const getResumeAccount = createAsyncThunk(
  "user/getResumeAccount",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/resume/${userId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error getting resume account:", error);
    }
  }
);

export const createVariable = createAsyncThunk(
  "variables/createVariable", // Cambia "Variables" a "variables" (minúscula)
  async ({ variableData }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/create-variable`,
        { variableData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error updating client:", error);
      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

export const getVariable = createAsyncThunk(
  "variables/getVariable",
  async ({ type }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.get(`/user/get-variable/${type}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
      console.error("Error updating client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

export const updateSelectedVariable = createAsyncThunk(
  "variables/update-selectedVariable",
  async ({ variableId, selected }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        `/user/update-selectedVariable/${variableId}`,
        { selected },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error updating client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

export const deleteVariable = createAsyncThunk(
  "variables/delete-variable",
  async ({ variableId }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.delete(
        `/user/delete-variable/${variableId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error updating client:", error);

      if (error.response.status === 501) logout();
      throw error;
    }
  }
);

/* */

export const addRandom = createAsyncThunk(
  "user/addRandom",
  async ({ count }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/addRandom`,
        { count },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error adding notification:", error);
      return rejectWithValue(
        error.response?.data || "Failed to add notification"
      );
    }
  }
);

export const deleteRandom = createAsyncThunk(
  "user/deleteRandom",
  async (_, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.post(
        `/user/addRandom`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      console.error("Error adding notification:", error);
      return rejectWithValue(
        error.response?.data || "Failed to add notification"
      );
    }
  }
);

export const updateSecondFactorAuth = createAsyncThunk(
  "user/setFactorAuth",
  async ({ id, secondFactorAuth }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        `/user/setFactorAuth`,
        {
          id, secondFactorAuth
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error setting Factor Auth:", error);
      return rejectWithValue(
        error.response?.data || "Failed to set second factor auth"
      );
    }
  }
);

export const seenNotification = createAsyncThunk(
  "notifications/seenNotification",
  async ({ idNotification }, { rejectWithValue }) => {
    try {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      const res = await apiBackend.put(
        `/user/seen-Notification`,
        {
          idNotification
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (error) {
      console.error("Error setting Factor Auth:", error);
      return rejectWithValue(
        error.response?.data || "Failed to set second factor auth"
      );
    }
  }
);
