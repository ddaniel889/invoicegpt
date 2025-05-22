const { Router } = require('express')
const calendarRouter = Router()
const {
	deleteEventController,
	getCalendarEventsController,
	createEventController,
	deleteCalendarController,
	getUserCalendarsController,
	createCalendarController,
	checkForCalendarDBController,
	getAllUserPendingInvitationsController,
	getEventDataByJoinIdController,
	acceptInvitationController,
	cancelInvitationController,
	updateCalendarController,
	getCalendarByShareIdController,
	sendInvitationEmailController,
	createSharedEventController,
	getUserSharedEventsController,
	updateEventController,
	getAcceptedInvitationsEventsController,
	getUserWorkShiftsController,
	addUserWorkShiftController,
	addTaskToWorkShiftController,
	removeTaskFromWorkShiftController,
	updateWorkShiftActivityController,
} = require('../controllers/calendar')

calendarRouter.post('/createCalendar', createCalendarController)
calendarRouter.post('/getUserCalendars', getUserCalendarsController)
calendarRouter.post('/deleteCalendar', deleteCalendarController)
calendarRouter.post('/updateCalendar', updateCalendarController)
calendarRouter.post('/createEvent', createEventController)
calendarRouter.post('/updateEvent', updateEventController)
calendarRouter.post('/createSharedEvent', createSharedEventController)
calendarRouter.post('/getCalendarEvents', getCalendarEventsController)
calendarRouter.post('/getUserSharedEvents', getUserSharedEventsController)
calendarRouter.post('/deleteEvent', deleteEventController)
calendarRouter.post('/checkForCalendarDB', checkForCalendarDBController)
calendarRouter.post(
	'/getAllUserPendingInvitations',
	getAllUserPendingInvitationsController
)
calendarRouter.post('/getEventDataByJoinId', getEventDataByJoinIdController)
calendarRouter.post('/getCalendarByShareId', getCalendarByShareIdController)
calendarRouter.post('/acceptInvitation', acceptInvitationController)
calendarRouter.post('/cancelInvitation', cancelInvitationController)
calendarRouter.post('/sendInvitationEmail', sendInvitationEmailController)
calendarRouter.post(
	'/getAcceptedInvitations',
	getAcceptedInvitationsEventsController
)
calendarRouter.post('/getUserWorkShifts', getUserWorkShiftsController)
calendarRouter.post('/addUserWorkShift', addUserWorkShiftController)
calendarRouter.post('/addTaskToWorkShift', addTaskToWorkShiftController)
calendarRouter.post(
	'/removeTaskFromWorkShift',
	removeTaskFromWorkShiftController
)
calendarRouter.post(
	'/updateWorkShiftActivity',
	updateWorkShiftActivityController
)
module.exports = calendarRouter
