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
    products: [],
    // MessageDocs properties dentro de doc
    doc: {
      show: false,
      data: "",
      status: "minimized", // "expanded" | "minimized" | "fullscreen"
      createdAt: null,
      updatedAt: null,
      position: {
        x: window.innerWidth - 320,
        y: 20
      },
      size: {
        width: 300,
        height: 400
      }
    }
  },
  reducers: {
    setDoc: (state, action) => {
      state.docByContact = action.payload;
    },
    clearDoc: (state) => {
      state.docByContact = {};
    },
    // MessageDocs actions dentro de doc
    setMessageDocsShow: (state, action) => {
      state.doc.show = action.payload;
    },
    setMessageDocsData: (state, action) => {
      state.doc.data = action.payload;
      state.doc.updatedAt = new Date().toISOString();
      if (!state.doc.data && action.payload) {
        state.doc.createdAt = new Date().toISOString();
      }
    },
    setMessageDocsStatus: (state, action) => {
      state.doc.status = action.payload;
    },
    setMessageDocsPosition: (state, action) => {
      state.doc.position = action.payload;
    },
    setMessageDocsSize: (state, action) => {
      state.doc.size = action.payload;
    },
    resetMessageDocs: (state) => {
      state.doc.data = "";
      state.doc.createdAt = null;
      state.doc.updatedAt = null;
    }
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

export const { 
  setDoc, 
  clearDoc, 
  setMessageDocsShow, 
  setMessageDocsData, 
  setMessageDocsStatus, 
  setMessageDocsPosition, 
  setMessageDocsSize, 
  resetMessageDocs 
} = docsSlices.actions;

export default docsSlices.reducer;
