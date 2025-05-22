import Calendar from "./Calendar/index.jsx"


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
    <CalendarContextProvider>
      cargando pero no va
      <Calendar />
    </CalendarContextProvider>
  )
}

export default CalendarView 