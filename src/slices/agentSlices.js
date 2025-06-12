// En tu slice de Redux
import { createSlice } from '@reduxjs/toolkit';
import { 
  getAgents,
  getAgentsByIds
} from '../actions/agents';

const agentsSlice = createSlice({
  name: 'agents',
  initialState: {
    agents: [],
    loading: false,
    error: null,
    fatherNewAgent:'',
    idFatherNewAgent:'',
    selectedAgentSlice:''
  },
  reducers: {
    setFatherNewAgent: (state, action) => {
        state.fatherNewAgent = action.payload;
      },
      setIdFatherNewAgent: (state, action) => {
        state.idFatherNewAgent = action.payload;
      },
      setSelectedAgentSlice: (state, action) => {
        state.selectedAgentSlice = action.payload;
      },
    },
  extraReducers: (builder) => {
    builder
      .addCase(getAgents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAgents.fulfilled, (state, action) => {
        state.loading = false;
        state.agents = action.payload; // Aquí guardas los agentes
      })
      .addCase(getAgents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // Aquí guardas el error si ocurre
      })

      .addCase(getAgentsByIds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAgentsByIds.fulfilled, (state, action) => {
        state.loading = false;
        // Ensure we have valid arrays to work with
        const currentAgents = Array.isArray(state.agents) ? state.agents : [];
        const newAgents = Array.isArray(action.payload) ? action.payload : [];

        console.log('currentAgents', currentAgents)
        console.log('newAgents', newAgents)
        // // Merge new agents with existing ones, avoiding duplicates
        // const existingIds = new Set(currentAgents.map(agent => agent._id));
        // const uniqueNewAgents = newAgents.filter(agent => !existingIds.has(agent._id));
        // state.agents = [...currentAgents, ...uniqueNewAgents];
      })
      .addCase(getAgentsByIds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // Aquí guardas el error si ocurre
      })
  },
});

export const { setFatherNewAgent,setSelectedAgentSlice,setIdFatherNewAgent } = agentsSlice.actions;

export default agentsSlice.reducer;
