import { createSlice } from "@reduxjs/toolkit";
import {
  loginToManager,
  updateAccount,
  getAllAccounts,
  deleteAccount,
  getVariable,
  createVariable
} from "../actions/user";

const userSlices = createSlice({
  name: "user",
  initialState: {
    user: null,
    accounts: [],
    account: {},
    updatingAccountLoading: false,
    loginLoading: false,
    error: false,
    showNotification: {},
    loading: false,
    totalAccounts: 0,
    totalAssets: 0,
    totalContacts: 0,
    totalDocs: 0,
    totalValue: 0,
    profileImage:'',
    initials:'',
    selectedDocument :null,
    tableView:[],
    contactsTableLength:0,
    firstTimeContact:false,
    assetsTableLength:0,
    firstTimeAssets:false,
    docsTableLength:0,
    firstTimeDocs:false,
    category:{}
  },
  reducers: {
    setuser: (state, action) => {
      console.log(action.payload)
      state.user = action.payload;
      state.profileImage = action.payload.profileImage
      state.initials = action.payload.name?.split(" ").map((word) => word[0])
    },
    setNotification: (state, action) => {
      state.showNotification = action.payload;
    },
    selectDocument: (state, action) => {
      console.log('seleccionando documento desde el slice', action)
      state.selectedDocument = action.payload;
    },
    setContactsTableLength: (state, action) => {
      state.contactsTableLength = action.payload;
    },
    setAssetsTableLength: (state, action) => {
      state.assetsTableLength = action.payload;
    },
    setDocsTableLength: (state, action) => {
      state.assetsTableLength = action.payload;
    },
    setFirstTimeContacts: (state, action) => {
    state.firstTimeContact = action.payload;
    },
    setFirstTimeAssets: (state, action) => {
    state.firstTimeAssets = action.payload;
    },
    setFirstTimeDocs: (state, action) => {
    state.firstTimeAssets = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginToManager.pending, (state) => {
        state.loginLoading = true;
      })
      .addCase(loginToManager.fulfilled, (state, action) => {
        state.loginLoading = false;
        if (action.payload) {
          state.user = action.payload;
        }
      })
      .addCase(loginToManager.rejected, (state, action) => {
        state.error = action.payload;
        state.loginLoading = false;
      })

      // GET ALL USERS

      .addCase(getAllAccounts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllAccounts.fulfilled, (state, action) => {
        
        state.loading = false;
        state.accounts = action.payload.accounts;
        state.totalAccounts = action.payload.total;
        state.totalContacts = action.payload.totalContacts;
        state.totalAssets = action.payload.totalAssets;
        state.totalDocs = action.payload.totalDocs;
        state.totalValue = action.payload.value;
      })
      .addCase(getAllAccounts.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })


      // USER UPDATE
      .addCase(updateAccount.pending, (state) => {
        state.updatingAccountLoading = true;
      })
      .addCase(updateAccount.fulfilled, (state, action) => {
        state.updatingAccountLoading = false;
        if (action.payload?.id === state.user?.id) {
          state.user = action.payload;
        } else {
          state.accounts = state.accounts.map((account) => {
            if (account.id === action.payload.id) {
              return action.payload;
            }
            return account;
          });
        }
      })
      .addCase(updateAccount.rejected, (state, action) => {
        state.error = action.payload;
        state.updatingAccountLoading = false;
      })

      // USER DELETE
      // .addCase(deleteAccount.pending, (state) => {
      //   // state.deletingAccountLoading = true;
      //   // state.allAccounts = state.allAccounts.filter(account => account.id !== action.payload.id)
      // })

      .addCase(deleteAccount.fulfilled, (state, action) => {
        console.log('allAccounts',state.accounts)
        console.log('action',action)
        state.accounts = state.accounts.filter(account => account.id !== action.payload.id)
      })

        .addCase(getVariable.fulfilled, (state, action) => {
          if(action.meta.arg.type === 'category')  state.category = {contacts : action?.payload?.data[0]?.contacts ,assets: action?.payload?.data[0]?.assets}
         else if(action.meta.arg.type === 'tableView') state.tableView = action.payload.data[0]
        // console.log('getVariable',state.tableView)
        console.log('action.meta.arg.type',action.meta.arg.type)
        console.log('action.payload.data[0]',action.payload.data[0])

        // state.tableView = action.payload.data[0]
      })
  },
});

export const { setuser, setNotification,selectDocument,
  setContactsTableLength,setFirstTimeContacts,
  setAssetsTableLength,setFirstTimeAssets,
setDocsTableLength,setFirstTimeDocs } = userSlices.actions;

export default userSlices.reducer;

