import React from 'react';
import styles from '../InfoExploreCommunity.module.css';
import { useTranslation } from 'react-i18next';

const AgentInfo = (data) => {
  const tables = data.data.workspaces;
  const [t] = useTranslation("ChatView");

  return (
    <div className={styles.agentInfo}>
      <div className={styles.agentInfoName}>
        <h5>{data.data.name}</h5>
        <span>{t('by')} { data.data.workspaceInfo.accountName}</span>
      </div>
      <p>{data.data.description || t('descriptionPlaceholder')}</p>
      <h4>{t('capabilities')}</h4>
      <p>{data.data.workspaceInfo?.title || t('noWorkspaceTitle')}</p>
      <p>{t('tables')}</p>

      {tables && tables.length > 0 ? (
        tables.map((dataTable, index) => (
          <div key={index}>
            {dataTable.tables && dataTable.tables.length > 0 ? (
              dataTable.tables.map((table, tableIndex) => (
                <div key={tableIndex}>
                  <p>{table.name}</p>
                </div>
              ))
            ) : (
              <p>{t('noTablesInWorkspace')}</p>
            )}
          </div>
        ))
      ) : (
        <b>{t('noTablesAssigned')}</b>
      )}

      {data.data.codeInterpreter && (
        <p>{t('codeInterpreter')}</p>
      )}
      {data.data.webNavigation && (
        <p>{t('webSearch')}</p>
      )}
      {tables && tables.length > 0 ? (
        tables.map((dataTable, index) => (
          <div key={index}>
            {dataTable.automations && dataTable.automations.length > 0 ? (
              dataTable.automations.map((table, tableIndex) => (
                <div key={tableIndex}>
                  <span>{table.type}</span>
                  <p>{table.inputValue}</p>
                </div>
              ))
            ) : (
              <p>{t('noTablesInWorkspace')}</p>
            )}
          </div>
        ))
      ) : (
        <b>{t('noTablesAssigned')}</b>
      )}
    </div>
  );
};

export default AgentInfo;