import React from 'react'
import styles from './DontHavePermissions.module.css'
import { ReactComponent as IconLock } from '../../screens/Automate/panelAutomate/assets/icon_lock.svg'

const DontHavePermissions = ({text,description}) => {
  return (
    <div className={styles.noPermissionsContainer}>
      <IconLock />
      <span>{text}</span>
      <p>{description}</p>
    </div>
  )
}

export default DontHavePermissions