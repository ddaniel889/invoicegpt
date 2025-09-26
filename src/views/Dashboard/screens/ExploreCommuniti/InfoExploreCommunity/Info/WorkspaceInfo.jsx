import React from 'react'
import styles from '../InfoExploreCommunity.module.css'

const WorkspaceInfo = ({data}) => {
  return (
    <div className={styles.workspaceInfo}>
        <div className={styles.workspaceInfoName}>
        <h5>{data.title}</h5>
        {data.members.map((createdBy)=>(
          <span>By {createdBy.name}</span>
        ))}
        </div>
        <h4>Rol</h4>
        {data.members.map((rol)=>(
          <p>{rol.role.type}</p>
        ))}
        <h4>Tablas</h4>
        <p>tablename</p>
        <p>tablename</p>
    </div>
  )
}

export default WorkspaceInfo