import { createSlice } from "@reduxjs/toolkit";

import { 
  getPlugins, 
  getPlugin, 
  postPlugin, 
  deletePlugin, 
  clonePlugin, 
  getChatPlugin 
} from "../actions/plugins";

const initialState = {
    // variables: [],
    // loading: false,
    // error: null,
    loading: false,
    error: null,
    plugins: [],
    plugin: null,
    ws: null,
    wsConnected: false,
    wsError: null,
  wsPingMs: null,
  wsQuality: 'desconectada',
    auth: { authorized: true, reason: null },
   
    typingUsers: [],
    connections: [],
    pluginChats: [],
    message: '',
    messages: [],

    uis: [{
      id: `${Date.now()}-ui-1`,
      title: 'Tarjeta simple',
      label: 'tarjetaSimple',
      html: '<div style="padding:10px;border:1px solid #e5e7eb;border-radius:8px"><strong>Tarjeta</strong><div>Contenido de ejemplo</div></div>'
    }, {
      id: `${Date.now()}-ui-2`,
      title: 'Aviso destacado',
      label: 'avisoDestacado',
      html: '<div style="padding:10px;background:#fffbeb;border:1px solid #fcd34d;border-radius:8px">Aviso: texto importante</div>'
    }], 
    actions: [{
      action: 'action 1',
      message: 'Action 1',
      timestamp: new Date().toISOString(),
    }, {
      action: 'action 2',
    }],
    view: {
      messages: true,
      ui: false,
      states: false,
      status: false,
      actions: false,
      debug: false,
      docs: false,
    },
    logs: {
      messages: 0,
      responses: 0,
      errors: 0,
      uses: 0,
      downloads: 0,
      tests: 0,
    },

    status: [{
      status: 'connected',
      message: 'Connected to the websocket',
      timestamp: new Date().toISOString(),
    }, {
      status: 'disconnected',
      message: 'Disconnected from the websocket',
      timestamp: new Date().toISOString(),
    }, {
      status: 'error',
      message: 'Error connecting to the websocket',
      timestamp: new Date().toISOString(),
    }, {
      status: 'typing',
      message: 'Typing',
      timestamp: new Date().toISOString(),
    }, {
      status: 'stopped typing',
      message: 'Stopped typing',
      timestamp: new Date().toISOString(),
    }, {
      status: 'bot_update',
      message: 'Bot update',
      timestamp: new Date().toISOString(),
    }, {
      status: 'join',
      message: 'Join',
      timestamp: new Date().toISOString(),
    }, {
      status: 'leave',
      message: 'Leave',
      timestamp: new Date().toISOString(),
    }, {
      status: 'send text message',
      message: 'Send text message',
      timestamp: new Date().toISOString(),
    }, {
      status: 'send real message',
      message: 'Send real message',
      timestamp: new Date().toISOString(),
    }], 

    states: [{
      variable: 'variable 1',
      value: 'value 1',
    }, {
      variable: 'variable 2',
      value: 'value 2',
    }]
  };
  

const pluginsSlice = createSlice({
  name: "variables",
  initialState,
  reducers: {
    setWs: (state, action) => {
      state.ws = action.payload;
    },
    setWsConnected: (state, action) => {
      state.wsConnected = action.payload;
    },
    setWsError: (state, action) => {
      state.wsError = action.payload;
    },
    setWsPingMs: (state, action) => {
      state.wsPingMs = action.payload;
    },
    setWsQuality: (state, action) => {
      state.wsQuality = action.payload;
    },
    setAuth: (state, action) => {
      state.auth = action.payload;
    },
    setTypingUsers: (state, action) => {
      state.typingUsers = action.payload;
    },
    setConnections: (state, action) => {
      state.connections = action.payload;
    },
    setPluginChats: (state, action) => {
      state.pluginChats = action.payload;
    },
    setMessage: (state, action) => {
      state.message = action.payload;
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    setUis: (state, action) => {
      state.uis = action.payload;
    },
    setActions: (state, action) => {
      state.actions = action.payload;
    },
    setView: (state, action) => {
      state.view = action.payload;
    },
    setLogs: (state, action) => {
      state.logs = action.payload;
    },

    setStates: (state, action) => {
      state.states = action.payload;
    },

    setStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPlugins.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPlugins.fulfilled, (state, action) => {
        state.loading = false;
        state.plugins = (action.payload && action.payload.plugins) ? action.payload.plugins : [];
      })
      .addCase(getPlugins.rejected, (state, action) => {
        state.loading = false;
        // Keep existing list on error; optionally store error
        state.error = action.payload || action.error?.message || 'Error al cargar plugins';
      })
      .addCase(getPlugin.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPlugin.fulfilled, (state, action) => {
        state.loading = false;
        state.plugin = action.payload; 
      })
      .addCase(postPlugin.pending, (state) => {
        state.loading = true;
      })
      .addCase(postPlugin.fulfilled, (state, action) => {
        state.loading = false;
        // backend returns { success, ok, id, rev }
      })
      .addCase(deletePlugin.pending, (state) => {
        state.loading = true;
      })
      .addCase(deletePlugin.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload && action.payload.id) {
          state.plugins = Array.isArray(state.plugins) ? state.plugins.filter(p => p.id !== action.payload.id) : [];
        }
      })
      .addCase(clonePlugin.pending, (state) => {
        state.loading = true;

       
      })
      .addCase(clonePlugin.fulfilled, (state, action) => {
        state.loading = false;
        // backend returns { success, newId }
      })
      .addCase(getChatPlugin.pending, (state) => {
        state.loading = true;
      })
      .addCase(getChatPlugin.fulfilled, (state, action) => {
        state.loading = false;
        // unchanged legacy path
      })

  },
});

export const { 
  setWs,
  setWsConnected,
  setWsError,
  setWsPingMs,
  setWsQuality,
  setAuth,
  setTypingUsers,
  setConnections,
  setPluginChats,
  setMessage,
  setMessages,
  setUis,
  setActions,
  setView,
  setLogs,
  setStates,
  setStatus,
 } = pluginsSlice.actions;
 
export default pluginsSlice.reducer;
