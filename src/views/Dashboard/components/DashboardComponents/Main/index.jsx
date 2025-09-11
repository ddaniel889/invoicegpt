import React from 'react';
import styles from './index.module.css';
import ActionButtons from './ActionButtons/ActionButtons';
import LeftPanel from './LeftPanel/LeftPanel';
import RightPanel from './RightPanel/RightPanel';
import StatsHeader from './StatsHeader/StatsHeader';

const NewDashboard = ({ 
    statistics,
    incomeRef,
    documentsRef,
    contactsRef,
    assetsRef,
    teamRef,
    contenedorRef
}) => {
    return (
        <div className={styles.container}>
            <StatsHeader statistics={statistics} />
            <div className={styles.mainGrid}>
                <LeftPanel
                    incomeRef={incomeRef}
                    contenedorRef={contenedorRef}
                    documentsRef={documentsRef}
                    contactsRef={contactsRef}
                    assetsRef={assetsRef}
                    teamRef={teamRef}
                />
                <RightPanel />
            </div>
        </div>
    );
};

export default NewDashboard;