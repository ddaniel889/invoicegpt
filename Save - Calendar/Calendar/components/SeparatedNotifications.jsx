import React, { useEffect, useRef } from 'react'
import {
	deleteAllNotifications,
	deleteNotification,
} from '../../../actions/notifications'
import styles from './SeparatedNotifications.module.css'
import { useDispatch } from 'react-redux'
import {
	acceptFriendRequest,
	cancelFriendRequest,
} from '../../../actions/friends'
import {
	IoMdCheckmarkCircleOutline,
	IoMdCloseCircleOutline,
} from 'react-icons/io'
import { useSelector } from 'react-redux'

const SeparatedNotifications = ({ onClose }) => {
	const dispatch = useDispatch()
	const { user } = useSelector((state) => state.user)
	const { userNotifications } = useSelector((state) => state.notifications)
	const notifRef = useRef(null)

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (notifRef.current && !notifRef.current.contains(event.target)) {
				onClose()
			}
		}

		document.addEventListener('mousedown', handleClickOutside)

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	return (
		<div ref={notifRef} className={styles.notificationsContainer}>
			<div className={styles.header}>
				<b>Notificaciones</b>
				<div className={styles.buttons}>
					<button>
						<svg fill='none' viewBox='0 0 24 24'>
							<path
								stroke='currentColor'
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth='2'
								d='M12 5.464V3.099m0 2.365a5.338 5.338 0 0 1 5.133 5.368v1.8c0 2.386 1.867 2.982 1.867 4.175C19 17.4 19 18 18.462 18H5.538C5 18 5 17.4 5 16.807c0-1.193 1.867-1.789 1.867-4.175v-1.8A5.338 5.338 0 0 1 12 5.464ZM6 5 5 4M4 9H3m15-4 1-1m1 5h1M8.54 18a3.48 3.48 0 0 0 6.92 0H8.54Z'
							/>
						</svg>
					</button>
					<button
						onClick={() => {
							console.log('deleting all notifications')
							dispatch(
								deleteAllNotifications({
									userId: user.id,
								})
							)
						}}
					>
						Borrar todo
					</button>
				</div>
			</div>
			<div className={styles.notification}>
				<svg fill='none' viewBox='0 0 24 24'>
					<path
						stroke='currentColor'
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth='2'
						d='M9.5 11.5 11 13l4-3.5M12 20a16.405 16.405 0 0 1-5.092-5.804A16.694 16.694 0 0 1 5 6.666L12 4l7 2.667a16.695 16.695 0 0 1-1.908 7.529A16.406 16.406 0 0 1 12 20Z'
					/>
				</svg>
				Seguridad de windows
			</div>
			<div className={styles.notificationsWrapper}>
				<div className={styles.dayContainer}>
					Viernes
					<div
						style={{
							transform: false ? 'rotate(180deg)' : 'rotate(0deg)',
							transition: 'transform 0.2s ease-in-out',
						}}
						className={styles.dayArrow}
					/>
				</div>
				{userNotifications
					.filter((not) => not.type === 'friendRequest')
					.map((notif, i) => {
						return (
							<div className={styles.notificationContainer}>
								{notif.message}
								{!notif.message.includes('aceptó') && (
									<div className={styles.buttonsContainer}>
										<IoMdCheckmarkCircleOutline
											onClick={() => {
												console.log('accepting friend request')
												dispatch(
													acceptFriendRequest({
														userId: user.id,
														requestId: notif.requestId,
													})
												)
												dispatch(
													deleteNotification({ notificationId: notif.id })
												)
											}}
											style={{ cursor: 'pointer' }}
											size={18}
											color={'#28a745'}
										/>
										<IoMdCloseCircleOutline
											onClick={() => {
												console.log('denying friend request')
												dispatch(
													cancelFriendRequest({
														userId: user.id,
														requestId: notif.requestId,
													})
												)
											}}
											style={{ cursor: 'pointer' }}
											size={18}
											color={'#ff4d4d'}
										/>
									</div>
								)}
							</div>
						)
					})}
			</div>
		</div>
	)
}

export default SeparatedNotifications
