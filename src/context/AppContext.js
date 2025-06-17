import React, { createContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {getAllNotifications, getAllNotificationsNotViewed, loginToManager} from "../actions/user";
import { checkOrCreateUserBucket, getUserFiles } from "../actions/scaleway";
import { getAllUserAutomations } from "../actions/automate";
import {setTotalNotification} from "../slices/userSlices";
// import { getAllClients } from "../actions/emailManager";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();



  const getNotificationsFnPending = async () => {
    try {
        console.log('Ai empiesa notifications')
        // Esto se modificara para que solo se obtengan las notificaciones pendientes (TODO hablarlo con Carlos )
        const response = await dispatch(
            getAllNotificationsNotViewed()
        );
//       getAllNotifications({
//                 search: '',
//                 limit: 9999999,
//             })
    }catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };


  useEffect(() => {
    const checkUser = async () => {
      let user = await localStorage.getItem("user");
      if (user) {
        const userData = JSON.parse(user);

        if (userData?.accessToken) {
          dispatch(
            loginToManager({
              accessToken: userData?.accessToken,
            })
          );
        }
      }
    };
    checkUser();
  }, []);

  useEffect(() => {
    const userLocalStorage = localStorage.getItem("user");
    const parsedUser = userLocalStorage ? JSON.parse(userLocalStorage) : null;
    if (user && user.id && parsedUser?.accessToken) {
      dispatch(
        getAllUserAutomations({
          userId: user.id,
          token: parsedUser.accessToken,
        })
      );
      dispatch(
        getUserFiles({ userId: user.id, token: parsedUser.accessToken })
      );
        getNotificationsFnPending().then()
    }
  }, [user, localStorage.getItem("user")]);

  return <AppContext.Provider value={{}}>{children}</AppContext.Provider>;
};

export default AppContext;
