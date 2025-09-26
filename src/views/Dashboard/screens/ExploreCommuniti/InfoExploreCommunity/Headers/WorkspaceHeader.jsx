import React from 'react'
import styles from '../InfoExploreCommunity.module.css'

const WorkspaceHeader = ({data, totalRatings, averageRating}) => {
  return (
    <div className={styles.workspaceHeader}>
    <div className={styles.workspaceHeaderImage}>
      {data?.image ? (
          <img src={data?.image} alt="AgentImage" />
        ) : (
          <div className={styles.imageAgentDefault}></div>
        )}
    </div>
    <div className={styles.workspaceHeaderContent}>
      <div className={styles.workspaceInfoHeader}>
        <h4>{averageRating || '0'}</h4>
        <span>Ratings ({totalRatings })</span>
      </div>
      <div className={styles.workspaceInfoHeader}>
        <h4>#16</h4>
        <span>Categoria</span>
      </div>
      <div className={styles.workspaceInfoHeader}>
        <h4>{data.totalChats || '0'}</h4>
        <span>Conversations</span>
      </div>
    </div>
  </div>
  )
}

export default WorkspaceHeader