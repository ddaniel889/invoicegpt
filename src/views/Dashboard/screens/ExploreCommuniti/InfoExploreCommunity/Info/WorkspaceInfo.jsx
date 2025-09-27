import React from 'react';
import styles from '../InfoExploreCommunity.module.css';
import { useTranslation } from 'react-i18next';

const WorkspaceInfo = ({ data, typeIcons }) => {
  const [t] = useTranslation("ChatView");
  return (
    <div className={styles.workspaceInfo}>
      <div className={styles.workspaceInfoName}>
        <h5>{data.title || t('noTitle')}</h5>
        {data.members && data.members.length > 0 ? (
          data.members.map((member, index) => (
            <span key={index}>{t('by')} {member.name}</span>
          ))
        ) : (
          <span>{t('noMembers')}</span>
        )}
      </div>

      <h4>{t('role')}</h4>
      {data.members && data.members.length > 0 ? (
        data.members.map((member, index) => (
          <p key={index}>{member.role?.type || t('noRole')}</p>
        ))
      ) : (
        <p>{t('noMembers')}</p>
      )}

      <h4>{t('tables')}</h4>
      {data.tables && data.tables.length > 0 ? (
        data.tables.map((table, index) => (
          <div  className={styles.iconContainer}>
            <div style={{ backgroundColor: table.color }}>
                {typeIcons[table.type]}
              </div>
            <p key={index}>{table.name || t('untitledTable')}</p>
          </div>
        ))
      ) : (
        <p>{t('noTables')}</p>
      )}
    </div>
  );
};

export default WorkspaceInfo;