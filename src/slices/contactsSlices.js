import { createSlice } from "@reduxjs/toolkit";
import {
  createContact,
  deleteContacts,
  getAllContacts,
  getOneContact,
  updateContact,
} from "../actions/contacts";

const contactsSlices = createSlice({
  name: "contacts",
  initialState: {
    contacts: [],
    contact: null,
    loading: false,
    error: false,
    totalContacts:0,
    sliceNewContactProp:false,
    sliceShowNewBill: false,
    fatherNewContact:'',
    fatherIdNewcontact:'',
  },
  reducers: {
    setContact: (state, action) => {
      state.contact = action.payload;
    },
    clearContact: (state) => {
      state.contact = null;
    },
    sliceSetNewContact: (state, action) => {
      state.sliceNewContactProp = action.payload
    },
    sliceSetShowNewBill: (state, action) => {
      state.sliceShowNewBill = action.payload
    },
    setFatherNewContact: (state, action) => {
      state.fatherNewContact = action.payload;
    },
     setFatherIdNewContact: (state, action) => {
      state.fatherIdNewcontact = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder

      // CREATE AUTOMATION
      .addCase(createContact.pending, (state) => {
        state.loading = true;
      })
      .addCase(createContact.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(createContact.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // GET ALL USER CLIENTS
      .addCase(getAllContacts.pending, (state) => {
        state.error = false;
      })
      .addCase(getAllContacts.fulfilled, (state, action) => {
        // state.loading = false;
        state.error = false;
        state.contacts = action.payload.contacts;
        state.totalContacts = action.payload.total;
      })
      .addCase(getAllContacts.rejected, (state, action) => {
        state.error = true;
        // state.loading = false;
      })

      // UPDATE CLIENT
      .addCase(updateContact.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // DELETE USER CLIENT
      .addCase(deleteContacts.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteContacts.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(deleteContacts.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      //GET ONE CLIENT
      .addCase(getOneContact.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOneContact.fulfilled, (state, action) => {
        state.loading = false;
        // state.contact = action.payload;
      })
      .addCase(getOneContact.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      
  },
});

export const { setContact, clearContact,sliceSetNewContact,sliceSetShowNewBill,setFatherNewContact,setFatherIdNewContact } = contactsSlices.actions;

export default contactsSlices.reducer;
