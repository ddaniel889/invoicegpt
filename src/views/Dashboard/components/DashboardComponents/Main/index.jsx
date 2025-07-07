import React from 'react';
import ActionButtons from './ActionButtons/ActionButtons';
import StatsHeader from './StatsHeader/StatsHeader';
import LeftPanel from './LeftPanel/LeftPanel';
import RightPanel from './RightPanel/RightPanel';
import styles from './index.module.css';

const NewDashboard = ({ statistics }) => {
    return (
        <div className={styles.container}>
            <StatsHeader statistics={statistics} />
            <div className={styles.mainGrid}>
                <RightPanel />
                <LeftPanel />
            </div>
        </div>
    );
};

export default NewDashboard;