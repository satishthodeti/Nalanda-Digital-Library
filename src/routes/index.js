import { Router } from 'express';
import authRoutes from './auth.routes.js';
import bookRoutes from './book.routes.js';
import borrowRoutes from './borrow.routes.js';
import reportRoutes from './reports.routes.js';
import { returnBorrowed } from '../controllers/borrow.controller.js';
import { authenticate } from '../middlewares/auth.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/books', bookRoutes);
router.use('/borrow', borrowRoutes);
router.use('/reports', reportRoutes);

// Also expose POST /return/:bookId as requested
router.post('/return/:bookId', authenticate, returnBorrowed);

export default router;


