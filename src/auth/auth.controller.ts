import {
    Controller,
    Post,
    Body,
    UseGuards,
    Request,
    HttpCode,
    UnauthorizedException,
    Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);
    }

    @UseGuards(LocalAuthGuard)
    @Post('login')
    @HttpCode(200)
    async login(@Request() req, @Res({ passthrough: true }) response: Response) {
        const { access_token, refresh_token } = await this.authService.login(req.user);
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
    async logout(@Request() req, @Res({ passthrough: true }) response: Response) {
        this.authService.logout(req.user.id, req.cookies.refresh_token);
        response.clearCookie('refresh_token');
        return { message: 'Logged out successfully' };
    }

    @Post('refresh-token')
    @HttpCode(200)
    async refreshToken(
        @Request() req,
        @Res({ passthrough: true }) response: Response,
    ) {
        const refreshToken = req.cookies.refresh_token;
        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token not provided');
        }

        const { access_token, refresh_token } = await this.authService.refreshToken(refreshToken);

        response.cookie('refresh_token', refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return { access_token };
    }
}

