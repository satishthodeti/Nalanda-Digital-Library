import { borrowBook, returnBook, borrowHistory } from '../services/borrow.service.js';

export async function borrow(req, res, next) {
  try {
    const record = await borrowBook({ userId: req.user.id, bookId: req.params.bookId });
    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      data: record
    });
  } catch (error) {
    next({
      status: error.status || 400,
      message: error.message || "Failed to borrow book"
    });
  }
}

export async function returnBorrowed(req, res, next) {
  try {
    const record = await returnBook({ userId: req.user.id, bookId: req.params.bookId });
    res.status(200).json({
      success: true,
      message: "Book returned successfully",
      data: record
    });
  } catch (error) {
    next({
      status: error.status || 400,
      message: error.message || "Failed to return book"
    });
  }
}

export async function history(req, res, next) {
  try {
    const records = await borrowHistory({ userId: req.user.id });
    res.status(200).json({
      success: true,
      message: "Borrow history retrieved successfully",
      data: records
    });
  } catch (error) {
    next({
      status: error.status || 400,
      message: error.message || "Failed to fetch borrow history"
    });
  }
}
