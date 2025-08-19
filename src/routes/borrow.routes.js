import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.js';
import { borrow, returnBorrowed, history } from '../controllers/borrow.controller.js';

const router = Router();

router.post('/:bookId', authenticate, authorize('member'), borrow);
router.post('/return/:bookId', authenticate, returnBorrowed);
router.get('/history', authenticate, history);

export default router;


