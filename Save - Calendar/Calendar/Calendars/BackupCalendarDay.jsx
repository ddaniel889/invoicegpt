import React, { useContext, useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { CalendarContext } from '../../../components/CalendarContext'
import { generateDayHours, getCurrentDay } from '../utils'
import styles from '../index.module.css'
import EventOptionsPopUp from '../EventOptionsPopUp/EventOptionsPopUp'
import { setModal } from '../../../slices/iamSlice'
import EventEditPopup from '../EventEditPopup/EventEditPopup'

const CalendarDay = () => {
	const dispatch = useDispatch()
	const selectedHourContentRef = useRef(null)
	const {
		selectedCalendarEvents,
		selectedCalendarData,
		selectedSecondaryCalendarEvents,
		selectedSecondaryCalendars,
		selectedCalendar,
		userSharedEvents,
	} = useSelector((state) => state.calendar)
	const {
		selectedDate,
		getMonthName,
		selectedHour,
		setSelectedHour,
		setEventToEdit,
		getEventFinishHour,
		formatSelectedDate,
		setSelectedDate,
		showEventOptionsPopUp,
		setShowEventOptionsPopUp,
		hourFormat,
		convertTo24Hour,
		handleEvent,
	} = useContext(CalendarContext)
	const [popupHour, setPopupHour] = useState()

	const day = getCurrentDay()
	const handleEventClick = (hour, hasEvent) => {
		handleCellClick(day, hour)
	}

	const hours = generateDayHours(6, 22, selectedCalendarData?.eventsDuration)

	const handleCellClick = (day, hour) => {
		setSelectedHour({ start: hour, end: getEventFinishHour(hour) })
		setTimeout(() => {
			handleEvent()
		}, 200)
	}



	const eventPopupRef = useRef(null)
	const [popupPosition, setPopupPosition] = useState({
		left: '50%',
		transform: 'translate(-50%, -50%)',
	})

	useEffect(() => {
		const updatePopupPosition = () => {
			if (selectedHourContentRef.current && eventPopupRef.current) {
				const hour = popupHour
				const isAm = hour.includes('AM')
				const parentRect =
					selectedHourContentRef.current.getBoundingClientRect()
				const popupRect = eventPopupRef.current.getBoundingClientRect()

				if (isAm === false) {
					setPopupPosition((prev) => ({
						...prev,
						top: 'auto',
						bottom: '100%', 
						transform: 'translate(-50%, 0)', 
					}))
				} else {
					setPopupPosition((prev) => ({
						...prev,
						top: '100%', 
						bottom: 'auto',
						transform: 'translate(-50%, 0)', 
					}))
				}

				setPopupPosition((prev) => ({
					...prev,
					left: '50%',
					right: 'auto',
					transform: 'translate(-50%, 0)',
				}))
			}
		}

		if (showEventOptionsPopUp) {
			updatePopupPosition()
		}

		window.addEventListener('resize', updatePopupPosition)
		return () => {
			window.removeEventListener('resize', updatePopupPosition)
		}
	}, [showEventOptionsPopUp])

	if (!selectedCalendar || Object.keys(selectedCalendarData).length === 0)
		return null

	return (
		<table className={styles.calendarDay} border='1'>
			<thead className={styles.calendarDayHeader}>
				<tr>
					<th className={styles.firstTh}></th>
					<th className={styles.dayMonthContainer}>
						<div className={styles.dayMonthInnerContainerWrapper}>
							<div className={styles.dayMonthInnerContainer}>
								<div className={styles.dayText}>
									{getMonthName(selectedDate.month).slice(0, 3).toUpperCase()}
								</div>
								<div
									className={styles.selectedDayCircle}
								>{`${selectedDate.day}`}</div>
							</div>
						</div>
					</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td className={styles.hourZoneWrapper}>
						<div className={styles.hourZoneInner}>GMT-03</div>
					</td>
					<td style={{ background: `var(--background-secondary)` }}></td>
				</tr>
				<tr>
					<td></td>
					<td></td>
				</tr>
				{hours.map((hour, hourIndex) => {
					const selectedCalendars = [
						selectedCalendar,
						...selectedSecondaryCalendars,
					]
					const currentSharedEvents = userSharedEvents?.filter((e) =>
						e.sharedWith.some((id) => selectedCalendars.includes(id))
					)
					const hasEvent = [
						...selectedCalendarEvents,
						...selectedSecondaryCalendarEvents,
						...currentSharedEvents,
					].filter((event) => {
						const actualSelectedDate = formatSelectedDate()
						const actualHour = hour.split(' ').join('').toLowerCase()
						if (actualSelectedDate === event.date) {
							if (actualHour === event.hour.split(' - ')[0]) {
								return true
							}
						}
						return false
					})
					return (
						<tr key={hourIndex}>
							<td>
								<div className={styles.hourContainer}>
									{hourFormat === '1:00pm' ? hour : convertTo24Hour(hour)}
								</div>
							</td>
							<td
								className={styles.hourContent}
								onClick={() => handleEventClick(hour, hasEvent)}
							>
								{hasEvent.length > 0 &&
									hasEvent.map((event, index) => (
										<div
											onContextMenu={(e) => {
												e.preventDefault()
												e.stopPropagation()
												setEventToEdit(event)
												const [start, end] = event.hour.split(' - ')

												const hourStart =
													start.slice(0, -2) +
													' ' +
													start.slice(-2).toUpperCase()
												const hourEnd =
													end.slice(0, -2) + ' ' + end.slice(-2).toUpperCase()
												setSelectedHour({ start: hourStart, end: hourEnd })
												setSelectedDate({
													day: parseInt(event.date.split('/')[0]),
													month: parseInt(event.date.split('/')[1] - 1),
													year: parseInt(event.date.split('/')[2]),
												})
												dispatch(setModal(<EventEditPopup />))
											}}
											key={index}
											className={styles.selectedHourContent}
											style={{
												background: event.eventColor
													? event.eventColor
													: `var(--color-primary-5)`,
											}}
											ref={selectedHourContentRef}
											onClick={(e) => {
												e.stopPropagation()
												setPopupHour(hour)
												setShowEventOptionsPopUp(event.id)
											}}
										>
											<div>{`${event.title} (${event.type})`}</div>
											<div>{event.hour}</div>
											{showEventOptionsPopUp &&
												hasEvent.length > 0 &&
												showEventOptionsPopUp === event.id && (
													<div
														className={styles.eventPopup}
														ref={eventPopupRef}
														style={{
															left: popupPosition.left,
															right: popupPosition.right,
															bottom: popupPosition.bottom,
															top: popupPosition.top,
															transform: popupPosition.transform,
														}}
													>
														<EventOptionsPopUp event={event} />
													</div>
												)}
										</div>
									))}
								{hasEvent.length === 0 && selectedHour.start === hour && (
									<div
										className={styles.selectedHourContent}
										style={{
											background: `var(--color-primary-5)`,
										}}
									>
										<div>{`(No Title)`}</div>
										<div>{`${selectedHour.start.split(' ').join('').toLowerCase()} - ${selectedHour.end.split(' ').join('').toLowerCase()}`}</div>
									</div>
								)}
							</td>
						</tr>
					)
				})}
			</tbody>
		</table>
	)
}

export default CalendarDay
