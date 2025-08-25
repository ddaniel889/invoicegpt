import React from 'react';
import BaseTooltip from './BaseTooltip';
import styles from './Tooltip.module.css';
import phoneStyles from './PhoneTooltip.module.css';


const PhoneField = ({ title, number }) => {
  return (
    <div className={styles.fieldContainer}>
      <div className={styles.fieldRow}>
        <div className={`${styles.fieldContent} ${phoneStyles.phoneField}`}>
          <div className={styles.fieldInfo}>
            <div className={styles.fieldHeader}>
              <div className={styles.fieldTitle}>
                <span className={styles.titleText}>{title}</span>
              </div>
            </div>
            <span className={styles.infoText}>{number}</span>
          </div>
          <div className={styles.icon}>
            icon svg
          </div>
        </div>
      </div>
    </div>
  );
};



const PhoneTooltip= ({ className }) => {
  return (
    <BaseTooltip className={className}>
      <PhoneField title="Teléfono" number="999999" />
      <PhoneField title="phonetitle" number="999999" />
    </BaseTooltip>
  );
};

export default PhoneTooltip;