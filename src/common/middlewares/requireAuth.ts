import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError';
import { catchAsync } from '../utils/catchAsync';
import { env } from '../config/env.config';
import { User } from '../../modules/auth/user.model';

export interface AuthRequest extends Request {
  user?: any; // You can type this properly based on IUser
}

export const requireAuth = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Getting token and check if it's there
  let token;
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in! Please log in to get access.', 401));
  }

  // 2. Verification token
  const decoded = jwt.verify(token, env.JWT_SECRET) as any;

  // 3. Check if user still exists
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(new AppError('The user belonging to this token does no longer exist.', 401));
  }

  // GRANT ACCESS TO PROTECTED ROUTE
  req.user = currentUser;
  next();
});
