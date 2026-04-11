import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';

type JwtPayload = {
  sub: string;
  email: string;
};

type LoginUser = Pick<User, 'id' | 'email'>;

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async refreshToken(
    refreshToken: string,
  ): Promise<{ access_token: string; refresh_token: string }> {
    try {
      const payload = this.jwtService.verify<JwtPayload>(refreshToken);
      const userId = payload.sub;

      const user = await this.usersService.findById(userId);
      if (!user || user.refresh_token !== refreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const newPayload = { email: user.email, sub: user.id };
      const access_token = this.jwtService.sign(newPayload);
      const refresh_token = this.jwtService.sign(newPayload, {
        expiresIn: '7d',
      });

      await this.usersService.update(user.id, { refresh_token });
      return { access_token, refresh_token };
    } catch (error: unknown) {
      throw new UnauthorizedException(
        `Token refresh failed: ${this.getErrorMessage(error)}`,
      );
    }
  }

  async logout(id: string, refresh_token: string | null) {
    try {
      await this.usersService.update(id, { refresh_token });
      return { success: true };
    } catch (error: unknown) {
      throw new Error(`Logout failed: ${this.getErrorMessage(error)}`);
    }
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const newUser = await this.usersService.create({
      ...registerDto,
      password_hash: hashedPassword,
      roles: ['user'],
    });

    return this.excludePasswordHash(newUser);
  }

  async validateUser(
    email: string,
    pass: string,
  ): Promise<Omit<User, 'password_hash'> | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await bcrypt.compare(pass, user.password_hash))) {
      return this.excludePasswordHash(user);
    }

    return null;
  }

  async login(
    user: LoginUser,
  ): Promise<{ access_token: string; refresh_token: string }> {
    const payload = { email: user.email, sub: user.id };
    const access_token = this.jwtService.sign(payload);
    const refresh_token = this.jwtService.sign(payload, { expiresIn: '7d' });

    await this.usersService.update(user.id, { refresh_token });
    return { access_token, refresh_token };
  }

  private excludePasswordHash(user: User): Omit<User, 'password_hash'> {
    const { password_hash, ...result } = user;
    void password_hash;
    return result;
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return 'Unknown error';
  }
}
