import { Request, Response } from 'express';
import { TaskService } from './task.service';
import { catchAsync } from '../../common/utils/catchAsync';
import { AuthRequest } from '../../common/middlewares/requireAuth';

const taskService = new TaskService();

export class TaskController {
  public createTask = catchAsync(async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;
    const task = await taskService.createTask(userId, req.body);
    
    res.status(201).json({
      status: 'success',
      data: { task },
    });
  });

  public getAllTasks = catchAsync(async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;
    const tasks = await taskService.getAllTasks(userId);
    
    res.status(200).json({
      status: 'success',
      results: tasks.length,
      data: { tasks },
    });
  });

  public getTask = catchAsync(async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;
    const task = await taskService.getTaskById(req.params.id as string, userId);
    
    res.status(200).json({
      status: 'success',
      data: { task },
    });
  });

  public updateTask = catchAsync(async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;
    const task = await taskService.updateTask(req.params.id as string, userId, req.body);
    
    res.status(200).json({
      status: 'success',
      data: { task },
    });
  });

  public deleteTask = catchAsync(async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;
    await taskService.deleteTask(req.params.id as string, userId);
    
    res.status(204).json({
      status: 'success',
      data: null,
    });
  });
}
