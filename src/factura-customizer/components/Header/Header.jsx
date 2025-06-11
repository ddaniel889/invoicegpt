import React from 'react';
import styles from './Header.module.css';
import Button from '../Button/Button';

const Header = ({ onSave, onSelect }) => {
  return (
    <header className={styles.header}>
      <div className={styles.logoArea}>
        <h1 className={styles.title}>QR Code Customizer</h1>
      </div>
      <div className={styles.actions}>
        <Button variant='secondary' onClick={onSelect}>Select</Button>
        <Button onClick={onSave}>Save</Button>
      </div>
    </header>
  );
};

export default Header;
