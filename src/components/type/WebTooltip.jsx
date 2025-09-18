import React from 'react';
import styles from './Tooltip.module.css';
import webStyles from './WebTooltip.module.css';
import { ReactComponent as UrlIcon } from "../../views/Dashboard/assets/UrlIcon.svg";
import BaseTooltip from './BaseTooltip';

const WebField = ({ title, url, handleBtnsActions }) => {
  return (
    <div className={styles.fieldContainer}>
      <div className={styles.fieldRow} onClick={() => handleBtnsActions("website", url)}>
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


const WebTooltip = ({ className, data, array, left, handleBtnsActions }) => {
  return (
    <BaseTooltip className={className} left={left}>
      {array ? (
        data?.length > 0 && data.map((url, index) => (
          <WebField title="Web" url={url} handleBtnsActions={handleBtnsActions} />
        ))
      ) : (
        <WebField title="Web" url="example.com" />
      )}
    </BaseTooltip>
  );
};

export default WebTooltip;