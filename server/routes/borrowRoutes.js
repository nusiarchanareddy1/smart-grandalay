const express = require('express');
const { protect } = require('../middleware/auth');
const { borrowBook, returnBook, getStudentBooks } = require('../controllers/borrowController');

const router = express.Router();
router.post('/borrow', protect, borrowBook);
router.put('/return', protect, returnBook);
router.get('/student/books', protect, getStudentBooks);

module.exports = router;
