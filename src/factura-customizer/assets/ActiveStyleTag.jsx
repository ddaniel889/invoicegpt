import React from 'react';
import styles from './ActiveStyleTag.module.css';

const ActiveStyleTag = ({ label, onRemove }) => (
  <div className={styles.tag}>
    <span>{label}</span>
    <button
      onClick={onRemove}
      className={styles.removeButton}
      aria-label={`Remove ${label} style`}
    >
      &ndash;
    </button>
  </div>
);

export default ActiveStyleTag;
