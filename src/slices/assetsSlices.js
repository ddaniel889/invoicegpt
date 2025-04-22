import { createSlice } from "@reduxjs/toolkit";
import {
    getAllAssets
} from "../actions/assets";

const assetsSlices = createSlice({
    name: "assets",
    initialState: {
        assets: [],
        asset: null,
        sliceSetShowNewContact:null
    },
    reducers: {
        setAsset: (state, action) => {
            state.asset = action.payload;
          },
          setSliceSetShowNewContact: (state, action) => {
                state.sliceSetShowNewContact = action.payload;
              },
          
    },
    extraReducers: (builder) => {
        builder




            // DELETE PRODUCT FROM DOCUMENT
            .addCase(getAllAssets.fulfilled, (state, action) => {
                console.log('action.payloadaction.payloadaction.payload',action)
                state.assets = action.payload.assets;
                state.totalAssets = action.payload.total;
            })
       

    },
});

export const { setDoc, clearDoc,setAsset,setSliceSetShowNewContact } = assetsSlices.actions;

export default assetsSlices.reducer;
