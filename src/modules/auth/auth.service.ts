import { User } from './user.model';
import { RegisterInput, LoginInput } from './auth.dto';
import { AppError } from '../../common/utils/AppError';
import jwt from 'jsonwebtoken';
import { env } from '../../common/config/env.config';

export class AuthService {
  private generateToken(id: string): string {
    return jwt.sign({ id }, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as any,
    });
  }

  public async register(data: RegisterInput) {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw new AppError('Email already in use', 400);
    }

    const user = await User.create({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    const token = this.generateToken(user.id);
    user.password = undefined; // Remove password from output

    return { user, token };
  }

  public async login(data: LoginInput) {
    const user = await User.findOne({ email: data.email }).select('+password');
    
    if (!user || !(await user.comparePassword(data.password))) {
      throw new AppError('Incorrect email or password', 401);
    }

    const token = this.generateToken(user.id);
    user.password = undefined;

    return { user, token };
  }
}
