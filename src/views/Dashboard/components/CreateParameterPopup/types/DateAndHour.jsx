import React, { useContext, useState, useEffect } from "react";
import BasicAdvancedSelector from "../components/BasicAdvancedSelector";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import { useTranslation } from "react-i18next";
import styles from "../CreateParameterPopup.module.css";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import Button from "../../Button/Button";
import CalendarPopup from "../../../screens/CalendarView/Calendar/components/CalendarPopup";
import { CalendarContext } from "../../../screens/CalendarView/CalendarContext";
import { FaChevronDown } from "react-icons/fa";
import { ReactComponent as CalendarIcon } from "../../../assets/calendarNewIcon.svg";


const DateAndHour = ({
  parameterData,
  handleChange,
  editingInput,
  setEditingInput,
}) => {
  const [t] = useTranslation("Contacts");

  const handleModeChange = (mode) => {
    handleChange({ name: "mode", newValue: mode });
  };

  const {
    selectedDate,
    setTodayAsSelectedDate,
    calendar,
    setCalendar,
    handleCalendar,
    handleCellClick,
    goToActualWeek,
    currentTimelineDate,
    goToActualMonth,
    actualWeek,
    formattedMonth,
    handlePreviousMonth,
    handleNextMonth,
    currentYear,
    currentMonth,
  } = useContext(CalendarContext)

  const [calendarYear, setCalendarYear] = useState(currentYear);
  const [calendarMonth, setCalendarMonth] = useState(currentMonth);

  // Estados para las fechas
  const [startDate, setStartDate] = useState(parameterData?.date || "");
  const [endDate, setEndDate] = useState(parameterData?.to || "");
  const [fromDate, setFromDate] = useState(parameterData?.from || "");
  
  // Estados para mostrar/ocultar calendarios
  const [showDateCalendar, setShowDateCalendar] = useState(false);
  const [showFromCalendar, setShowFromCalendar] = useState(false);
  const [showToCalendar, setShowToCalendar] = useState(false);
  
  // Estados para las fechas seleccionadas
  const [selectedDateDay, setSelectedDateDay] = useState(null);
  const [selectedFromDay, setSelectedFromDay] = useState(null);
  const [selectedToDay, setSelectedToDay] = useState(null);

  // Funciones para abrir calendarios
  const handleOpenDateCalendar = () => {
    setCalendarYear(currentYear);
    setCalendarMonth(currentMonth);
    setShowDateCalendar(true);
    setShowFromCalendar(false);
    setShowToCalendar(false);
  };

  const handleOpenFromCalendar = () => {
    setCalendarYear(currentYear);
    setCalendarMonth(currentMonth);
    setShowFromCalendar(true);
    setShowDateCalendar(false);
    setShowToCalendar(false);
  };

  const handleOpenToCalendar = () => {
    setCalendarYear(currentYear);
    setCalendarMonth(currentMonth);
    setShowToCalendar(true);
    setShowDateCalendar(false);
    setShowFromCalendar(false);
  };

  // Funciones para manejar selección de fechas
  const handleDateSelect = (date) => {
    const formattedDate = `${date.day}/${date.month}/${date.year}`;
    setStartDate(formattedDate);
    handleChange({ name: "date", newValue: formattedDate });
    setShowDateCalendar(false);
  };

  const handleFromDateSelect = (date) => {
    const formattedDate = `${date.day}/${date.month}/${date.year}`;
    setFromDate(formattedDate);
    handleChange({ name: "from", newValue: formattedDate });
    setShowFromCalendar(false);
  };

  const handleToDateSelect = (date) => {
    const formattedDate = `${date.day}/${date.month}/${date.year}`;
    setEndDate(formattedDate);
    handleChange({ name: "to", newValue: formattedDate });
    setShowToCalendar(false);
  };

  // Efectos para manejar las fechas seleccionadas
  useEffect(() => {
    if (selectedDateDay && selectedDateDay.month === 'current') {
      handleDateSelect(selectedDateDay);
      setSelectedDateDay(null);
    }
  }, [selectedDateDay]);

  useEffect(() => {
    if (selectedFromDay && selectedFromDay.month === 'current') {
      handleFromDateSelect(selectedFromDay);
      setSelectedFromDay(null);
    }
  }, [selectedFromDay]);

  useEffect(() => {
    if (selectedToDay && selectedToDay.month === 'current') {
      handleToDateSelect(selectedToDay);
      setSelectedToDay(null);
    }
  }, [selectedToDay]);

  // Función para formatear la fecha mostrada
  const formatDisplayDate = (dateString) => {
    if (!dateString) return "";
    return dateString;
  };
  return (
    <div>
      <BasicAdvancedSelector
        selectedMode={parameterData.mode}
        onModeChange={handleModeChange}
      />
     
        <>
          {!parameterData?.dateAndHourRange && (
            <>
              <p className={styles.textContent}>{t("dateAndHour")}</p>
              <div className={styles.dateAndHourContainer}>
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
                  selectedOption={parameterData?.hour}
                  setSelectedOption={(option) =>
                    handleChange({ name: "hour", newValue: option })
                  }
                  father={"automate"}
                  placeholder={t("selectADate")}
                />
               <div className={styles.dateContainerCalendar}>
            <p className={styles.textContent}>{t("date")}</p>
            <div 
              className={styles.dateSelectorDiv}
              onClick={handleOpenDateCalendar}
            >
              <div className={styles.dateSelectorDivContent}>
                <span className={styles.dateSelectorIcon}><CalendarIcon /></span>
                <span className={styles.dateSelectorText}>
                  {startDate ? formatDisplayDate(startDate) : t("selectDate")}
                </span>
              </div>
              <FaChevronDown />

            </div>
            {showDateCalendar && (
              <div className={styles.calendarContainer}>
                <CalendarPopup
                  selectedDay={selectedDateDay}
                  setSelectedDay={setSelectedDateDay}
                  onClose={() =>{
                    console.log('cerrando')
                    setShowDateCalendar(false)
                  }}
                  currentYear={calendarYear}
                  setCurrentYear={setCalendarYear}
                  currentMonth={calendarMonth}
                  setCurrentMonth={setCalendarMonth}
                />
              </div>
            )}
          </div>
              </div>
            </>
          )}
          <div className={styles.corporateEmailContainer}>
            <OptionsSwitchComponent
              border={"none"}
              marginLeft={"0"}
              blackBg={true}
              isChecked={parameterData?.dateAndHourRange || false}
              setIsChecked={(value) => {
                handleChange({ name: "dateAndHourRange", newValue: value });
              }}
            />
            <p>{t("dateAndHourRange")}</p>
          </div>
          {parameterData?.dateAndHourRange && (
            <>
              <div className={styles.dateAndHourRangeContainer}>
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
                  selectedOption={parameterData?.typeFrom}
                  setSelectedOption={(option) =>
                    handleChange({ name: "typeFrom", newValue: option })
                  }
                  father={"automate"}
                  placeholder={t("from")}
                />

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
                  selectedOption={parameterData?.typeTo}
                  setSelectedOption={(option) =>
                    handleChange({ name: "typeTo", newValue: option })
                  }
                  father={"automate"}
                  placeholder={t("to")}
                />
              </div>
              <div className={styles.dateRangeContainer}>
           <div className={styles.dateContainerCalendar}>
           <div 
              className={styles.dateSelectorDiv}
              onClick={handleOpenFromCalendar}
            >
              <div className={styles.dateSelectorDivContent}>
              <span className={styles.dateSelectorIcon}><CalendarIcon /></span>
              <span className={styles.dateSelectorText}>
                {fromDate ? formatDisplayDate(fromDate) : t("from")}
              </span>
              </div>
              <FaChevronDown />

            </div>
              {showFromCalendar && (
                <div className={styles.calendarContainer}>
                  <CalendarPopup
                    selectedDay={selectedFromDay}
                    setSelectedDay={setSelectedFromDay}
                    onClose={() => setShowFromCalendar(false)}
                    currentYear={calendarYear}
                    setCurrentYear={setCalendarYear}
                    currentMonth={calendarMonth}
                    setCurrentMonth={setCalendarMonth}
                  />
                </div>
              )}
            
           </div>
           <div className={styles.dateContainerCalendar}>
            <div 
              className={styles.dateSelectorDiv}
              onClick={handleOpenToCalendar}
            >
              <div className={styles.dateSelectorDivContent}>
                <span className={styles.dateSelectorIcon}><CalendarIcon /></span>
                <span className={styles.dateSelectorText}>
                  {endDate ? formatDisplayDate(endDate) : t("to")}
                </span>
              </div>
              <FaChevronDown />

            </div>
              {showToCalendar && (
                <div className={styles.calendarContainer}>
                  <CalendarPopup
                    selectedDay={selectedToDay}
                    setSelectedDay={setSelectedToDay}
                    onClose={() => setShowToCalendar(false)}
                    currentYear={calendarYear}
                    setCurrentYear={setCalendarYear}
                    currentMonth={calendarMonth}
                    setCurrentMonth={setCalendarMonth}
                  />
                </div>
              )}
            </div>
          </div>
            </>
          )}
        </>
        {parameterData.mode !== "basic" && (
        <>
          <div className={styles.dateFormatContainer}>
            <p className={styles.textContent}>{t("hourFormat")}</p>

            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="hourFormat"
                value="AM-PM"
                checked={parameterData?.hourFormat === "AM-PM"}
                onChange={() =>
                  handleChange({ name: "hourFormat", newValue: "AM-PM" })
                }
              />
              <p>AM-PM</p>
            </div>
            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="hourFormat"
                value="24H"
                checked={parameterData?.hourFormat === "24H"}
                onChange={() =>
                  handleChange({ name: "hourFormat", newValue: "24H" })
                }
              />
              <p>24H</p>
            </div>

            <p className={styles.textContent}>{t("availablesHours")}</p>

            <div className={styles.availablesDaysContainer}>
              <div>
                <span>{t("minValue")}</span>

                <div className={styles.availablesHoursInput}>
                  <Button type="white">-</Button>
                  <input value={parameterData?.minValueHour} onChange={(e) => handleChange({ name: "minValueHour", newValue: e.target.value })} type="text" placeholder="00:00:00" />
                  <Button type="white">+</Button>
                </div>
              </div>
              <div>
                <span>{t("maxValue")}</span>
                <div className={styles.availablesHoursInput}>
                  <Button type="white">-</Button>
                  <input value={parameterData?.maxValueHour} onChange={(e) => handleChange({ name: "maxValueHour", newValue: e.target.value })} type="text" placeholder="00:00:00" />
                  <Button type="white">+</Button>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.dateFormatContainer}>
            <p className={styles.textContent}>{t("dateFormat")}</p>

            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="dateFormat"
                value="YYYY-MM-DD"
                checked={parameterData?.dateFormat === "YYYY-MM-DD"}
                onChange={() =>
                  handleChange({ name: "dateFormat", newValue: "YYYY-MM-DD" })
                }
              />
              <p>YYYY-MM-DD</p>
            </div>
            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="dateFormat"
                value="MM-DD-YYYY"
                checked={parameterData?.dateFormat === "MM-DD-YYYY"}
                onChange={() =>
                  handleChange({ name: "dateFormat", newValue: "MM-DD-YYYY" })
                }
              />
              <p>MM-DD-YYYY</p>
            </div>
            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="dateFormat"
                value="DD-MM-YYYY"
                checked={parameterData?.dateFormat === "DD-MM-YYYY"}
                onChange={() =>
                  handleChange({ name: "dateFormat", newValue: "DD-MM-YYYY" })
                }
              />
              <p>DD-MM-YYYY</p>
            </div>
            <div className={styles.dateFormatOption}>
              <input
                type="radio"
                name="dateFormat"
                value="DD Month YYYY"
                checked={parameterData?.dateFormat === "DD Month YYYY"}
                onChange={() =>
                  handleChange({
                    name: "dateFormat",
                    newValue: "DD Month YYYY",
                  })
                }
              />
              <p>DD Month YYYY</p>
            </div>
            <p className={styles.textContent}>{t("availablesDays")}</p>

            <div className={styles.availablesDaysContainer}>
              <div>
                <span>{t("minValue")}</span>
                <input value={parameterData?.minValueDay} onChange={(e) => handleChange({ name: "minValueDay", newValue: e.target.value })} type="text" placeholder="YYYY-MM-DD" />
              </div>
              <div>
                <span>{t("maxValue")}</span>
                <input value={parameterData?.maxValueDay} onChange={(e) => handleChange({ name: "maxValueDay", newValue: e.target.value })} type="text" placeholder="YYYY-MM-DD" />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DateAndHour;
