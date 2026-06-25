import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { catchAsync } from '../../common/utils/catchAsync';
import { env } from '../../common/config/env.config';

const authService = new AuthService();

const sendTokenResponse = (result: any, statusCode: number, res: Response) => {
  const { user, token } = result;

  const cookieOptions: any = {
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
  };

  res.status(statusCode).cookie('token', token, cookieOptions).json({
    status: 'success',
    data: { user, token },
  });
};

export class AuthController {
  public register = catchAsync(async (req: Request, res: Response) => {
    const result = await authService.register(req.body);
    sendTokenResponse(result, 201, res);
  });

  public login = catchAsync(async (req: Request, res: Response) => {
    const result = await authService.login(req.body);
    sendTokenResponse(result, 200, res);
  });

  public logout = catchAsync(async (req: Request, res: Response) => {
    res.cookie('token', 'loggedout', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
    });
    res.status(200).json({ status: 'success' });
  });

  public getMe = catchAsync(async (req: any, res: Response) => {
    res.status(200).json({
      status: 'success',
      data: { user: req.user },
    });
  });
}
