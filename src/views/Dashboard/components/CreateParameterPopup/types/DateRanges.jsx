import styles from "../CreateParameterPopup.module.css";
import React from 'react'
import LabelParameters from "../LabelParameters";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import { useTranslation } from "react-i18next";
import {ReactComponent as CircleLock} from '../../../assets/GrayClock.svg'
const DateRanges = ({
    parameterData,
    handleChange,
    editingInput,
    setEditingInput,
  }) => {
  const [t] = useTranslation("Contacts");

  return (
    <div>
             <LabelParameters
        value={parameterData.dateFrom}
        text={"dateRange"}
        editingInput={editingInput}
        setEditingInput={setEditingInput}
      >
    <div className={styles.dateRanges}>
    <div className={styles.dateContainer}>
            <CircleLock/>
          <CustomDropdown
            editable={true}
            editing={true}
            options={[
              t("length"),
              t("weight"),
              t("volumen"),
              t("time"),
              t("speed"),
            ]}
            selectedOption={parameterData?.dateFrom}
            setSelectedOption={(option) =>
              handleChange({ name: "dateFrom", newValue: option })
            }
            father={"automate"}
          />
        </div>
        <div className={styles.dateContainer}>
            <CircleLock/>
          <CustomDropdown
            editable={true}
            editing={true}
            options={[
              t("length"),
              t("weight"),
              t("volumen"),
              t("time"),
              t("speed"),
            ]}
            selectedOption={parameterData?.dateUntil}
            setSelectedOption={(option) =>
              handleChange({ name: "dateUntil", newValue: option })
            }
            father={"automate"}
          />
        </div>
    </div>
      </LabelParameters>
    </div>
  )
}

export default DateRanges