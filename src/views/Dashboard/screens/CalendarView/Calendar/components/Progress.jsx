import React, { useEffect } from "react"

import styles from "./Progress.module.css"

const Progress = ({ resume }) => {
  return (
    <div className={styles.kanbanLines}>
      <div className={`${styles.kanbanLine} ${styles.kanbanLineTodo}`} data-percentage={resume.deny}>
        <div className={styles.kanbanLineInfo}>
          <span className={styles.kanbanLineTitle}>To Do</span>
          <span className={styles.kanbanLineCount}>{'10/100'}</span>
        </div>
      </div>
      <div className={`${styles.kanbanLine} ${styles.kanbanLineInProgress}`} data-percentage={resume.pendent}>
        <div className={styles.kanbanLineInfo}>
          <span className={styles.kanbanLineTitle}>In Progress</span>
          <span className={styles.kanbanLineCount}>{'20/100'}</span>
        </div>
      </div>
      <div className={`${styles.kanbanLine} ${styles.kanbanLineDone}`} data-percentage={resume.success}>
        <div className={styles.kanbanLineInfo}>
          <span className={styles.kanbanLineTitle}>Done</span>
          <span className={styles.kanbanLineCount}>{'70/100'}</span>
        </div>
      </div>
    </div>
  )
}

export default Progress
