import React, { useContext } from 'react'
import styles from '../index.module.css'
import { CalendarContext } from '../../../components/CalendarContext'
import { useSelector } from 'react-redux'
import SingleEventCard from '../SingleEventCard/SingleEventCard'

const CalendarSchedule = () => {
	const { selectedDate, groupEventsByDate } = useContext(CalendarContext)
	const { selectedCalendarEvents } = useSelector((state) => state.calendar)

	return (
		<div className={styles.scheduleWrapper}>
			<div className={styles.scheduleEventsContainer}>
				{Object.keys(groupEventsByDate(selectedCalendarEvents)).map(
					(date, index) => (
						<SingleEventCard
							last={
								index ===
								Object.keys(groupEventsByDate(selectedCalendarEvents)).length -
									1
							}
							key={index}
							date={date}
							events={groupEventsByDate(selectedCalendarEvents)[date]}
						/>
					)
				)}
			</div>
		</div>
	)
}

export default CalendarSchedule
