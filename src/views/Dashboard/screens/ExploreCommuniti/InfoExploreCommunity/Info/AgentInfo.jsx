import React from 'react'
import styles from '../InfoExploreCommunity.module.css'

const AgentInfo = (data) => {
  console.log(data, "dataAQUII")
  return (
    <div className={styles.agentInfo}>
        <div className={styles.agentInfoName}>
        <h5>{data.data.name}</h5>
        <span>By {data.data.workspaceInfo.accountName || '...' }</span>
        </div>
        <p>{data.data.description || 'description' }</p>
        <h4>Capabilities</h4>
        <p>{data.data.workspaceInfo?.title}</p>
        <p>Tablas</p>
        <p>Code Interpreter & Data Analysis</p>
        <p>Web Search</p>
       <div className={styles.automationContainer}>
        <div className={styles.automationInfo}>
            <p>Nombre de la automacion</p>
            <span>Descripcion</span>
        </div>
       </div>
    </div>
  )
}

export default AgentInfo