import { createSlice } from "@reduxjs/toolkit";

import {
  loginToManager,
  updateAccount,
  getAllAccounts,
  deleteAccount,
  getVariable,
  createVariable,
  getAllInvoices,
  getTablesWithCounts,
  getTableDataFiltered,
  refreshTableInfo,
  deleteTable,
  getTableData,
  getTables,
  getTableById,
  getLastPayment,
  getUpgradeNotes,
  deleteUpgradeNote,
  checkBillingStatus,
  geoInfo,
  deviceInformation,
  getTableDataMain,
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
    billingCheckLoading: false,
    billingStatus: null,
    
    isWorkBackend: false,
    loading: false,
    totalAccounts: 0,
    totalAssets: 0,
    totalContacts: 0,
    totalDocs: 0,
    totalValue: 0,
    profileImage: '',
    initials: '',
    selectedDocument: null,
    tableView: [],
    typeOfAsset: [],
    contactsTableLength: 0,
    firstTimeContact: false,
    assetsTableLength: 0,
    firstTimeAssets: false,
    docsTableLength: 0,
    firstTimeDocs: false,
    category: {},
   
    showModal: false,
    hoverHideTimerId: null,
    paramModal: {},
    invoices: [],
    tablesSidebar: [],
    tables: [],
    contactsTable: [],
    assetsTable: [],
    docsTable: [],
    tableDataMap: {},
    tableDataMain: [],
    lastPayment: '',
    question: '',
    fatherNewBill: "",
    fatherIdNewBill: "",
    totalPaginationTables: 0,
    
    typeContentAutomateSlice: "",
    selectedAutomationDataSlice: "",
    roleAutomateSlice: "",
    selectedAutomateToDeleteSlice: "",
    isEditingAutomation: 'chat',
    tutorialAgain: false,
    currentTableNew: [],
    tablesFiltered: [],
    globalSearch: '',
    isAppleOS: false,
    categories: [{
      ref: "editNote",
      name: "Editar nota",
      description: "Añadir una nota",
    }],
    billingStatus: null,
    devices:[],
    totalDataTables: [],
    tableDataMapWithoutMain: {},
    globalTags: [],
    globalSelectedTags: [],
    closeTableSidebar: false,
    globalLocation: false,
    userDataLocation: null,
    globalTaxQuantity: false,
    globalDiscountQuantity: false,
    typeVariableOfAddDiscount: false,
    globalIsAtBottom: false,
    filtersTable: false,
    reloadTableData: false,
    currentSidebarTable: null,
  },
  reducers: {
    setShowModal: (state, action) => {
      if (typeof action.payload === 'object' && action.payload?.modal) {
        state.showModal = action.payload.modal;
        state.paramModal = {
          type: action.payload.type,
          variant: action.payload.variant,
          selectedOption: action.payload.selectedOption,
          idWorkspace: action.payload.idWorkspace,
          currentChat: action.payload.currentChat,
          agent: action.payload.agent,
          selectedOptionCommunity: action.payload.selectedOptionCommunity,
          action: action.payload.action

        }
      } else {
        state.showModal = action.payload;
      }
    },
    setHoverHideTimerId: (state, action) => {
      state.hoverHideTimerId = action.payload;
    },
    setuser: (state, action) => {
      state.user = action.payload;
      state.profileImage = action.payload.profileImage
      state.initials = action.payload.name?.split(" ").map((word) => word[0])
    },
    setNotes: (state, action) => {
      state.notes = action.payload;
    },
    setCategories: (state, action) => {
      state.categories = action.payload;
    },

    setShowAutomation: (state, action) => {
      state.showAutomation = action.payload;
    },

    selectDocument: (state, action) => {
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
    setQuestion: (state, action) => {
      state.question = action.payload;
    },
    setFatherNewBill: (state, action) => {
      state.fatherNewBill = action.payload;
    },
    setFatherIdNewBill: (state, action) => {
      state.fatherIdNewBill = action.payload;
    },
    setTypeContentAutomateSlice: (state, action) => {
      state.typeContentAutomateSlice = action.payload;
    },
    setIsEditingAutomation: (state, action) => {
      state.isEditingAutomation = action.payload;
    },
    setSelectedAutomationDataSlice: (state, action) => {
      state.selectedAutomationDataSlice = action.payload;
    },
    setRoleAutomateSlice: (state, action) => {
      state.roleAutomateSlice = action.payload;
    },
    setSelectedAutomateToDeleteSlice: (state, action) => {
      state.selectedAutomateToDeleteSlice = action.payload;
    },
    setCurrentTableNew: (state, action) => {
      state.currentTableNew = action.payload;
    },
    setTutorialAgain: (state, action) => {
      state.tutorialAgain = action.payload;
    },
    setGlobalSearch: (state, action) => {
      state.globalSearch = action.payload;
    },
    setIsAppleOS: (state, action) => {
      state.isAppleOS = action.payload;
    },
    setBillingStatus: (state, action) => {
      state.billingStatus = action.payload;
    },
    setGlobalTags: (state, action) => {
      state.globalTags = action.payload;
    },
    setGlobalSelectedTags: (state, action) => {
      state.globalSelectedTags = action.payload;
    },
    setCloseTableSidebar: (state, action) => {
      state.closeTableSidebar = action.payload;
    },
    setLocation: (state, action) => {
      state.globalLocation = action.payload;
    },
    setGlobalTaxQuantity: (state, action) => {
      state.globalTaxQuantity = action.payload;
    },
    setGlobalDiscountQuantity: (state, action) => {
      state.globalDiscountQuantity = action.payload;
    },
    setTypeVariableOfAddDiscount: (state, action) => {
      state.typeVariableOfAddDiscount = action.payload;
    },
    setGlobalIsAtBottom: (state, action) => {
      state.globalIsAtBottom = action.payload;
    },
    setFiltersTable: (state, action) => {
      state.filtersTable = action.payload;
    },
    setReloadTableData: (state, action) => {
      state.reloadTableData = action.payload;
    },
    setCurrentSidebarTable: (state, action) => {
      state.currentSidebarTable = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginToManager.pending, (state) => {
        state.loginLoading = true;
      })
      .addCase(loginToManager.fulfilled, (state, action) => {
        state.isWorkBackend = true
        state.loginLoading = false;
        if (action.payload) {
          state.user = action.payload;
        }
      })
      .addCase(loginToManager.rejected, (state, action) => {
        state.error = action.payload;
        state.loginLoading = false;
      })

      .addCase(checkBillingStatus.pending, (state) => {
        state.billingCheckLoading = true;
      })
      .addCase(checkBillingStatus.fulfilled, (state, action) => {
        state.billingCheckLoading = false;
        state.billingStatus = action.payload;
      })
      .addCase(checkBillingStatus.rejected, (state, action) => {
        state.billingCheckLoading = false;
        state.error = action.payload;
      })

      .addCase(getAllAccounts.pending, (state) => {
      })
      .addCase(getAllAccounts.fulfilled, (state, action) => {
        state.accounts = action.payload.accounts;
        state.totalAccounts = action.payload.total;
      })
      .addCase(getAllAccounts.rejected, (state, action) => {
        state.error = action.payload;
      })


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


      .addCase(getTablesWithCounts.pending, (state, action) => {
        state.error = action.payload;
      })
      .addCase(getTablesWithCounts.fulfilled, (state, action) => {
        state.tablesSidebar = action?.payload?.tables
      })
      .addCase(getTablesWithCounts.rejected, (state, action) => {
        state.error = action.payload;
      })



      .addCase(refreshTableInfo.fulfilled, (state, action) => {
        const updatedTable = action?.payload?.table;
        const index = state?.tablesSidebar?.findIndex(
          (t) => t?._id === updatedTable?._id
        );
        if (index !== -1) {
          state.tablesSidebar[index] = {
            ...state.tablesSidebar[index],
            ...updatedTable
          };
        }
      })
      .addCase(refreshTableInfo.rejected, (state, action) => {
        state.error = action.payload;
      })


      .addCase(deleteTable.fulfilled, (state, action) => {
        const deletedId = action?.payload?.tableId;
        state.tablesSidebar = state.tablesSidebar.filter((table) => table._id !== deletedId);

        state.tables = state.tables.filter(table => table._id !== deletedId);

        delete state.tableDataMap[deletedId];
        delete state.tableDataMapWithoutMain[deletedId];
      })
      .addCase(deleteTable.rejected, (state, action) => {
        state.error = action.payload?.error || "Error al eliminar tabla";
      })

      .addCase(getTableData.fulfilled, (state, action) => {
        const { tableId, data, dataWithoutMain } = action.payload;
        if (tableId && data) {
          state.tableDataMap[tableId] = data;
          state.tableDataMapWithoutMain[tableId] = dataWithoutMain;
        }
      })

      .addCase(getTableDataMain.fulfilled, (state, action) => {
        const { data } = action.payload;
        if (data) {
          state.tableDataMain = data;
        }
      })

      .addCase(getTableDataFiltered.fulfilled, (state, action) => {
        const { tableId, data, total, dataWithoutMain, father } = action.payload;
        if (father !== "contactsPopup" && father !== "navbarAdmin") {
        state.totalDataTables = state.totalDataTables.filter(item => item.tableId !== tableId)
        state.totalDataTables = [...state.totalDataTables, {tableId, total}]
        if (total > state.totalPaginationTables) state.totalPaginationTables = total
      }
        if (tableId && data) {
          if (father !== "contactsPopup" && father !== "navbarAdmin") {
          state.tableDataMap[tableId] = data;
          state.tableDataMapWithoutMain[tableId] = dataWithoutMain;
          }
          if (data.length > 0) {
            data.forEach(row => {
              if (row.type === "assets") {
                if (!state.assetsTable.find(rowTable => rowTable._id === row._id)) state.assetsTable = [...state.assetsTable, row]
              }
              if (row.type === "contacts") {
                if (!state.contactsTable.find(rowTable => rowTable._id === row._id)) state.contactsTable = [...state.contactsTable, row]
              }
              if (row.type === "docs") {
                if (!state.docsTable.find(rowTable => rowTable._id === row._id)) state.docsTable = [...state.docsTable, row]
              }
            })
          }

        }
      })
      .addCase(getTableData.rejected, (state, action) => {
        state.error = action.payload?.error || "Error al eliminar tabla";
      })

      .addCase(getTables.fulfilled, (state, action) => {
        if (action.payload?.search) state.tablesFiltered = action.payload?.tables
        else {
          state.assetsTable = []
          state.contactsTable = []
          state.docsTable = []
          const rawTables = action.payload?.tables || [];
          state.tables = rawTables.map((t) => ({
            ...t,
            headers: [...t.headers],
          }))
        }
      })
      .addCase(getTables.rejected, (state, action) => {
        state.error = action.payload?.error || "Error al eliminar tabla";
      })

      .addCase(getTableById.fulfilled, (state, action) => {
        const table = action.payload?.table;
        if (table) {
          state.tables = [{
            ...table,
            headers: [...table.headers],
          }];
        }
      })
      .addCase(getTableById.rejected, (state, action) => {
        state.error = action.payload?.error || "Error al eliminar tabla";
      })
      .addCase(getLastPayment.fulfilled, (state, action) => {
        state.lastPayment = action.payload?.lastPayment
      })
      .addCase(getLastPayment.rejected, (state, action) => {
        state.error = action.payload?.error || "Error al eliminar tabla";
      })

      .addCase(deleteAccount.fulfilled, (state, action) => {
        state.accounts = state.accounts.filter(account => account.id !== action.payload.id)
      })


     
      .addCase(getVariable.fulfilled, (state, action) => {
        if (action.meta.arg.type === 'category') state.category = { contacts: action.payload.data[0]?.contacts, assets: action.payload.data[0]?.assets }

        else if (action.meta.arg.type === 'tableView') state.tableView = action.payload.data[0]
        else if (action.meta.arg.type === 'typeOfAsset') state.typeOfAsset = action.payload.data[0]
      })
      


     


       .addCase(deviceInformation.pending, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deviceInformation.fulfilled, (state, action) => {
        state.devices = action?.payload.deviceConnections || []
      })
      .addCase(deviceInformation.rejected, (state, action) => {
        state.error = action.payload;
      })

  },
});

