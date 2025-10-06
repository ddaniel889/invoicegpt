import agentsSlices from '../slices/agentSlices';
import assetsSlices from '../slices/assetsSlices';
import automateSlices from '../slices/automateSlices';
// import calendarSlice from '../slices/calendarSlices';
import chatSlices from '../slices/chatSlices';
import colorPickerSlices from '../slices/colorPickerSlices';
import contactsSlices from '../slices/contactsSlices';
import dashboardSlice from '../slices/dashboardSlices';
import docsSlices from '../slices/docsSlices';
// import kanbanSlice from '../slices/kanbanSlices';
import menuAutomateSlices from '../slices/menuAutomateSlices';
import newsSlice from '../slices/newsSlices';
import notificationsSlices from '../slices/notificationsSlices';
import paginationSlices from '../slices/paginationSlices';
// import qrCodeSlice from '../slices/qrCodeSlice';
import scalewaySlices from '../slices/scalewaySlices';
import themeSlices from '../slices/themeSlices';
import updateSlices from '../slices/updateSlices';
import userSlices from '../slices/userSlices';
import variableSlice from '../slices/variableSlice';
import workspaceSlice from '../slices/workspacesSlices';
import pluginsSlices from '../slices/pluginsSlices';

import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {

    menuAutomate: menuAutomateSlices,
    automate: automateSlices,
    scaleway: scalewaySlices,
    contacts: contactsSlices,
    assets: assetsSlices,
    notifications: notificationsSlices,
    user: userSlices,
    chat: chatSlices,
    docs: docsSlices,
    agents: agentsSlices,
    variables: variableSlice,
    pagination: paginationSlices,
    theme: themeSlices,
    dashboard: dashboardSlice,
    news: newsSlice,
    colorPicker: colorPickerSlices,
    // qrCode: qrCodeSlice,
    // calendar: calendarSlice,
    // kanban: kanbanSlice,
    workspace: workspaceSlice,
    update: updateSlices,
    plugins: pluginsSlices,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
