import express from 'express';
import * as usersController from '../controllers/usersController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authMiddleware, usersController.list);
router.delete('/:id', authMiddleware, usersController.remove);

export default router;
