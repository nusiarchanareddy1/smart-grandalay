const Notification = require('../models/Notification');
const BorrowRecord = require('../models/BorrowRecord');

exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { userId: req.user._id, read: false },
      { read: true }
    );
    res.json({ success: true, message: 'Notifications marked as read' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.checkDueDateNotifications = async (req, res) => {
  try {
    const now = new Date();
    const threeDays = new Date();
    threeDays.setDate(threeDays.getDate() + 3);

    const upcoming = await BorrowRecord.find({
      studentId: req.user._id,
      status: 'issued',
      dueDate: { $lte: threeDays, $gte: now }
    }).populate('bookId');

    for (const record of upcoming) {
      const msg = `Reminder: "${record.bookId.title}" is due on ${record.dueDate.toDateString()}`;
      const exists = await Notification.findOne({ userId: req.user._id, message: msg });
      if (!exists) {
        await Notification.create({ userId: req.user._id, message: msg });
      }
    }

    res.json({ success: true, message: 'Due date notifications checked' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
