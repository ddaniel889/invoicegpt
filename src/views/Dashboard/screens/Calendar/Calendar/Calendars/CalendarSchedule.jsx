import React, { useContext } from 'react'
import styles from '../index.module.css'
import { CalendarContext } from '../../CalendarContext'
import { useSelector, useDispatch } from 'react-redux'
import { useDrop, DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { updateEvent } from '@src/actions/calendar'
import SingleEventCard from '../components/SingleEventCard'
import { getAdjacentDay } from '../utils'

const CalendarSchedule = () => {
	const dispatch = useDispatch()
	const { groupEventsByDate } = useContext(CalendarContext)
	const { selectedCalendarEvents, selectedSecondaryCalendarEvents } =
		useSelector((state) => state.calendar)

	const formatDate = (dateString) => {
		let [day, month, year] = dateString.split('/')

		day = day.length === 1 ? `0${day}` : day
		month = month.length === 1 ? `0${month}` : month

		return `${day}/${month}/${year}`
	}

	const handleTopDrop = (event) => {
		const updatedEventData = {
			...event,
			date: getAdjacentDay(event.date, 'prev'),
		}
		dispatch(
			updateEvent({
				eventId: event.id,
				eventData: updatedEventData,
			})
		)
	}

	const handleBottomDrop = (event) => {
		const updatedEventData = {
			...event,
			date: getAdjacentDay(event.date, 'next'),
		}
		dispatch(
			updateEvent({
				eventId: event.id,
				eventData: updatedEventData,
			})
		)
	}

	const [, topDropRef] = useDrop({
		accept: 'event',
		drop: (item) => {
			handleTopDrop(item.event)
		},
	})

	const [, bottomDropRef] = useDrop({
		accept: 'event',
		drop: (item) => {
			handleBottomDrop(item.event)
		},
	})

	const groupedEvents = groupEventsByDate([
		...selectedCalendarEvents,
		...selectedSecondaryCalendarEvents,
	])

	const EventCard = ({ date, events }) => {
		const dispatch = useDispatch()
		const formattedDate = formatDate(date)

		const [, dropRef] = useDrop({
			accept: 'event',
			drop: (item) => {
				const updatedEventData = {
					...item.event,
					date: formattedDate,
				}
				dispatch(
					updateEvent({
						eventId: item.event.id,
						eventData: updatedEventData,
					})
				)
			},
		})

		return (
			<div style={{ width: '100%' }} ref={dropRef}>
				<SingleEventCard date={date} events={events} />
			</div>
		)
	}

	return (
		<DndProvider backend={HTML5Backend}>
			<div className={styles.scheduleWrapper}>
				<div
					ref={topDropRef}
					className={styles.topDropContainer}
					style={{ height: '50px' }}
				></div>
				<div className={styles.scheduleEventsContainer}>
					{Object.keys(groupedEvents)
						.sort((a, b) => {
							const [dayA, monthA, yearA] = a.split('/').map(Number)
							const [dayB, monthB, yearB] = b.split('/').map(Number)

							const dateA = new Date(yearA, monthA - 1, dayA)
							const dateB = new Date(yearB, monthB - 1, dayB)

							return dateA - dateB
						})
						.map((date, index) => {
							return <EventCard date={date} events={groupedEvents[date]} />
						})}
				</div>
			</div>
			<div
				ref={bottomDropRef}
				className={styles.bottomDropContainer}
				style={{ height: '50px' }}
			></div>
		</DndProvider>
	)
}

export default CalendarSchedule
