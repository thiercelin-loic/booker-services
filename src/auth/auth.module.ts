import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { SessionsService } from './sessions.service';
import { Session } from './entities/session.entity';
import { JwtStrategy } from './jwt.strategy';
import { LocalStrategy } from './local.strategy';

const DEFAULT_JWT_SECRET = 'supersecret';
const DEFAULT_JWT_EXPIRES_IN_SECONDS = 60 * 60;
const AUTH_THROTTLE_OPTIONS = [{ ttl: 60_000, limit: 10 }];

@Module({
  imports: [
    UsersModule,
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', DEFAULT_JWT_SECRET),
        signOptions: {
          expiresIn: configService.get<number>(
            'JWT_EXPIRES_IN_SECONDS',
            DEFAULT_JWT_EXPIRES_IN_SECONDS,
          ),
        },
      }),
    }),
    ThrottlerModule.forRoot(AUTH_THROTTLE_OPTIONS),
    TypeOrmModule.forFeature([Session]),
  ],
  controllers: [AuthController],
  providers: [AuthService, SessionsService, LocalStrategy, JwtStrategy],
  exports: [AuthService, SessionsService],
})
export class AuthModule {}
