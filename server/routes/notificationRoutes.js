const express = require('express');
const { protect } = require('../middleware/auth');
const { getNotifications, markAsRead, checkDueDateNotifications } = require('../controllers/notificationController');

const router = express.Router();
router.get('/', protect, getNotifications);
router.put('/read', protect, markAsRead);
router.get('/check-due', protect, checkDueDateNotifications);

module.exports = router;
