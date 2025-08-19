import { Router } from 'express';
import { validateBody, schemas } from '../middlewares/validate.js';
import { register, login } from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', validateBody(schemas.register), register);
router.post('/login', validateBody(schemas.login), login);

export default router;


