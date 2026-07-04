const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  isbn: { type: String, required: true, unique: true },
  publisher: { type: String, default: '' },
  category: { type: String, default: 'General' },
  description: { type: String, default: '' },
  quantity: { type: Number, required: true, min: 1 },
  availableCopies: { type: Number, required: true, min: 0 },
  coverImage: { type: String, default: '' },
  publishedDate: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Book', bookSchema);
