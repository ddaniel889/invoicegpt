import React, { useEffect } from "react"

import styles from "./Progress.module.css"

const Progress = ({ resume }) => {
  return (
    <div className={styles["kanban-lines"]}>
      <div className={`${styles["kanban-line"]} ${styles["kanban-line--todo"]}`} data-percentage={resume.deny}>
        <div className={styles["kanban-line__info"]}>
          <span className={styles["kanban-line__title"]}>To Do</span>
          <span className={styles["kanban-line__count"]}>{'10/100'}</span>
        </div>
      </div>
      <div className={`${styles["kanban-line"]} ${styles["kanban-line--inprogress"]}`} data-percentage={resume.pendent}>
        <div className={styles["kanban-line__info"]}>
          <span className={styles["kanban-line__title"]}>In Progress</span>
          <span className={styles["kanban-line__count"]}>{'20/100'}</span>
        </div>
      </div>
      <div className={`${styles["kanban-line"]} ${styles["kanban-line--done"]}`} data-percentage={resume.success}>
        <div className={styles["kanban-line__info"]}>
          <span className={styles["kanban-line__title"]}>Done</span>
          <span className={styles["kanban-line__count"]}>{'70/100'}</span>
        </div>
      </div>
    </div>
  )
}

export default Progress
