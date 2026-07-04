const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const {
  getBooks, getBookById, searchBooks, createBook, updateBook, deleteBook, fetchByISBN
} = require('../controllers/bookController');

const router = express.Router();
router.get('/search', searchBooks);
router.get('/isbn/:isbn', protect, adminOnly, fetchByISBN);
router.get('/', getBooks);
router.get('/:id', getBookById);
router.post('/', protect, adminOnly, createBook);
router.put('/:id', protect, adminOnly, updateBook);
router.delete('/:id', protect, adminOnly, deleteBook);

module.exports = router;
