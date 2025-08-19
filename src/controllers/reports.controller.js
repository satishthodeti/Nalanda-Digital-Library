import {
  reportMostBorrowed,
  reportActiveMembers,
  reportBookAvailability
} from '../services/borrow.service.js';

function handleError(e, next, defaultMessage = "Internal Server Error") {
  // Attach extra info if not already an HTTP error
  if (!e.statusCode) {
    e.statusCode = 500;
    e.message = e.message || defaultMessage;
  }
  next(e);
}

export async function mostBorrowed(req, res, next) {
  try {
    const data = await reportMostBorrowed(5);
    res.status(200).json({ success: true, data });
  } catch (e) {
    handleError(e, next, "Failed to fetch most borrowed books");
  }
}

export async function activeMembers(req, res, next) {
  try {
    const data = await reportActiveMembers(10);
    res.status(200).json({ success: true, data });
  } catch (e) {
    handleError(e, next, "Failed to fetch active members");
  }
}

export async function bookAvailability(req, res, next) {
  try {
    const data = await reportBookAvailability();
    res.status(200).json({ success: true, data });
  } catch (e) {
    handleError(e, next, "Failed to fetch book availability");
  }
}
