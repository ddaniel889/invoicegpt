import React, { useState } from 'react'
import styles from './StatsAutomate.module.css'

import { ReactComponent as IconError } from './assets/icon-error.svg'
import { ReactComponent as IconSucces } from './assets/icon-succes.svg'
import { ReactComponent as IconPendent } from './assets/icon-pendent.svg'


const StatsAutomate = () => {

  const [stats, setStats] = useState({
    totalAutomates: 0,
    totalAutomatesActive: 0,
    totalAutomatesInactive: 0,
  })

  return (
    <div className={styles.statsContainer}>
        <div className={styles.statsItem}>
            <div className={styles.statsItemIcon}>
            <IconSucces />
            </div>
            <div className={styles.statsItemTitle}>
                <p>Completado</p>
                <label>{stats.totalAutomatesActive}</label>
            </div>
        </div>
        <div className={styles.statsItem}>
            <div className={styles.statsItemIcon}>
            <IconError />
            </div>
            <div className={styles.statsItemTitle}>
                <p>Fallido con error</p>
                <label>{stats.totalAutomatesInactive}</label>
            </div>
        </div>
        <div className={styles.statsItem}>
            <div className={styles.statsItemIcon}>
            <IconPendent />
            </div>
            <div className={styles.statsItemTitle}>
                <p>Pendiente (encolado)</p>
                <label>{stats.totalAutomates}</label>
            </div>
        </div>
    </div>
  )
}

export default StatsAutomate