const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const { getAdminDashboard, getStudentDashboard } = require('../controllers/dashboardController');

const router = express.Router();
router.get('/admin', protect, adminOnly, getAdminDashboard);
router.get('/student', protect, getStudentDashboard);

module.exports = router;
