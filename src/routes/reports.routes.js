import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.js';
import { mostBorrowed, activeMembers, bookAvailability } from '../controllers/reports.controller.js';

const router = Router();

router.get('/most-borrowed', authenticate, authorize('admin'), mostBorrowed);
router.get('/active-members', authenticate, authorize('admin'), activeMembers);
router.get('/book-availability', authenticate, authorize('admin'), bookAvailability);

export default router;


