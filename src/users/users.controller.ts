import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { UsersService } from './users.service';
import { SessionsService } from '../auth/sessions.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

type AuthenticatedRequest = Request & { user: Pick<User, 'id'> };

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly sessionsService: SessionsService,
  ) {}

  @Get('me')
  async getProfile(@Req() req: AuthenticatedRequest) {
    return this.usersService.findById(req.user.id);
  }

  @Put('me')
  async updateProfile(
    @Req() req: AuthenticatedRequest,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(req.user.id, updateUserDto);
  }

  @Get('sessions')
  async getSessions(@Req() req: AuthenticatedRequest) {
    return this.sessionsService.findByUserId(req.user.id);
  }

  @Delete('sessions/:id')
  async deleteSession(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
  ) {
    await this.sessionsService.delete(id, req.user.id);
    return { message: 'Session deleted successfully' };
  }

  @UseGuards(RolesGuard)
  @Roles('admin')
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }
}
