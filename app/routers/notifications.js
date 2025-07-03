const express = require('express');
const router = express.Router();
const {authenticateToken} = require("../middlewares/auth/auth");
const {catchedAsync} = require("../utils/err");

const { 
    sendTestNotification, 
    getVapidPublicKey, 
    updateViewNotification, 
    getNotificationsStatusNotViewed,

    updateSubscriptionController,
    deleteSubscriptionController,
    addSubscriptionController

} = require('../controllers/notifications');


router
.post('/send-test', sendTestNotification)
.put('/view-notification',authenticateToken, catchedAsync(updateViewNotification))
.get('/get-notifications-status-viewed',authenticateToken, catchedAsync(getNotificationsStatusNotViewed))

.get('/vapidPublicKey', getVapidPublicKey)
.post("/update-subscription", authenticateToken, updateSubscriptionController)
.post("/delete-subscription", authenticateToken, deleteSubscriptionController)
.post("/addSubscription", authenticateToken, addSubscriptionController)
module.exports = router;
