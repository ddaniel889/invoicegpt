import React from 'react'
import styles from './ActionDropdown.module.css'
import { ReactComponent as IconClock } from "../../assets/ClockTimerIcon.svg";
import CustomDropdown from '../CustomDropdown/CustomDropdown';

const ActionDropdown = ({ options, placeholder, data, handleOptionChange }) => {
  return (
    <div className={styles.relationshipDropdownContainer}>
      <div className={styles.relationshipDropdownIcon}>
        <IconClock />
      </div>
      <CustomDropdown
        editable={true}
        editing={true}
        options={options}
        selectedOption={data}
        setSelectedOption={handleOptionChange}
        father={"automate"}
        placeholder={placeholder}
      />
    </div>
  )
}

export default ActionDropdown