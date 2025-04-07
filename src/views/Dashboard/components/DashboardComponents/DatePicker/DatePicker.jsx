import { useState } from "react";
import styles from "./DatePicker.module.css";

const DatePicker = () => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [isEditing, setIsEditing] = useState(false);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
    setIsEditing(false); // Después de seleccionar la fecha, ocultamos el input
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
