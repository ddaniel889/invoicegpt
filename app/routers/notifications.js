const express = require('express');
const router = express.Router();
const { sendTestNotification, getVapidPublicKey } = require('../controllers/notifications');

router.get('/vapidPublicKey', getVapidPublicKey);
router.post('/send-test', sendTestNotification);

module.exports = router; 