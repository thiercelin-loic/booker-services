import {
  Body,
  Controller,
  HttpCode,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RegisterDto } from './dto/register.dto';
import { User } from '../users/entities/user.entity';

type AuthenticatedUser = Omit<User, 'password_hash'>;
type LoginRequest = Request & { user: AuthenticatedUser };
type LogoutRequest = Request & { user: Pick<User, 'id'> };

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(200)
  async login(
    @Req() req: LoginRequest,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { access_token, refresh_token } = await this.authService.login(
      req.user,
    );
    response.cookie('refresh_token', refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return { access_token };
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  @HttpCode(200)
  async logout(
    @Req() req: LogoutRequest,
    @Res({ passthrough: true }) response: Response,
  ) {
    const refreshToken = this.readRefreshToken(req);
    await this.authService.logout(req.user.id, refreshToken);
    response.clearCookie('refresh_token');
    return { message: 'Logged out successfully' };
  }

  @Post('refresh-token')
  @HttpCode(200)
  async refreshToken(
    @Req() req: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const refreshToken = this.readRefreshToken(req);

    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token not provided');
    }

    const { access_token, refresh_token } =
      await this.authService.refreshToken(refreshToken);

    response.cookie('refresh_token', refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return { access_token };
  }

  private readRefreshToken(request: Request): string | null {
    const requestWithCookies = request as unknown as { cookies?: unknown };
    const cookies = requestWithCookies.cookies;

    if (!cookies || typeof cookies !== 'object') {
      return null;
    }

    const refreshToken = (cookies as Record<string, unknown>).refresh_token;

    if (typeof refreshToken !== 'string') {
      return null;
    }

    return refreshToken;
  }
}
