import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.js';
import { validateBody, schemas } from '../middlewares/validate.js';
import { addBook, editBook, removeBook, getBooks } from '../controllers/book.controller.js';

const router = Router();

router.get('/', getBooks);
router.post('/', authenticate, authorize('admin'), validateBody(schemas.bookCreate), addBook);
router.put('/:id', authenticate, authorize('admin'), validateBody(schemas.bookUpdate), editBook);
router.delete('/:id', authenticate, authorize('admin'), removeBook);

export default router;


