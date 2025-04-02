import { createSlice } from "@reduxjs/toolkit";
import {
  deleteAssetFromDocs,
  deleteDocs,
  getAllDocsByContact,
  getOneDocsById,
  // getAllProducts
} from "../actions/docs";

const docsSlices = createSlice({
  name: "docs",
  initialState: {
    docsByContact: [],
    docByContact: {},
    loading: false,
    error: false,
    products: []
  },
  reducers: {
    setDoc: (state, action) => {
      state.docByContact = action.payload;
    },
    clearDoc: (state) => {
      state.docByContact = {};
    },
  },
  extraReducers: (builder) => {
    builder

      // ALL TRANSACTIONS BY CLIENT
      .addCase(getAllDocsByContact.pending, (state) => {
        // state.loading = true;
      })
      .addCase(getAllDocsByContact.fulfilled, (state, action) => {
        // state.loading = false;
        console.log(action.payload?.docs)
        state.docsByContact =
          action.payload?.docs;
      })
      .addCase(getAllDocsByContact.rejected, (state, action) => {
        state.error = action.payload;
        // state.loading = false;
      })

      // DELETE DOCUMENT/S
      .addCase(deleteDocs.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteDocs.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(deleteDocs.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })


      // DELETE PRODUCT FROM DOCUMENT
      .addCase(deleteAssetFromDocs.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteAssetFromDocs.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(deleteAssetFromDocs.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // GET ONE DOCUMENT BY ID
      .addCase(getOneDocsById.pending, (state) => {})
      .addCase(getOneDocsById.fulfilled, (state, action) => {
        state.docByContact = action.payload?.matchingDocuments?.[0];
      })
      .addCase(getOneDocsById.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setDoc, clearDoc } = docsSlices.actions;

export default docsSlices.reducer;
