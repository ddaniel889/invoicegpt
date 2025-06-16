import { createSlice } from "@reduxjs/toolkit";
import {
  fetchByMenu,
  fetchByChat,
  deleteChat,
  // sendMessage,
  getPublicAgents
} from "../actions/chat";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    chatList: [], // Lista de chats del menú
    currentChat: {
      id: null,
      messages: [], // Mensajes del chat actual
    },
    loading: false,
    error: null,
    searchTerm: "",
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    addMessage: (state, action) => {
      state.currentChat.messages.push(action.payload);
    },
    clearCurrentChat: (state) => {
      state.currentChat = {
        id: null,
        messages: [],
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Send message
      // .addCase(sendMessage.pending, (state) => {
      //   state.loading = true;
      //   state.error = null;
      // })
      // .addCase(sendMessage.fulfilled, (state, action) => {
      //   state.loading = false;
      //   // Si es un chat nuevo, añadirlo al menú
      //   if (action.payload.isNewChat) {
      //     state.chatList.unshift({
      //       id: action.payload.chatId,
      //       name: action.payload.message.text,
      //       older: 0
      //     });
      //   }

      // })
      // .addCase(sendMessage.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload;
      // })
      // Fetch chat list
      .addCase(fetchByMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchByMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.chatList = action.payload.chats;
      })
   
      .addCase(fetchByMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch chat messages
      .addCase(fetchByChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchByChat.fulfilled, (state, action) => {
        state.loading = false;
        console.log('resultados de la busqueda del chat', action)
        state.currentChat = {
          id: action.meta.arg.chatId,
          messages: action.payload.messages,
          autoClear: action.payload.autoClear,
          searchInWeb: action.payload.searchInWeb,
        };
      })
      .addCase(fetchByChat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete chat
      .addCase(deleteChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteChat.fulfilled, (state, action) => {
        state.loading = false;
       
        const chatIdToDelete = String(action.meta.arg.chatId);

  
        state.chatList = state.chatList.filter(chat => String(chat.id) !== chatIdToDelete);



        if (state.currentChat.id === action.meta.arg.chatId) {
          state.currentChat = {
            id: null,
            messages: [],
          };
        }
      })
      .addCase(deleteChat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSearchTerm, addMessage, clearCurrentChat } = chatSlice.actions;

export default chatSlice.reducer;