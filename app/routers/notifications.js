const express = require('express');
const router = express.Router();
const { sendTestNotification, getVapidPublicKey, updateViewNotification, getNotificationsStatusNotViewed} = require('../controllers/notifications');
const {authenticateToken} = require("../middlewares/auth/auth");
const {catchedAsync} = require("../utils/err");

router.get('/vapidPublicKey', getVapidPublicKey);
router.post('/send-test', sendTestNotification);
router.put('/view-notification',authenticateToken, catchedAsync(updateViewNotification));
router.get('/get-notifications-status-viewed',authenticateToken, catchedAsync(getNotificationsStatusNotViewed));


module.exports = router;
