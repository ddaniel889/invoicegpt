import React, { useState } from "react";
import styles from "./speech.module.css";
import { useTranslation } from "react-i18next";

import CustomDropdown from "../../../CustomDropdown/CustomDropdown";


const Speech = ({

}) => {
  const { t } = useTranslation("accountSetting")
  const [date, setDate] = useState(`${t('woman')}/${t('man')}`)
  const [hour, setHour] = useState(`${t('auto')}/${t('detect')}`)
 
  return (
    <div className={styles.generalContainer}>
       <div className={styles.labelGeneral} >
        <div className={styles.row}>
          
          <p>{t('voice')}</p>
          <div>
          <CustomDropdown
        generalStyleFilterSort={{fontSize: "14px",
         color: "black",
         fontWeight: "400",background:"transparent"}}
        generalDropdownHeader={{color: "black", fontSize:"15px", fontWeight: "400", marginLeft:"29px"}}  
        height="25px"
        options={[t('woman'), t('man')]}
        selectedOption={date}
        setSelectedOption={(option) => setDate(option)}
        father={"general"}/>
          </div>
        </div>
      </div>
       <div className={styles.labelGeneral}>
        <div className={styles.row}>
          <p>{t('lenguage')}</p>
    <div>
          <CustomDropdown
        generalStyleFilterSort={{fontSize: "14px",
         color: "black",
         fontWeight: "400",background:"transparent"}}
        generalDropdownHeader={{color: "black", fontSize:"15px", fontWeight: "400", marginLeft:"29px"}}  
        height="25px"
        options={[t('auto'), t('detect')]}
        selectedOption={hour}
        setSelectedOption={(option) => setHour(option)}
        father={"general"}/>
          </div>        
        </div>
      </div>
    </div>
  );
};

export default Speech;
