import { Module } from '@nestjs/common';
import { InboxService } from './inbox.service';
import { InboxController } from './inbox.controller';
<<<<<<< HEAD

@Module({
=======
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [RedisModule],
>>>>>>> feat/messaging
  controllers: [InboxController],
  providers: [InboxService],
})
export class InboxModule {}
