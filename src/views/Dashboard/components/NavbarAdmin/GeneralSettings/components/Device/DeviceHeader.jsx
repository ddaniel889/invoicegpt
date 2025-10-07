import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../../../../../../actions/user.js";

import styles from "./Device.module.css"

export default function DeviceHeader(){
    const dispatch = useDispatch();

    const datos = useSelector(state => state.user)
    // console.log(datos);

    function handleCloseAllSessions() {
        dispatch(logoutUser("all"));
        window.location.href = "/login";
    }

    async function handleCloseCurrentSession() {
        dispatch(logoutUser("current"));
        window.location.href = "/login";
    }

  return (
      <div className={styles.activeSessionsButtons}>
          <button onClick={handleCloseAllSessions} className={styles.btnCloseAll}>Close all active sessions</button>
          <button onClick={handleCloseCurrentSession}>Close session</button>
      </div>
  )
}