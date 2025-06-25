import { createSlice } from "@reduxjs/toolkit";
import {
  deleteAssetFromDocs,
  deleteDocs,
  getAllDocsByContact,
  getOneDocsById,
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

      .addCase(getAllDocsByContact.pending, (state) => {
      })
      .addCase(getAllDocsByContact.fulfilled, (state, action) => {
        state.docsByContact =
          action.payload?.docs;
      })
      .addCase(getAllDocsByContact.rejected, (state, action) => {
        state.error = action.payload;
      })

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

      .addCase(getOneDocsById.pending, (state) => {})
      .addCase(getOneDocsById.fulfilled, (state, action) => {
      })
      .addCase(getOneDocsById.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setDoc, clearDoc } = docsSlices.actions;

export default docsSlices.reducer;
