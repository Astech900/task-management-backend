import { Task } from './task.model';
import { CreateTaskInput, UpdateTaskInput } from './task.dto';
import { AppError } from '../../common/utils/AppError';

export class TaskService {
  public async createTask(userId: string, data: CreateTaskInput) {
    const task = await Task.create({
      ...data,
      user: userId,
    });
    return task;
  }

  public async getAllTasks(userId: string) {
    const tasks = await Task.find({ user: userId }).sort({ createdAt: -1 });
    return tasks;
  }

  public async getTaskById(taskId: string, userId: string) {
    const task = await Task.findOne({ _id: taskId, user: userId });
    if (!task) {
      throw new AppError('Task not found', 404);
    }
    return task;
  }

  public async updateTask(taskId: string, userId: string, data: UpdateTaskInput) {
    const task = await Task.findOneAndUpdate(
      { _id: taskId, user: userId },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!task) {
      throw new AppError('Task not found', 404);
    }
    return task;
  }

  public async deleteTask(taskId: string, userId: string) {
    const task = await Task.findOneAndDelete({ _id: taskId, user: userId });
    if (!task) {
      throw new AppError('Task not found', 404);
    }
    return task;
  }
}
