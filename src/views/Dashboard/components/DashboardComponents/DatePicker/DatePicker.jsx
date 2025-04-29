import { useState } from "react";
import styles from "./DatePicker.module.css";
import { useTranslation } from "react-i18next";

const DatePicker = ({setDatePicker,datePicker, order }) => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [isEditing, setIsEditing] = useState(false);
  const { t } = useTranslation("dashboard");

  const handleDateChange = (event) => { 
    if(datePicker){
      if(order === 'first'){
        if(datePicker > event.target.value){
          setSelectedDate(event.target.value);
          setDatePicker && setDatePicker(event.target.value)
          setIsEditing(false); // Después de seleccionar la fecha, ocultamos el input
        }else alert(t('TheFirstDateMustBeBeforeTheSecond'))
      }else{
      if(datePicker < event.target.value){
        setSelectedDate(event.target.value);
        setDatePicker && setDatePicker(event.target.value)
        setIsEditing(false); // Después de seleccionar la fecha, ocultamos el input
      }else alert(t('TheSecondDateMustBeAfterTheFirst'))
    }
    }else{
    setSelectedDate(event.target.value);
    setDatePicker && setDatePicker(event.target.value)
    setIsEditing(false); // Después de seleccionar la fecha, ocultamos el input
    }
  };

  return (
    <div className={styles.datePicker}>


      {/* El input solo se muestra cuando isEditing es true */}
      <input
        type="date"
        value={selectedDate}
        onChange={handleDateChange}
        autoFocus
        className={styles.input}
      />
    </div>
  );
};

export default DatePicker;
