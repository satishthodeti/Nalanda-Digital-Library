import { Book } from '../models/Book.js';
import { ApiError } from '../middlewares/error.js';

export async function createBook(payload) {
  try {
    const existing = await Book.findOne({ ISBN: payload.ISBN }).lean();
    if (existing) throw new ApiError(409, 'Book with this ISBN already exists');
    return await Book.create(payload);
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to create book');
  }
}

export async function updateBook(bookId, payload) {
  try {
    const updated = await Book.findByIdAndUpdate(bookId, payload, { new: true });
    if (!updated) throw new ApiError(404, 'Book not found');
    return updated;
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to update book');
  }
}

export async function deleteBook(bookId) {
  try {
    const deleted = await Book.findByIdAndDelete(bookId);
    if (!deleted) throw new ApiError(404, 'Book not found');
    return deleted;
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to delete book');
  }
}

export async function listBooks({ page = 1, limit = 10, q, genre }) {
  try {
    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { ISBN: { $regex: q, $options: 'i' } },
      ];
    }
    if (genre) filter.genre = genre;

    const skip = (Number(page) - 1) * Number(limit);

    const [items, total] = await Promise.all([
      Book.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }).lean(),
      Book.countDocuments(filter),
    ]);

    return { 
      items, 
      total, 
      page: Number(page), 
      pages: Math.ceil(total / Number(limit) || 1) 
    };
  } catch (err) {
    throw new ApiError(err.statusCode || 500, err.message || 'Failed to list books');
  }
}
