import { createSlice } from "@reduxjs/toolkit";
import {
} from "../actions/upgrade";

const upgradeSlices = createSlice({
    name: "upgrade",
    initialState: {
        upgrade: [],
    
    },
    reducers: {
    

    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllAssets.fulfilled, (state, action) => {
                state.assets = action.payload.assets;
                state.totalAssets = action.payload.total;
            })
    },
});

export const { 

} = upgradeSlices.actions;

export default upgradeSlices.reducer;
