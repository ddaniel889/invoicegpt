import React, { forwardRef } from 'react';
import styles from './Tooltip.module.css';


const BaseTooltip = forwardRef(({ children, className, wide = false, style, left, width, minWidth }, ref) => {
  return (
    <div 
      ref={ref}
      className={`${styles.tooltipContainer} ${styles[className] || ''}`}
      style={style}
    >
      <div className={styles.arrow}>
        <div className={styles.arrowShape}>
          <div className={styles.arrowBox} />
        </div>
      </div>
      <div className={`${styles.popup} ${wide ? styles.popupWide : ''}`} style={{ left: left, width: width, minWidth: minWidth }}>
        {children}
      </div>
    </div>
  );
});

export default BaseTooltip;