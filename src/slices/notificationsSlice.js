// src/slices/notificationsSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { deleteNotification, getAllNotifications } from "../actions/user";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    notifications: [],
    totalNotifications: 0,
    loading: false,
    error: null,
  },
  reducers: {
    clearNotifications: (state) => {
      state.notifications = [];
      state.totalNotifications = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllNotifications.fulfilled, (state, action) => {
        console.log('desde slice notification',action)
        state.notifications = action.payload.notification;
        state.totalNotifications = action.payload.total;
        state.loading = false;
      })
      .addCase(getAllNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to load notifications";
      })    // ✅ Eliminar notificaciones basadas en arreglo de objetos
      .addCase(deleteNotification.fulfilled, (state, action) => {
        console.log('eliminando notificaciones',action)
        const deletedIds = action.payload.deleted.map((item) => item.id);
console.log('state.notifications',state.notifications)
        const deletedNotifications = state.notifications.filter(
            (noti) => !deletedIds.includes(noti._id)
        );
        console.log('deletedNotifications',deletedNotifications)
        state.notifications = deletedNotifications 

        state.totalNotifications = Math.max(
          0,
          state.totalNotifications - deletedIds.length
        );
      });
  },
});

export const { clearNotifications } = notificationsSlice.actions;

export default notificationsSlice.reducer;
