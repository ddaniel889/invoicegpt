import React from 'react';
import BaseTooltip from './BaseTooltip';
import styles from './Tooltip.module.css';
import webStyles from './WebTooltip.module.css';
import { ReactComponent as UrlIcon } from "../../views/Dashboard/assets/UrlIcon.svg";


const WebField = ({ title, url }) => {
  return (
    <div className={styles.fieldContainer}>
      <div className={styles.fieldRow}>
        <div className={`${styles.fieldContent} ${webStyles.webField}`}>
          <div className={styles.fieldInfo}>
            <div className={styles.fieldHeader}>
              <div className={styles.fieldTitle}>
                <span className={styles.titleText}>{title}</span>
              </div>
            </div>
            <span className={styles.infoText}>{url}</span>
          </div>
        </div>
          <div className={webStyles.webIcon}>
            <UrlIcon/>
          </div>
      </div>
    </div>
  );
};


const WebTooltip = ({ className, data, array, left }) => {
  return (
    <BaseTooltip className={className} left={left}>
      {array ? (
        data?.length > 0 && data.map((url, index) => (
          <WebField title="Web" url={url} />
        ))
      ) : (
        <WebField title="Web" url="example.com" />
      )}
    </BaseTooltip>
  );
};

export default WebTooltip;