import React from 'react';
import ActionButtons from './ActionButtons/ActionButtons';
import StatsHeader from './StatsHeader/StatsHeader';
import LeftPanel from './LeftPanel/LeftPanel';
import RightPanel from './RightPanel/RightPanel';
import styles from './index.module.css';

// Componente Principal Dashboard
const NewDashboard = () => {
    return (
        <div className={styles.container}>
            <StatsHeader />
            <div className={styles.mainGrid}>
                <LeftPanel />
                <RightPanel />
            </div>
            <ActionButtons />
        </div>
    );
};

export default NewDashboard;