import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'

import { v4 as uuidv4, v4 } from 'uuid'

import styles from './index.module.css'

import ModalToDoList from './ModalToDoList'
import ModalTicket from './ModalTicket'
import NoneKanban from './NoneKanban'

import Progress from './Progress'

import {
	initialTicket,
	initialTask,
	setKanban,
} from '@src/slices/kanbanSlices'

import { setModal } from '@src/slices/calendarSlices'


import { calculateTimeAgo, calculateTimeUntil } from '../utils.jsx'


// import ModalLink from '../../shared/ModalLink'

import {
	fetchKanban,
	fetchsKanban,
	addKanban,
	deleteKanban,
	updateKanban,
	addKanbanTicket,
	deleteKanbanTicket,
	addKanbanTask,
	deleteKanbanTask,
	updateKanbanTask,
	updateKanbanTicket,
} from '@src/actions/kanban'
import { IoMdSave } from 'react-icons/io'

const Kanban = ({ isShowGPT, barKanban, setBarKanban, creatingKanban }) => {
	const { t } = useTranslation()
	const { kanbanId, taskId } = useParams()

	const navigate = useNavigate()
	const dispatch = useDispatch()

	const { user } = useSelector((state) => state.user)

	const { kanban, kanbans } = useSelector((state) => state.kanban)


	useEffect(() => {
		if (kanbans && kanbanId && kanbanId !== 'undefined' && !taskId) {
			const selectedKanban = kanbans.filter((k) => k?._id === kanbanId)[0]
			console.log('kanbans', kanbans)
			console.log('kanbanId', kanbanId)
			console.log('selectedKanban', selectedKanban)
			handleSelectKanban(selectedKanban)
		}
		if (taskId && kanban && kanbanId) {
			const ticket = kanban.tickets.filter((ticket) =>
				ticket?.tasks.some((task) => task?.id === taskId)
			)[0]
			if (ticket) {
				const task = ticket?.tasks.filter((task) => task?.id === taskId)[0]
				if (task) {
					dispatch(
						setModal({
							component: (
								<ModalTicket
									dataPriority={dataPriority}
									dataStatus={dataStatus}
									ticket={ticket}
									task={task}
								/>
							),
							option: { close: false },
						})
					)
				}
			}
		}
	}, [taskId, kanbanId])
	// }, [taskId, kanbanId, kanban])

	useEffect(() => {
		dispatch(
			fetchsKanban({
				workspaceId: user?.id,
			})
		)
	}, [])

	const handleModalLink = () => {
		// dispatch(setModal(<ModalLink />))
		alert('ModalLink popup calendar componentes')
	}

	const handleSelectKanban = (kanban) => {
		console.log('kanban', kanban)
		dispatch(
			fetchKanban({
				workspaceId: user?.id,
				kanbanId: kanban?._id,
			})
		)
		navigate(`/admin/calendar/kanban/${kanban?._id}`)
	}

	const handleDeleteKanban = (kanban) => {
		dispatch(
			deleteKanban({
				workspaceId: user?.id,
				data: kanban,
			})
		)
	}

	const [waitSaveKanban, setWaitSaveKanban] = useState(false)

	const handleSaveKanban = async () => {
		setWaitSaveKanban(true)

		await dispatch(
			updateKanban({
				workspaceId: user?._id,
				kanban: kanban,
			})
		)
		setWaitSaveKanban(false)
	}

	const [isShowResume, setIsShowResume] = useState(null)
	const [resume, setResume] = useState({
		pendent: 0,
		deny: 0,
		sucess: 0,
	})

	useEffect(() => {
		if (kanban && kanban.tickets) {
			let pendent = 0
			let deny = 0
			let success = 0
			kanban.tickets.map((ticket, index) => {
				ticket.tasks.map((task, index) => {
					if (task) {
						if (
							task.status == 200 ||
							task.status == 201 ||
							task.status == 202
						) {
							pendent++
						} else if (task.status == 203) {
							deny++
						} else if (task.status == 204) {
							success++
						}
					}
				})
			})

			const total = pendent + deny + success

			setResume({
				pendent: parseInt((pendent / total) * 100),
				deny: parseInt((deny / total) * 100),
				success: parseInt((success / total) * 100),
			})

			if (total > 0) {
				setIsShowResume(true)
			} else {
				setIsShowResume(false)
			}
		}
	}, [kanban])

	const inputNewKanban = useRef(null)

	const [stateNewKanban, setStateNewKanban] = useState({
		title: '',
		tickets: [],
		collaborators: [],
	})
	const [isShowNewKanban, setIsShowKanban] = useState(false)

	const handleShowNewKanban = () => {
		setIsShowKanban(true)
		setTimeout(() => {
			inputNewKanban.current.focus()
		}, 0)
	}

	const handleChangeNewKanban = (e) => {
		const { name, value } = e.target

		if (e.key === 'Enter') {
			handleNewKanban()
			return false
		}

		setStateNewKanban((prevState) => ({
			...prevState,
			[name]: value,
		}))
	}

	const handleNewKanban = () => {
		dispatch(
			addKanban({
				workspaceId: user?._id,
				kanbanId: v4(),
				data: stateNewKanban,
			})
		)

		setStateNewKanban((prev) => ({ ...prev, title: '' }))
		setIsShowKanban(false)
	}

	const handleBlurNewKanban = () => {
		setStateNewKanban((prev) => ({ ...prev, title: '' }))
		setIsShowKanban(false)
	}

	const handleAddNewTicket = () => {
		dispatch(
			addKanbanTicket({
				workspaceId: user.id,
				kanbanId: kanban._id,
				ticket: initialTicket,
			})
		)
	}

	const handleDuplyTicket = (ticketId) => {
		const ticketToDuplicate = kanban.tickets.find(
			(ticket) => ticket.id === ticketId
		)

		if (!ticketToDuplicate) {
			console.error(`Ticket with ID ${ticketId} not found.`)
			return
		}

		const duplicatedTicket = {
			...ticketToDuplicate,
			id: uuidv4(),
		}

		const duplicatedTasks = ticketToDuplicate.tasks.map((task) => ({
			...task,
			id: uuidv4(),
		}))

		duplicatedTicket.tasks = duplicatedTasks

		const originalTicketIndex = kanban.tickets.findIndex(
			(ticket) => ticket.id === ticketId
		)

		const insertIndex = originalTicketIndex + 1

		const updatedTickets = [...kanban.tickets]
		updatedTickets.splice(insertIndex, 0, duplicatedTicket)

		const updatedKanban = {
			...kanban,
			tickets: updatedTickets,
		}

		dispatch(setKanban(updatedKanban))
	}

	const handleDeleteTicket = (ticketId) => {

		dispatch(
			deleteKanbanTicket({
				workspaceId: user.id,
				kanbanId: kanban._id,
				ticketId,
			})
		)
	}

	const handleAddNewTask = (ticketId) => {
		dispatch(
			addKanbanTask({
				workspaceId: user.id,
				kanbanId: kanban._id,
				ticketId,
				task: initialTask,
			})
		)
	}

	const handleToDoList = ({ ticket, task }) => {
		dispatch(
			setModal({
				component: <ModalToDoList ticket={ticket} task={task} />,
				option: { close: false },
			})
		)
	}

	const handleEditTask = ({ kanban, ticket, task }) => {

		navigate(`/admin/calendar/kanban/${kanban._id}/${task.id}`)
	}

	const handleDeleteTask = (ticketId, taskId) => {

		dispatch(
			deleteKanbanTask({
				workspaceId: user.id,
				kanbanId: kanban._id,
				ticketId,
				taskId,
			})
		)
	}
	const [originalTitles, setOriginalTitles] = useState([])

	useEffect(() => {
		if (kanban && kanban.tickets && originalTitles.length === 0) {
			setOriginalTitles(kanban.tickets.map((ticket) => ticket.title))
		}
	}, [kanban])


	const debounceTimerTitle = useRef(null)

	const handleChangeTitle = (e, indexTicket) => {
		const updatedTickets = [...kanban.tickets]
		updatedTickets[indexTicket] = {
			...updatedTickets[indexTicket],
			title: e.target.value,
		}

		const updatedKanban = {
			...kanban,
			tickets: updatedTickets,
		}

		dispatch(setKanban(updatedKanban))

		if (debounceTimerTitle.current) {
			clearTimeout(debounceTimerTitle.current)
		}

		debounceTimerTitle.current = setTimeout(() => {
			dispatch(
				updateKanbanTicket({
					workspaceId: user.id,
					kanbanId: kanban._id,
					ticketId: updatedTickets[indexTicket].id,
					updatedTicket: updatedTickets[indexTicket],
				})
			)
		}, 1500)
	}


	const debounceTimer = useRef(null)

	const handleInputTask = (e, indexTicket, indexTask) => {
		const { name, value } = e.target

		const updatedTickets = [...kanban.tickets]
		const updatedTasks = [...updatedTickets[indexTicket].tasks]

		updatedTasks[indexTask] = {
			...updatedTasks[indexTask],
			[name]: value,
		}

		updatedTickets[indexTicket] = {
			...updatedTickets[indexTicket],
			tasks: updatedTasks,
		}

		const updatedKanban = {
			...kanban,
			tickets: updatedTickets,
		}

		dispatch(setKanban(updatedKanban))

		if (debounceTimer.current) {
			clearTimeout(debounceTimer.current)
		}

		debounceTimer.current = setTimeout(() => {
			dispatch(
				updateKanbanTicket({
					workspaceId: user.id,
					kanbanId: kanban._id,
					ticketId: updatedTickets[indexTicket].id,
					updatedTicket: updatedTickets[indexTicket],
				})
			)
		}, 1500)
	}

	const [isShowColor, setIsShowColor] = useState(false)
	const handleMouseEnter = () => {}

	const [draggedTask, setDraggedTask] = useState(null)

	const [draggedItem, setDraggedItem] = useState(null)

	const handleDragStart = (e, ticket) => {
		setDraggedItem(ticket)
	}

	const handleDragOver = (e) => {
		e.preventDefault()
	}

	const handleDragStartTask = (e, task, ticket) => {
		setDraggedTask(task)
		setDraggedItem(ticket)
	}

	const handleDrop = (e, targetTicket) => {
		setDraggedTask(null)

		if (draggedTask) {
			const updatedTickets = [...kanban.tickets]

			const targetTicketIndex = updatedTickets.findIndex(
				(ticket) => ticket.id === targetTicket.id
			)
			if (targetTicketIndex === -1) return

			if (draggedItem.id === targetTicket.id) {
				return
			}

			const updatedTargetTasks = [
				...updatedTickets[targetTicketIndex].tasks,
				draggedTask,
			]

			updatedTickets[targetTicketIndex] = {
				...updatedTickets[targetTicketIndex],
				tasks: updatedTargetTasks,
			}

			const draggedTicketIndex = updatedTickets.findIndex(
				(ticket) => ticket.id === draggedItem.id
			)
			const updatedDraggedTasks = updatedTickets[
				draggedTicketIndex
			].tasks.filter((task) => task.id !== draggedTask.id)

			updatedTickets[draggedTicketIndex] = {
				...updatedTickets[draggedTicketIndex],
				tasks: updatedDraggedTasks,
			}

			dispatch(
				setKanban({
					...kanban,
					tickets: updatedTickets,
				})
			)
		} else if (draggedItem) {
			const updatedTickets = [...kanban.tickets]
			const draggedIndex = updatedTickets.findIndex(
				(ticket) => ticket.id === draggedItem.id
			)
			const targetIndex = updatedTickets.findIndex(
				(ticket) => ticket.id === targetTicket.id
			)

			if (draggedIndex !== -1 && targetIndex !== -1) {
				const draggedTicket = updatedTickets[draggedIndex]
				updatedTickets.splice(draggedIndex, 1)
				updatedTickets.splice(targetIndex, 0, draggedTicket)

				dispatch(
					setKanban({
						...kanban,
						tickets: updatedTickets,
					})
				)
			}
		}

		setDraggedItem(null)
	}

	const handleDropTask = (e, targetTicket, targetTask) => {
		e.preventDefault()

		if (!draggedTask || !draggedItem) return

		const updatedTickets = kanban.tickets.map((ticket) => ({
			...ticket,
			tasks: [...ticket.tasks],
		}))

		const targetTicketIndex = updatedTickets.findIndex(
			(ticket) => ticket.id === targetTicket.id
		)
		const draggedTicketIndex = updatedTickets.findIndex(
			(ticket) => ticket.id === draggedItem.id
		)

		if (draggedTicketIndex === -1 || targetTicketIndex === -1) return

		const draggedIndex = updatedTickets[draggedTicketIndex].tasks.findIndex(
			(task) => task.id === draggedTask.id
		)
		const targetIndex = updatedTickets[targetTicketIndex].tasks.findIndex(
			(task) => task.id === targetTask.id
		)

		const movedTask = updatedTickets[draggedTicketIndex].tasks[draggedIndex]

		updatedTickets[draggedTicketIndex].tasks.splice(draggedIndex, 1)

		const adjustedTargetIndex =
			draggedIndex < targetIndex ? targetIndex + 1 : targetIndex

		updatedTickets[targetTicketIndex].tasks.splice(
			adjustedTargetIndex,
			0,
			movedTask
		)

		dispatch(
			setKanban({
				...kanban,
				tickets: updatedTickets,
			})
		)
	}

	const [selectedPriority, setSelectedPriority] = useState({})
	const [selectedStatus, setSelectedStatus] = useState({})

	const dataPriority = [
		{
			text: 'Crítico',
			value: 100,
		},
		{
			text: 'Alto',
			value: 101,
		},
		{
			text: 'Medio',
			value: 102,
		},
		{
			text: 'Bajo',
			value: 103,
		},
	]

	const dataStatus = [
		{
			text: 'Pendiente',
			value: 200,
		},
		{
			text: 'En proceso',
			value: 201,
		},
		{
			text: 'En pausa',
			value: 202,
		},
		{
			text: 'Revisar',
			value: 203,
		},
		{
			text: 'Terminado',
			value: 204,
		},
	]

	useEffect(() => {
		if (selectedPriority.value && selectedPriority.indexTicket > -1) {
			const value = selectedPriority.value

			const updatedTickets = [...kanban.tickets]
			const updatedTasks = [
				...updatedTickets[selectedPriority.indexTicket].tasks,
			]

			updatedTasks[selectedPriority.indexTask] = {
				...updatedTasks[selectedPriority.indexTask],
				priority: value,
			}

			updatedTickets[selectedPriority.indexTicket] = {
				...updatedTickets[selectedPriority.indexTicket],
				tasks: updatedTasks,
			}

			const updatedKanban = {
				...kanban,
				tickets: updatedTickets,
			}

			dispatch(setKanban(updatedKanban))
		}
	}, [selectedPriority])

	useEffect(() => {
		if (selectedStatus.value && selectedStatus.indexTicket > -1) {
			const value = selectedStatus.value

			const updatedTickets = [...kanban.tickets]
			const updatedTasks = [...updatedTickets[selectedStatus.indexTicket].tasks]

			updatedTasks[selectedStatus.indexTask] = {
				...updatedTasks[selectedStatus.indexTask],
				status: value,
			}

			updatedTickets[selectedStatus.indexTicket] = {
				...updatedTickets[selectedStatus.indexTicket],
				tasks: updatedTasks,
			}

			const updatedKanban = {
				...kanban,
				tickets: updatedTickets,
			}

			dispatch(setKanban(updatedKanban))
		}
	}, [selectedStatus])

	const textAreaRefs = useRef([])

	const adjustHeight = (index) => {
		const textArea = textAreaRefs.current[index]
		if (textArea) {
			textArea.style.height = 'auto'
			textArea.style.height = textArea.scrollHeight + 'px'
		}
	}

	const restoreHeight = (index) => {
		const textArea = textAreaRefs.current[index]
		if (textArea) {
			textArea.style.height = '56px'
		}
	}


	if (creatingKanban) {
		return <NoneKanban />
	}

	return (
		<div className={styles.containerKanban}>

			{kanban ? (
				<ul
					className={`${styles.listTickets} ${!isShowResume ? styles.height : ''} ${isShowGPT ? styles.showGPT : ''}`}
				>
					{kanban.tickets.map((ticket, indexTicket) => (
						<li
							key={indexTicket}
							draggable
							onDragStart={(e) => handleDragStart(e, ticket)}
							onDragOver={(e) => handleDragOver(e)}
							onDrop={(e) => handleDrop(e, ticket)}
						>
							<div className={styles.headerTicket}>
								<input
									type=''
									placeholder={'Escribe el titulo'}
									spellCheck={false}
									value={ticket?.title}
									onChange={(e) => handleChangeTitle(e, indexTicket)}
								/>
						
							</div>
							<div className={styles.buttonTicket}>
								<button onClick={() => handleDuplyTicket(ticket.id)}>
									Duplicar
								</button>
								<button onClick={() => handleDeleteTicket(ticket.id)}>
									Eliminar
								</button>
							</div>
							{ticket.tasks.map((task, indexTask) => {
								return (
									<div
										key={indexTask}
										className={styles.ticket}
										draggable
										onDragStart={(e) => handleDragStartTask(e, task, ticket)}
										onDragOver={(e) => handleDragOver(e)}
										onDrop={(e) => handleDropTask(e, ticket, task)}
									>
										<div
											className={styles.color}
											onMouseEnter={() => handleMouseEnter()}
										>
											{task.color}
											<ul className={styles.modalColor}>
												<li />
												<li />
												<li />
												<li />
												<li />
											</ul>
										</div>
										<div className={styles.content}>
											<div className={styles.top}>
												<b className={styles.title}>{task?.title}</b>
												<div className={styles.time}>
													<div className={styles.updatedAt}>
														{/* {calculateTimeAgo(task.updatedAt)} */}
													</div>
												</div>
											</div>
											<div className={styles.topHover}>
												<button
													onClick={() => handleToDoList({ ticket, task })}
												>
													ToDoList
												</button>
												<button
													onClick={() =>
														handleEditTask({ kanban, ticket, task })
													}
												>
													Editar
												</button>
												<button
													className={styles.delete}
													onClick={() => handleDeleteTask(ticket.id, task.id)}
												>
													Eliminar
												</button>
											</div>

											<div className={styles.description}>
												<textarea
													ref={(el) => (textAreaRefs.current[task.id] = el)}
													type='text'
													name='description'
													placeholder={'Insertar descripción'}
													value={task?.description}
													spellCheck={false}
													onBlur={() => restoreHeight(task.id)}
													onFocus={() => adjustHeight(task.id)}
													onChange={(e) => {
														handleInputTask(e, indexTicket, indexTask)
														adjustHeight(task.id)
													}}
												/>
											</div>
											<div className={styles.progress}>
												<div className={`${styles.status} ${styles.select}`}>
													<SearchList
														selected={{ value: task?.priority }}
														setSelected={setSelectedPriority}
														placeholder='Prioridad'
														name='priority'
														data={dataPriority}
														styles={styles}
														indexTicket={indexTicket}
														indexTask={indexTask}
													/>
												</div>
												<div className={`${styles.priority} ${styles.select}`}>
													<SearchList
														selected={{ value: task?.status }}
														setSelected={setSelectedStatus}
														placeholder='Estado'
														name='status'
														data={dataStatus}
														styles={styles}
														indexTicket={indexTicket}
														indexTask={indexTask}
													/>
												</div>
											</div>
											<div className={styles.bottom}>
												<div className={styles.taskDo}>
													{task.list?.length > 0 ? (
														<div>
															{/* prettier-ignore */}
															<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"> <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 4h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3m0 3h6m-3 5h3m-6 0h.01M12 16h3m-6 0h.01M10 3v4h4V3h-4Z" /> </svg>
															{`${task.list.filter((l) => l.status === 101).length}/ ${task.list.length}`}
														</div>
													) : (
														<div>
															{/* prettier-ignore */}
															<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"> <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 4h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3m0 3h6m-5-4v4h4V3h-4Z" /> </svg>
														</div>
													)}
												</div>
												{task.date && (
													<div
														className={styles.timeAgo}
														onClick={() =>
															handleEditTask({ kanban, ticket, task })
														}
													>
														{calculateTimeUntil(task.date) ? (
															""
															// <span>{calculateTimeUntil(task.date)}</span>
														) : (
															<span>Ya ha pasado la fecha</span>
														)}
													</div>
												)}

												<div className={styles.by}>
													<div>{task.createdBy}</div>
													<div>{task.updatedBy}</div>
												</div>
												<div className={styles.collaborator}>
													{JSON.stringify(task.collaborator)}
													<div>{'A'}</div>
												</div>
											</div>
										</div>
									</div>
								)
							})}
							<button
								className={styles.buttonAddTask}
								onClick={() => handleAddNewTask(ticket.id)}
							>
								Crear uno nuevo
							</button>
						</li>
					))}
					<li style={{ width: 200 }}>
						<div
							className={styles.buttonAddTicket}
							onClick={() => handleAddNewTicket()}
						>
							<span>Crear un ticket</span>
							<div>
								<p>Añade un color y una fecha para añdir este ticket.</p>
								<div>
									Nuevo ticket
									<button>Nuevo</button>
								</div>
							</div>
						</div>
					</li>
				</ul>
			) : (
				<NoneKanban />
			)}
			{isShowResume && (
				<div>
					<Progress resume={resume} />
				</div>
			)}
		</div>
	)
}