export const { 
  setuser,
 
  setShowAutomation,
  selectDocument,
  setContactsTableLength,
  setFirstTimeContacts,
  setAssetsTableLength,
  setFirstTimeAssets,
  setDocsTableLength,
  setFirstTimeDocs,
  
  setShowModal,
  setHoverHideTimerId,
  setQuestion,
  setFatherNewBill,
  setFatherIdNewBill,
  setTypeContentAutomateSlice,
  setSelectedAutomationDataSlice,
  setRoleAutomateSlice,
  setSelectedAutomateToDeleteSlice,
  setIsEditingAutomation,
  setCurrentTableNew,
  setTutorialAgain,
  setGlobalSearch,
  setIsAppleOS,
  setCategories,
  setBillingStatus,
  setGlobalTags,
  setGlobalSelectedTags,
  setCloseTableSidebar,
  setLocation,
  setGlobalTaxQuantity,
  setGlobalDiscountQuantity,
  setTypeVariableOfAddDiscount,
  setGlobalIsAtBottom,
  setFiltersTable,
  setReloadTableData,
  setCurrentSidebarTable,
} = userSlices.actions;

export default userSlices.reducer;



export const startHoverHideTimer = (delay = 3000) => (dispatch, getState) => {
  const currentId = getState()?.user?.hoverHideTimerId;
  if (currentId) {
    try { clearTimeout(currentId); } catch (e) {}
  }
  const newId = setTimeout(() => {
    dispatch(setShowModal(null));
    dispatch(setHoverHideTimerId(null));
  }, delay);
  dispatch(setHoverHideTimerId(newId));
};

export const cancelHoverHideTimer = () => (dispatch, getState) => {
  const currentId = getState()?.user?.hoverHideTimerId;
  if (currentId) {
    try { clearTimeout(currentId); } catch (e) {}
  }
  dispatch(setHoverHideTimerId(null));
};

