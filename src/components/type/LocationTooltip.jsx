import React from 'react';
import BaseTooltip from './BaseTooltip';
import styles from './Tooltip.module.css';
import { ReactComponent as LocationIcon } from "../../views/Dashboard/assets/LocationIcon.svg";


const LocationField = ({ title, address, className }) => {
  return (
    <div className={`${styles.fieldContainer} ${className ? styles.customFieldContainer : ""}`}>
      <div className={styles.fieldRow}>
        <div className={styles.fieldContentStart}>
          <div className={styles.fieldInfo}>
            <div className={styles.fieldHeader}>
              <div className={styles.fieldTitle}>
                <span className={styles.titleText}>{title}</span>
              </div>
            </div>

            <span className={styles.infoText} style={{ width: "100%" }}>{address}</span>

          </div>
        </div>
        <div className={styles.icon}>
            <LocationIcon/>
          </div>
      </div>
    </div>
  );
};


const LocationTooltip = ({ className, data, array, left, width }) => {
  return (
    <BaseTooltip className={className} left={left} width={width}>
    {array ? (
      data?.length > 0 && data.map((location, index) => (
        <LocationField className={className}
          title="Ubicación" 
          address={`${location.address || "" }, ${location.population || "" }, ${location.province || "" }, ${location.zipCode || "" }, ${location.country || "" }`} 
        />
      ))
    ) : (
      <LocationField 
        title="Ubicación" 
        address="Dirección, Población,  CP, Provincia, País" 
      />
      // <LocationField 
      //   title="locationtitle" 
      //   address="ubicación" 
      // />
    )
  }
    </BaseTooltip>
  );
};

export default LocationTooltip;