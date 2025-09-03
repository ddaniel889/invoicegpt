import React from 'react';
import BaseTooltip from './BaseTooltip';
import styles from './Tooltip.module.css';
import phoneStyles from './PhoneTooltip.module.css';
import { ReactComponent as PhoneIcon } from "../../views/Dashboard/assets/phoneIcon.svg";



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
        </div>
          <div className={styles.icon}>
           <PhoneIcon/>
          </div>
      </div>
    </div>
  );
};



const PhoneTooltip= ({ className, data, array }) => {
  return (
    <BaseTooltip className={className}>
      {array ? (
      data?.length > 0 && data.map((phone, index) => (
      <PhoneField title="Teléfono" number={`${phone.code} ${phone.number}`} />
    )) ) : (
      <PhoneField title="Teléfono" number="999999" />
      // <PhoneField title="phonetitle" number="999999" /> 
      )}
    </BaseTooltip>
  );
};

export default PhoneTooltip;