export default Kanban

export const SearchList = ({
	selected,
	setSelected,
	placeholder,
	data,
	styles,
	indexTicket,
	indexTask,
}) => {
	const dispatch = useDispatch()

	const [isShow, setIsShow] = useState(false)

	const [filter, setFilter] = useState('')
	const [selectedItem, setSelectedItem] = useState(null)
	const [results, setResults] = useState([])

	useEffect(() => {
		const filteredResults = data
			.map((item) => {
				if (typeof item === 'string') {
					return { title: item }
				} else {
					return item
				}
			})
			.filter((item) => {
				return item.text.toLowerCase().includes(filter.toLowerCase())
			})

		setResults(filteredResults)
	}, [filter, data])

	useEffect(() => {
		if (selected.value) {
			const item = data.filter((d) => d.value == selected.value)

			if (item.length > 0) {
				setSelectedItem(item[0])
			}
		}
	}, [selected])

	const handleSelect = (item) => {
		setSelectedItem(item)
		setFilter('')
		setResults([])
		setSelected({
			...item,
			indexTicket,
			indexTask,
		})
	}

	const handleInputChange = (e) => {
		setSelectedItem(null)
		setFilter(e.target.value)
	}

	return (
		<div className={styles.boxSearch}>
			<div className={`${styles.dot} ${styles['_' + selectedItem?.value]}`} />
			<input
				type='text'
				spellCheck={false}
				placeholder={placeholder}
				value={selectedItem !== null ? selectedItem.text : filter}
				onChange={handleInputChange}
				onFocus={() => setIsShow(true)}
				onBlur={() => setTimeout(() => setIsShow(false), 100)}
			/>
			{isShow && results.length > 0 && (
				<ul style={{ zIndex: 100000 }}>
					{results.map((result, index) => (
						<li key={index} onClick={() => handleSelect(result)}>
							<div className={`${styles.dot} ${styles['_' + result.value]}`} />
							{result.text}
						</li>
					))}
				</ul>
			)}
			{results.length == 0 && (
				<div className={styles.notFound}>
					{/* prettier-ignore */}
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"> <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M18.796 4H5.204a1 1 0 0 0-.753 1.659l5.302 6.058a1 1 0 0 1 .247.659v4.874a.5.5 0 0 0 .2.4l3 2.25a.5.5 0 0 0 .8-.4v-7.124a1 1 0 0 1 .247-.659l5.302-6.059c.566-.646.106-1.658-.753-1.658Z" /> </svg>
					<p>No hay resultados</p>
				</div>
			)}
		</div>
	)
}
