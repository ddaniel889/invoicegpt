import React from 'react';
import emailStyles from './EmailTooltip.module.css';
import styles from './Tooltip.module.css';
import { ReactComponent as EmailIcon } from "../../views/Dashboard/assets/emailIconCurrent.svg";
import BaseTooltip from './BaseTooltip';

const EmailField = ({ title, email, setShowSendEmailModal }) => {
  return (
    <div className={styles.fieldContainer}>
      <div className={styles.fieldRow} onClick={() => setShowSendEmailModal(email)}>
        <div className={`${styles.fieldContent} ${emailStyles.emailField}`}>
          <div className={styles.fieldInfo}>
            <div className={styles.fieldHeader}>
              <div className={styles.fieldTitle}>
                <span className={styles.titleText}>{title}</span>
              </div>
            </div>
            <span className={`${styles.infoText} ${styles.infoTextUnderline}`}>{email}</span>
          </div>
        </div>
          <div className={styles.icon}>
            <EmailIcon/>
          </div>
      </div>
    </div>
  );
};



const EmailTooltip = ({ className, data, array, left, minWidth, setShowSendEmailModal }) => {
  return (
    <BaseTooltip className={className} left={left} width={minWidth}>
      {array ? (
        data?.length > 0 && data.map((email, index) => (
          <EmailField title="Email" email={email.email} setShowSendEmailModal={setShowSendEmailModal} />
        ))
      ) : (
        <EmailField title="Email" email="example@email.com" />
      )}
    </BaseTooltip>
  );
};

export default EmailTooltip;