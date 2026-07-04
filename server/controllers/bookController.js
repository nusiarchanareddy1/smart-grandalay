const Book = require('../models/Book');
const fetchBookByISBN = require('../utils/googleBooks');

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json({ success: true, count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.searchBooks = async (req, res) => {
  try {
    const { q, category, author } = req.query;
    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { isbn: { $regex: q, $options: 'i' } }
      ];
    }
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (author) filter.author = { $regex: author, $options: 'i' };
    const books = await Book.find(filter).sort({ title: 1 });
    res.json({ success: true, count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.fetchByISBN = async (req, res) => {
  try {
    const data = await fetchBookByISBN(req.params.isbn);
    if (!data) {
      return res.status(404).json({ success: false, message: 'Book not found for this ISBN' });
    }
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createBook = async (req, res) => {
  try {
    const { title, author, isbn, publisher, category, description, quantity, coverImage, publishedDate } = req.body;
    if (!title || !author || !isbn || !quantity) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }
    const exists = await Book.findOne({ isbn });
    if (exists) return res.status(400).json({ success: false, message: 'ISBN already exists' });

    const book = await Book.create({
      title, author, isbn, publisher, category, description,
      quantity, availableCopies: quantity, coverImage, publishedDate
    });
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });

    const issued = book.quantity - book.availableCopies;
    const newQty = req.body.quantity ?? book.quantity;
    if (newQty < issued) {
      return res.status(400).json({ success: false, message: 'Quantity cannot be less than issued copies' });
    }

    const fields = ['title', 'author', 'isbn', 'publisher', 'category', 'description', 'coverImage', 'publishedDate'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) book[field] = req.body[field];
    });
    book.quantity = newQty;
    book.availableCopies = newQty - issued;
    await book.save();
    res.json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    if (book.availableCopies < book.quantity) {
      return res.status(400).json({ success: false, message: 'Cannot delete book with active borrows' });
    }
    await book.deleteOne();
    res.json({ success: true, message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
