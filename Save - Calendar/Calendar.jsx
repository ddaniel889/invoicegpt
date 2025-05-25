import Calendar from "./Calendar/index.jsx"

import PanelTemplate from "../../components/PanelTemplate/PanelTemplate.jsx";

import { CalendarContextProvider } from "./CalendarContext";
const CalendarView = () => {
  // return (
  //   <div>
  //       {/* <div>
  //       <Calendar />

  //       </div> */}
  //     <CalendarContextProvider>

  //     </CalendarContextProvider>
  //       Calendar import
  //   </div>
  // )

  return (
    <PanelTemplate>

      <CalendarContextProvider>
        <Calendar />
      </CalendarContextProvider>
    </PanelTemplate>
  )
}

export default CalendarView 