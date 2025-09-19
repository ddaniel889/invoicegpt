import React from 'react';
import styles from './Tooltip.module.css';
import { ReactComponent as LocationIcon } from "../../views/Dashboard/assets/LocationIcon.svg";
import BaseTooltip from './BaseTooltip';
import openGoogleMaps from '../../views/Dashboard/components/NavigationPopups/ContactAssetNavigation/openGoogleMaps';

const LocationField = ({ title, address, className, location }) => {
  return (
    <div className={`${styles.fieldContainer} ${className ? styles.customFieldContainer : ""}`}>
      <div className={styles.fieldRow} onClick={() => openGoogleMaps(location)}>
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
          location={location}
          address={`${location.address || "" }, ${location.population || "" }, ${location.province || "" }, ${location.zipCode || "" }, ${location.country || "" }`} 
        />
      ))
    ) : (
      <LocationField 
        title="Ubicación" 
        address="Dirección, Población,  CP, Provincia, País" 
      />
    )
  }
    </BaseTooltip>
  );
};

export default LocationTooltip;