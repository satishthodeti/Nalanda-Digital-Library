import { createBook, updateBook, deleteBook, listBooks } from '../services/book.service.js';

// ✅ Add Book
export async function addBook(req, res, next) {
  try {
    if (!req.body?.title || !req.body?.author) {
      return res.status(400).json({
        success: false,
        message: "Title and Author are required fields",
      });
    }

    const book = await createBook(req.body);
    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });
  } catch (e) {
    next(e);
  }
}

// ✅ Edit Book
export async function editBook(req, res, next) {
  try {
    const book = await updateBook(req.params.id, req.body);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });
  } catch (e) {
    next(e);
  }
}

// ✅ Remove Book
export async function removeBook(req, res, next) {
  try {
    const deleted = await deleteBook(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (e) {
    next(e);
  }
}

// ✅ Get Books (with pagination + filters)
export async function getBooks(req, res, next) {
  try {
    const { page = 1, limit = 10, q, genre } = req.query;

    const data = await listBooks({
      page: Number(page),
      limit: Number(limit),
      q,
      genre,
    });

    res.status(200).json({
      success: true,
      message: "Books retrieved successfully",
      ...data, // assuming { books, totalPages, totalCount }
    });
  } catch (e) {
    next(e);
  }
}
