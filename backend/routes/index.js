import express from 'express';
import healthRoutes from './health.js';
import authRoutes from './auth.js';
import usersRoutes from './users.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Kwoller API', docs: '/api/health' });
});

router.use('/health', healthRoutes);
router.use('/', authRoutes);
router.use('/users', usersRoutes);

export default router;
