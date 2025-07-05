import { createSlice } from "@reduxjs/toolkit";
import {
  fetchByMenu,
  fetchByChat,
  deleteChat,
  getPublicAgents,
  getAllAgentsWithCreator
} from "../actions/chat";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    chatList: [], 
    selectedAgent: null,  
    currentChat: {
      id: null,
      messages: [], 
    },
    messages: [],
    loading: false,
    error: null,
    searchTerm: "",
    chatAgentId: null,
    publicAgents:[]
  },
  reducers: {
    setSelectedAgent: (state, action) => {
      console.log("action.payload", action.payload);
      state.selectedAgent = action.payload;
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    setChatAgentId: (state, action) => {
      state.chatAgentId = action.payload;
    },
    setChatList: (state, action) => {
      state.chatList = action.payload;
    },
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

      .addCase(fetchByChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchByChat.fulfilled, (state, action) => {
        state.loading = false;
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
      .addCase(getAllAgentsWithCreator.fulfilled, (state, action) => {
        state.loading = false;
        state.publicAgents = action.payload.agents
      })
      .addCase(getAllAgentsWithCreator.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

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

export const { 
  setSearchTerm, 
  addMessage, 
  clearCurrentChat,
  setSelectedAgent,
  setMessages,
  setChatAgentId,
  setChatList 
} = chatSlice.actions;

export default chatSlice.reducer;