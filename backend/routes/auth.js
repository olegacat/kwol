import express from 'express';
import * as authController from '../controllers/authController.js';
import { registerValidation } from '../middleware/validateRegister.js';
import { loginValidation } from '../middleware/validateLogin.js';
import { optionalAuth } from '../middleware/optionalAuth.js';

const router = express.Router();

router.post('/register', registerValidation, authController.register);
router.post('/login', loginValidation, authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', optionalAuth, authController.logout);

export default router;
