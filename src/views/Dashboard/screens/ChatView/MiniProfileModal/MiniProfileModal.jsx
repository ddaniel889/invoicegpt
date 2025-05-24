import React from 'react';
import styles from './MiniProfileModal.module.css';

const MiniProfileModal = ({ name, email, imageUrl, index,showMiniProfileModal}) => {
     
  return (
    <div className={styles.container}>
      <img src={imageUrl} alt={name} className={styles.avatar} />
      <div>
        <p className={styles.name}>{name}</p>
        <p className={styles.email}>{email}</p>
      </div>
    </div>
  );
};

export default MiniProfileModal;
