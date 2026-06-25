import { Router } from 'express';
import { TaskController } from './task.controller';
import { validate } from '../../common/middlewares/validateRequest';
import { requireAuth } from '../../common/middlewares/requireAuth';
import { createTaskSchema, updateTaskSchema, getTaskSchema } from './task.dto';

const router = Router();
const taskController = new TaskController();

// All task routes require authentication
router.use(requireAuth);

router
  .route('/')
  .get(taskController.getAllTasks)
  .post(validate(createTaskSchema), taskController.createTask);

router
  .route('/:id')
  .get(validate(getTaskSchema), taskController.getTask)
  .patch(validate(updateTaskSchema), taskController.updateTask)
  .delete(validate(getTaskSchema), taskController.deleteTask);

export default router;
