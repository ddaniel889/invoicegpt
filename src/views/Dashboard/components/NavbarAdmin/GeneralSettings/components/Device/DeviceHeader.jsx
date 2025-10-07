import styles from "./Device.module.css"

export default function DeviceHeader(){
    function handleCloseAllSessions() {
        // falta implementacion
    }

    function handleCloseCurrentSession() {
        // falta implementacion
    }

  return (
      <div className={styles.activeSessionsButtons}>
          <button onClick={handleCloseAllSessions} className={styles.btnCloseAll}>Close all active sessions</button>
          <button onClick={handleCloseCurrentSession}>Close session</button>
      </div>
  )
}