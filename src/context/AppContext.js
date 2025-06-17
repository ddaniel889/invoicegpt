import React, { createContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {getAllNotifications, loginToManager} from "../actions/user";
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
        // Esto se modificara para que solo se obtengan las notificaciones pendientes (TODO hablarlo con Carlos )
        const response = await dispatch(
            getAllNotifications({
                search: '',
                limit: 9999999,
            })
        );
        if (response.payload.success) {
            console.log('desde CTX',response.payload.total)
            dispatch(setTotalNotification(response.payload.total));
            // setNotifications(response.payload.notification);
            // setTotal(response.payload.total);
        }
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
