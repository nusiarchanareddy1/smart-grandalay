const Book = require('../models/Book');
const BorrowRecord = require('../models/BorrowRecord');
const Notification = require('../models/Notification');

const BORROW_DAYS = 14;
const FINE_PER_DAY = 5;

const createNotification = async (userId, message) => {
  await Notification.create({ userId, message });
};

exports.borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    if (!bookId) {
      return res.status(400).json({ success: false, message: 'Book ID is required' });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    if (book.availableCopies <= 0) {
      return res.status(400).json({ success: false, message: 'No copies available' });
    }

    const activeBorrow = await BorrowRecord.findOne({
      studentId: req.user._id,
      bookId,
      status: { $in: ['issued', 'overdue'] }
    });
    if (activeBorrow) {
      return res.status(400).json({ success: false, message: 'You already borrowed this book' });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + BORROW_DAYS);

    const record = await BorrowRecord.create({
      studentId: req.user._id,
      bookId,
      dueDate
    });

    book.availableCopies -= 1;
    await book.save();

    await createNotification(
      req.user._id,
      `Book "${book.title}" issued successfully. Due date: ${dueDate.toDateString()}`
    );

    const populated = await BorrowRecord.findById(record._id).populate('bookId');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const { recordId } = req.body;
    if (!recordId) {
      return res.status(400).json({ success: false, message: 'Record ID is required' });
    }

    const record = await BorrowRecord.findById(recordId).populate('bookId');
    if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
    if (record.studentId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (record.status === 'returned') {
      return res.status(400).json({ success: false, message: 'Book already returned' });
    }

    const now = new Date();
    let fine = 0;
    if (now > record.dueDate) {
      const days = Math.ceil((now - record.dueDate) / (1000 * 60 * 60 * 24));
      fine = days * FINE_PER_DAY;
    }

    record.returnDate = now;
    record.status = 'returned';
    record.fine = fine;
    await record.save();

    const book = await Book.findById(record.bookId._id);
    book.availableCopies += 1;
    await book.save();

    await createNotification(
      record.studentId,
      `Book "${record.bookId.title}" returned successfully.${fine ? ` Fine: Rs.${fine}` : ''}`
    );

    res.json({ success: true, data: record });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentBooks = async (req, res) => {
  try {
    const records = await BorrowRecord.find({ studentId: req.user._id })
      .populate('bookId')
      .sort({ issueDate: -1 });

    const now = new Date();
    for (const record of records) {
      if (record.status === 'issued' && now > record.dueDate) {
        record.status = 'overdue';
        await record.save();
        await createNotification(
          req.user._id,
          `Overdue: "${record.bookId?.title}" was due on ${record.dueDate.toDateString()}`
        );
      }
    }

    const updated = await BorrowRecord.find({ studentId: req.user._id })
      .populate('bookId')
      .sort({ issueDate: -1 });

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
