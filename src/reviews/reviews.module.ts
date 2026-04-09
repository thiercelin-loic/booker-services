import { Module } from '@nestjs/common';
<<<<<<< HEAD
=======
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
>>>>>>> feat/booking
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';

@Module({
<<<<<<< HEAD
  controllers: [ReviewsController],
  providers: [ReviewsService],
})
=======
  imports: [TypeOrmModule.forFeature([Review])],
  controllers: [ReviewsController],
  providers: [ReviewsService],
})

>>>>>>> feat/booking
export class ReviewsModule {}
