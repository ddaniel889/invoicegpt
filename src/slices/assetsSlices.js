import { createSlice } from "@reduxjs/toolkit";
import {
    getAllAssets
} from "../actions/assets";

const assetsSlices = createSlice({
    name: "assets",
    initialState: {
        assets: []
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder




            // DELETE PRODUCT FROM DOCUMENT
            .addCase(getAllAssets.fulfilled, (state, action) => {
                state.assets = action.payload;
            })
       

    },
});

export const { setDoc, clearDoc } = assetsSlices.actions;

export default assetsSlices.reducer;
