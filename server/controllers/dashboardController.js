const Book = require('../models/Book');
const User = require('../models/User');
const BorrowRecord = require('../models/BorrowRecord');

const updateOverdueRecords = async (studentId) => {
  const filter = {
    status: 'issued',
    dueDate: { $lt: new Date() }
  };

  if (studentId) filter.studentId = studentId;

  await BorrowRecord.updateMany(filter, { status: 'overdue' });
};

exports.getAdminDashboard = async (req, res) => {
  try {
    await updateOverdueRecords();

    const totalBooks = await Book.countDocuments();
    const books = await Book.find();
    const availableBooks = books.reduce((sum, b) => sum + b.availableCopies, 0);
    const issuedBooks = await BorrowRecord.countDocuments({ status: { $in: ['issued', 'overdue'] } });
    const returnedBooks = await BorrowRecord.countDocuments({ status: 'returned' });
    const overdueBooks = await BorrowRecord.countDocuments({ status: 'overdue' });
    const totalStudents = await User.countDocuments({ role: 'student' });

    const mostBorrowed = await BorrowRecord.aggregate([
      { $group: { _id: '$bookId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
      { $lookup: { from: 'books', localField: '_id', foreignField: '_id', as: 'book' } },
      { $unwind: { path: '$book', preserveNullAndEmptyArrays: true } }
    ]);

    const recentActivities = await BorrowRecord.find()
      .populate('studentId', 'name email')
      .populate('bookId', 'title')
      .sort({ issueDate: -1 })
      .limit(10);

    const categoryStats = await Book.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 6 }
    ]);

    res.json({
      success: true,
      data: {
        totalBooks,
        availableBooks,
        issuedBooks,
        returnedBooks,
        overdueBooks,
        totalStudents,
        mostBorrowedBook: mostBorrowed[0]?.book || null,
        mostBorrowedCount: mostBorrowed[0]?.count || 0,
        recentActivities,
        categoryStats
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentDashboard = async (req, res) => {
  try {
    await updateOverdueRecords(req.user._id);

    const records = await BorrowRecord.find({ studentId: req.user._id })
      .populate('bookId')
      .sort({ issueDate: -1 });

    const active = records.filter((r) => ['issued', 'overdue'].includes(r.status));
    const returned = records.filter((r) => r.status === 'returned');
    const overdue = records.filter((r) => r.status === 'overdue');

    res.json({
      success: true,
      data: {
        totalBorrowed: records.length,
        activeBorrows: active.length,
        returnedCount: returned.length,
        overdueCount: overdue.length,
        recentBorrows: records.slice(0, 5)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
