import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes';
import taskRoutes from '../modules/tasks/task.routes';

const router = Router();

// Mount all application routes here
router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);

export default router;
