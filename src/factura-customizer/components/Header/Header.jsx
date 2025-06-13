import React from 'react';
import styles from './Header.module.css';
import Button from '../Button/Button';

const Header = ({ onSave, onSelect }) => {
  const handleSave = (e) => {
    e.preventDefault();
    onSave?.();
  };

  const handleSelect = (e) => {
    e.preventDefault();
    onSelect?.();
  };

  return (
    <header className={styles.header}>
      <div className={styles.logoArea}>
        <h1 className={styles.title}>QR Code Customizer</h1>
      </div>      <div className={styles.actions}>
        <Button 
          variant="secondary" 
          onClick={handleSelect}
          title="Apply this QR style to the current document"
        >
          Apply to Document
        </Button>
        <Button 
          variant="primary" 
          onClick={handleSave}
          title="Save this QR style for future use"
        >
          Save QR Style
        </Button>
      </div>
    </header>
  );
};

export default Header;
