import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
<<<<<<< HEAD

@Module({
=======
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [RedisModule],
>>>>>>> feat/messaging
  controllers: [MessagesController],
  providers: [MessagesService],
})
export class MessagesModule {}
