import React, { forwardRef } from 'react';
import styles from './Tooltip.module.css';

const BaseTooltip = forwardRef(({ children, className, wide = false, style }, ref) => {
  console.log("className", className)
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
      <div className={`${styles.popup} ${wide ? styles.popupWide : ''}`}>
        {children}
      </div>
    </div>
  );
});

export default BaseTooltip;