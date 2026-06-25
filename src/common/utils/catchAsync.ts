import { Request, Response, NextFunction } from 'express';

// Asynchronous wrapper to replace try-catch blocks
export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
