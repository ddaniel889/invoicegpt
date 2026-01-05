import { CalendarContextProvider } from "./CalendarContext";
import Calendar from "./Calendar/index.jsx"
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate.jsx";

const CalendarView = () => {


  return (

      <CalendarContextProvider>
        <Calendar />
      </CalendarContextProvider>
  )
}

export default CalendarView 