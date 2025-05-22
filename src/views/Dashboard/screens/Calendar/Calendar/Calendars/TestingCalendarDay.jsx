import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { CalendarContext } from '../../../components/CalendarContext'
import { generateDayHours, getCurrentDay } from '../utils'
import { useDrag, useDrop, DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import styles from './CalendarDay.module.css'
import { updateEvent } from '../../../actions/calendar'

const ITEM_TYPE = 'EVENT'

const CalendarDay = () => {
	const dispatch = useDispatch()
	const selectedHourContentRef = useRef(null)
	const {
		selectedCalendarEvents,
		selectedCalendarData,
		selectedSecondaryCalendarEvents,
		selectedSecondaryCalendars,
		userSharedEvents,
		userInvitations,
		selectedCalendar,
		userWorkShifts,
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
		getReminderHour,
		isTimeInRange,
		convertTimeToTimezone,
		handleEvent,
	} = useContext(CalendarContext)

	const [popupHour, setPopupHour] = useState()
	const hours = generateDayHours(
		6,
		'fullDay',
		selectedCalendarData?.eventsDuration
	)

	useEffect(() => {
		console.log('=======userWorkShifts========', userWorkShifts)
		console.log('selectedDate', selectedDate)
	}, [userWorkShifts])

	const handleCellClick = (day, hour) => {
		setSelectedHour({ start: hour, end: getEventFinishHour(hour) })
		setTimeout(() => {
			handleEvent()
		}, 200)
	}

	const EventItem = ({ event, hour, floating }) => {
		// Drag source setup
		const [{ isDragging }, drag] = useDrag({
			type: ITEM_TYPE,
			item: { event },
			collect: (monitor) => ({
				isDragging: monitor.isDragging(),
			}),
		})

		const opacity = isDragging ? 0.4 : 1

		return (
			<div
				ref={drag}
				className={
					floating ? styles.floatingHourContent : styles.selectedHourContent
				}
				style={{
					background: event.eventColor
						? event.eventColor
						: `var(--color-primary-5)`,
					opacity,
				}}
				onClick={(e) => {
					e.stopPropagation()
					setPopupHour(hour)
					setShowEventOptionsPopUp(event.id)
				}}
			>
				<div>{`${event.title} (${event.type})`}</div>
				<div>{event.hour}</div>
			</div>
		)
	}

	const HourContainer = ({ hour, children }) => {
		const [, drop] = useDrop({
			accept: ITEM_TYPE,
			drop: (item) => {
				const eventData = {
					...item.event,
					hour: `${hour.split(' ').join('').toLowerCase()} - ${getEventFinishHour(hour).split(' ').join('').toLowerCase()}`, // Update the hour for the dropped event
				}
				dispatch(updateEvent({ eventId: item.event.id, eventData }))
			},
		})

		return (
			<td
				ref={drop}
				className={styles.hourContent}
				onClick={() => handleCellClick(getCurrentDay(), hour)}
			>
				{children}
			</td>
		)
	}

	const calendarDayRef = useRef(null)
	const [timezonePosition, setTimezonePosition] = useState({ top: 0, left: 0 })

	useEffect(() => {
		const calendarDay = calendarDayRef.current

		if (calendarDay) {
			const rect = calendarDay.getBoundingClientRect()
			setTimezonePosition({
				top: rect.top,
				left: rect.left,
			})
		}
	}, [])

	useEffect(() => {
		console.log('selectedCalendarData', selectedCalendarData)
	}, [])

	const [events, setEvents] = useState([])

	const filteredUserInvitations = useMemo(() => {
		return userInvitations.filter((inv) => {
			if (selectedCalendarData.showDeniedEvents) {
				return true
			} else {
				return inv.response !== 'denied' && inv.response !== 'pending'
			}
		})
	}, [userInvitations])

	const secondaryCalendarsEvents = useMemo(() => {
		return selectedSecondaryCalendarEvents?.length > 0
			? [...selectedSecondaryCalendarEvents]
			: []
	}, [selectedSecondaryCalendarEvents])

	useEffect(() => {
		const combinedEvents = [
			...filteredUserInvitations,
			...selectedCalendarEvents,
			...secondaryCalendarsEvents,
		].map((ev) => {
			const evTimezone =
				ev.timeZone === '(GMT+01:00)'
					? '(GMT+01:00) España - Madrid'
					: ev.timeZone
			const calTimezone =
				selectedCalendarData.timezone === '(GMT+01:00)'
					? '(GMT+01:00) España - Madrid'
					: selectedCalendarData.timezone

			if (evTimezone === calTimezone) {
				return ev
			} else {
				const [start, end] = ev.hour.split(' - ')
				const newStartHour = convertTimeToTimezone(
					start,
					evTimezone,
					calTimezone
				)
				const newEndHour = convertTimeToTimezone(end, evTimezone, calTimezone)
				return { ...ev, hour: `${newStartHour} - ${newEndHour}` }
			}
		})
		// console.log('setting events to', combinedEvents)
		setEvents(combinedEvents)
	}, [
		filteredUserInvitations,
		selectedCalendarEvents,
		secondaryCalendarsEvents,
	])

	if (!selectedCalendar || Object.keys(selectedCalendarData).length === 0)
		return null

	return (
		<DndProvider backend={HTML5Backend}>
			<table ref={calendarDayRef} className={styles.calendarDay} border='1'>
				<div
					className={styles.leftTimezone}
					style={{
						top: `${timezonePosition.top}px`,
						left: `${timezonePosition.left}px`,
						position: 'fixed',
					}}
				>
					{selectedCalendarData.timezone
						? selectedCalendarData.timezone.match(/\(([^)]+)\)/)[1]
						: 'GMT+01:00'}
				</div>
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
					{hours.map((hour, hourIndex) => {
						const hasEvent = events.filter((event) => {
							const actualSelectedDate = formatSelectedDate()
							// console.log('actualSelectedDate', actualSelectedDate)
							const actualHour = hour.split(' ').join('').toLowerCase()
							// console.log('actualHour', actualHour)
							const followingHour = getReminderHour(
								actualHour,
								selectedCalendarData.eventsDuration || 30,
								true
							)
							// console.log('followingHour', followingHour)
							const eventHour = event.hour.split(' - ')[0]

							const fallsInRange = isTimeInRange(
								actualHour,
								followingHour,
								eventHour
							)

							const isOnRange = fallsInRange && eventHour !== followingHour
							// console.log('fallsInRange', fallsInRange)
							if (
								actualSelectedDate === event.date &&
								fallsInRange &&
								actualHour !== eventHour &&
								eventHour !== followingHour
							) {
								console.log('FALLS IN RANGE', event)
								return true
							}
							return (
								actualSelectedDate === event.date && actualHour === eventHour
							)
						})

						const isFloating = events.filter((event) => {
							const actualSelectedDate = formatSelectedDate()
							// console.log('actualSelectedDate', actualSelectedDate)
							const actualHour = hour.split(' ').join('').toLowerCase()
							// console.log('actualHour', actualHour)
							const followingHour = getReminderHour(
								actualHour,
								selectedCalendarData.eventsDuration || 30,
								true
							)
							// console.log('followingHour', followingHour)
							const eventHour = event.hour.split(' - ')[0]

							const fallsInRange = isTimeInRange(
								actualHour,
								followingHour,
								eventHour
							)

							const isOnRange = fallsInRange && eventHour !== followingHour
							// console.log('fallsInRange', fallsInRange)
							if (
								actualSelectedDate === event.date &&
								fallsInRange &&
								actualHour !== eventHour &&
								eventHour !== followingHour
							) {
								console.log('FALLS IN RANGE', event)
								return true
							} else {
								return false
							}
						})

						return (
							<tr
								style={{ marginTop: hourIndex === 0 && '5px' }}
								key={hourIndex}
							>
								<td>
									<div className={styles.hourContainer}>
										{hourFormat === '1:00pm' ? hour : convertTo24Hour(hour)}
									</div>
								</td>
								<HourContainer hour={hour}>
									{hasEvent.length > 0 &&
										hasEvent.map((event, index) => {
											if (event.invited) {
												return (
													<div
														key={index}
														className={styles.selectedHourContent}
														style={{
															background:
																event.response === 'denied'
																	? `var(--text-color)`
																	: 'linear-gradient(90deg, #ff7e5f, #feb47b, #ffcc33, #6a82fb, #fc5c7d)',
															opacity: 1,
														}}
														onClick={(e) => {
															e.stopPropagation()
															setPopupHour(hour)
															setShowEventOptionsPopUp(event.id)
														}}
													>
														<div>{`${event.title} (${event.type}) (INVITACION ${event.response === 'denied' ? 'RECHAZADA' : 'ACEPTADA'}) `}</div>
														<div>{event.hour}</div>
													</div>
												)
											} else if (isFloating.some((f) => f.id === event.id)) {
												return (
													<EventItem
														key={index}
														event={event}
														hour={hour}
														floating={true}
													/>
												)
											} else {
												return (
													<EventItem key={index} event={event} hour={hour} />
												)
											}
										})}
									{hasEvent.length === 0 && selectedHour.start === hour && (
										<div
											className={styles.selectedHourContent}
											style={{ background: `var(--color-primary-5)` }}
										>
											<div>{`(No Title)`}</div>
											<div>{`${selectedHour.start.split(' ').join('').toLowerCase()} - ${selectedHour.end
												.split(' ')
												.join('')
												.toLowerCase()}`}</div>
										</div>
									)}
								</HourContainer>
							</tr>
						)
					})}
				</tbody>
			</table>
		</DndProvider>
	)
}

export default CalendarDay
