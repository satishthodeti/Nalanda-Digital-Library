import { ApiError } from '../middlewares/error.js';
import { Book } from '../models/Book.js';
import { BorrowRecord } from '../models/BorrowRecord.js';

// Borrow a book
export async function borrowBook({ userId, bookId }) {
  try {
    console.log("Received bookId:", bookId, "- Type:", typeof bookId);
    const books = await Book.find();
    const book = await Book.findById(bookId);
    if (!book) throw new ApiError(404, 'Book not found');

    // Check availability
    const borrowedCount = await BorrowRecord.countDocuments({
      bookId,
      status: 'borrowed',
    });
    if (borrowedCount >= book.numberOfCopies) {
      throw new ApiError(400, 'Book not available');
    }

    const record = await BorrowRecord.create({
      userId,
      bookId,
      borrowDate: new Date(),
      status: 'borrowed',
    });

    return record;
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to borrow book');
  }
}

// Return a book
export async function returnBook({ userId, bookId }) {
  try {
    const record = await BorrowRecord.findOne({ userId, bookId, status: 'borrowed' });
    if (!record) throw new ApiError(400, 'No active borrow record');

    record.status = 'returned';
    record.returnDate = new Date();
    await record.save();

    return record;
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to return book');
  }
}

// Borrow history for a user
export async function borrowHistory({ userId }) {
  try {
    return await BorrowRecord.find({ userId })
      .populate('bookId')
      .sort({ borrowDate: -1 })
      .lean();
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to fetch borrow history');
  }
}

// Report: Most borrowed books
export async function reportMostBorrowed(limit = 5) {
  try {
    return await BorrowRecord.aggregate([
      { $match: { status: 'returned' } },
      { $group: { _id: '$bookId', borrowCount: { $sum: 1 } } },
      { $sort: { borrowCount: -1 } },
      { $limit: limit },
      { $lookup: { from: 'books', localField: '_id', foreignField: '_id', as: 'book' } },
      { $unwind: '$book' },
      { $project: { _id: 0, book: 1, borrowCount: 1 } },
    ]);
  } catch (err) {
    throw new ApiError(500, 'Failed to generate most borrowed report');
  }
}

// Report: Active members
export async function reportActiveMembers(limit = 5) {
  try {
    return await BorrowRecord.aggregate([
      { $group: { _id: '$userId', borrowCount: { $sum: 1 } } },
      { $sort: { borrowCount: -1 } },
      { $limit: limit },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      {
        $project: {
          _id: 0,
          user: { name: '$user.name', email: '$user.email', role: '$user.role' },
          borrowCount: 1,
        },
      },
    ]);
  } catch (err) {
    throw new ApiError(500, 'Failed to generate active members report');
  }
}

// Report: Book availability
export async function reportBookAvailability() {
  try {
    const [totals, borrowed] = await Promise.all([
      Book.aggregate([{ $group: { _id: null, totalCopies: { $sum: '$numberOfCopies' } } }]),
      BorrowRecord.aggregate([
        { $match: { status: 'borrowed' } },
        { $group: { _id: '$bookId', count: { $sum: 1 } } },
        { $group: { _id: null, borrowedCopies: { $sum: '$count' } } },
      ]),
    ]);

    const total = totals[0]?.totalCopies || 0;
    const borrowedCount = borrowed[0]?.borrowedCopies || 0;

    return {
      total,
      borrowed: borrowedCount,
      available: Math.max(total - borrowedCount, 0),
    };
  } catch (err) {
    throw new ApiError(500, 'Failed to generate book availability report');
  }
}
