import React from 'react';
import phoneStyles from './PhoneTooltip.module.css';
import styles from './Tooltip.module.css';
import { ReactComponent as PhoneIcon } from "../../views/Dashboard/assets/phoneIcon.svg";
import BaseTooltip from './BaseTooltip';

const PhoneField = ({ title, number, handleBtnsActions }) => {
  return (
    <div className={styles.fieldContainer}>
      <div className={styles.fieldRow} onClick={() => handleBtnsActions("callPhoneNumber", number)}>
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



const PhoneTooltip= ({ className, data, array, left, handleBtnsActions }) => {
  return (
    <BaseTooltip className={className} left={left}>
      {array ? (
      data?.length > 0 && data.map((phone, index) => (
      <PhoneField title="Teléfono" number={`${phone.code} ${phone.number}`} handleBtnsActions={handleBtnsActions} />
    )) ) : (
      <PhoneField title="Teléfono" number="999999" />
      )}
    </BaseTooltip>
  );
};

export default PhoneTooltip;