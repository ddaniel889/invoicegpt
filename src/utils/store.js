import { configureStore } from "@reduxjs/toolkit";
// import emailManagerReducer from "../slices/emailManagerSlices";
import menuAutomateSlices from "../slices/menuAutomateSlices";
import automateSlices from "../slices/automateSlices";
import scalewaySlices from "../slices/scalewaySlices";
import contactsSlices from "../slices/contactsSlices";
import assetsSlices from "../slices/assetsSlices";
import userSlices from "../slices/userSlices";
import docsSlices from "../slices/docsSlices";
import chatSlices from "../slices/chatSlices";
import agentsSlices from "../slices/agentSlices";
import variableSlice from "../slices/variableSlice";
import paginationSlices from "../slices/paginationSlices"
import themeSlices from "../slices/themeSlices"
import dashboardSlice from "../slices/dashboardSlices"
import calendarSlices from "../slices/calendarSlices"
import kanbanSlices from "../slices/kanbanSlices"

const store = configureStore({
  reducer: {
    // emailManager: emailManagerReducer,
    menuAutomate: menuAutomateSlices,
    automate: automateSlices,
    scaleway: scalewaySlices,
    contacts: contactsSlices,
    assets: assetsSlices,
    user: userSlices,
    chat: chatSlices,
    docs: docsSlices,
    agents: agentsSlices,
    variables: variableSlice,
    pagination: paginationSlices,
    theme :themeSlices,
    dashboard: dashboardSlice,
    calendar: calendarSlices,
    kanban: kanbanSlices
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
