import { useTranslation } from 'react-i18next'
import React from 'react'
import styles from '../CreateParameterPopup.module.css'
import BasicAdvancedSelector from '../components/BasicAdvancedSelector'
import Button from '../../Button/Button'
import CustomDropdown from '../../CustomDropdown/CustomDropdown'
import OptionsSwitchComponent from '../../OptionsSwichComponent/OptionsSwitchComponent'
import SelectHourMinuteDropdown from '../../SelectHourMinuteDropdown/SelectHourMinuteDropdown'

const Hour = ({parameterData, handleChange}) => {
    const [t] = useTranslation("Contacts");
  const handleModeChange = (mode) => {
    handleChange({ name: "mode", newValue: mode });
  };
  return (
    <div>
    <BasicAdvancedSelector
      selectedMode={parameterData.mode}
      onModeChange={handleModeChange}
    />
    
      <>
        {!parameterData?.hourRange && (
          <>
            <p className={styles.textContent}>{t("hour")}</p>
           <div className={styles.hourMinuteContainer}>
           <SelectHourMinuteDropdown type='hour' value={parameterData?.fromHour} onChange={(value) => handleChange({ name: "fromHour", newValue: value })}/>
           <SelectHourMinuteDropdown type='minute' value={parameterData?.fromMinute} onChange={(value) => handleChange({ name: "fromMinute", newValue: value })}/>
           </div>
          </>
        )}

        <div className={styles.corporateEmailContainer}>
          <OptionsSwitchComponent
            border={"none"}
            marginLeft={"0"}
            blackBg={true}
            isChecked={parameterData?.hourRange || false}
            setIsChecked={(value) => {
              handleChange({ name: "hourRange", newValue: value });
            }}
          />
          <p>{t("hourRange")}</p>
        </div>
        {parameterData?.hourRange && (
          <>
            <CustomDropdown
              editable={true}
              editing={true}
              options={[t("today")]}
              selectedOption={parameterData?.fromHour}
              setSelectedOption={(option) =>
                handleChange({ name: "fromHour", newValue: option })
              }
              father={"automate"}
              placeholder={t("from")}
            />{" "}
            <CustomDropdown
              editable={true}
              editing={true}
              options={[
                t("today"),
                t("yesterday"),
                t("tomorrow"),
                t("lastWeek"),
                t("nextWeek"),
                t("lastMonth"),
                t("nextMonth"),
                t("lastYear"),
                t("nextYear"),
              ]}
              selectedOption={parameterData?.toHour}
              setSelectedOption={(option) =>
                handleChange({ name: "toHour", newValue: option })
              }
              father={"automate"}
              placeholder={t("to")}
            />
          </>
        )}
      </>
      {parameterData.mode !== "basic" && (
      <div className={styles.dateFormatContainer}>
            <p className={styles.textContent}>{t("hourFormat")}</p>

            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="hourFormat"
                value="AM-PM"
                checked={parameterData?.hourFormat === "AM-PM"}
                onChange={() => handleChange({ name: "hourFormat", newValue: "AM-PM" })}
              />
              <p>AM-PM</p>
            </div>
            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="hourFormat"
                value="24H"
                checked={parameterData?.hourFormat === "24H"}
                onChange={() => handleChange({ name: "hourFormat", newValue: "24H" })}
              />
              <p>24H</p>
            </div>
         
            <p className={styles.textContent}>{t("availablesHours")}</p>
      
      <div className={styles.availablesDaysContainer}>
<div>
<span>{t('minValue')}</span>

<div className={styles.availablesHoursInput}>
  <Button type='white'>-</Button>
  <input value={parameterData?.minValueHour} onChange={(e) => handleChange({ name: "minValueHour", newValue: e.target.value })} type="text" placeholder="00:00:00"/>
  <Button type='white'>+</Button>
</div>

</div>
<div>
<span>{t('maxValue')}</span>
<div className={styles.availablesHoursInput}>
  <Button type='white'>-</Button>
  <input value={parameterData?.maxValueHour} onChange={(e) => handleChange({ name: "maxValueHour", newValue: e.target.value })} type="text" placeholder="00:00:00"/>
  <Button type='white'>+</Button>
</div>

</div>
      </div>
      </div>
    )}
  </div>
  )
}

export default Hour