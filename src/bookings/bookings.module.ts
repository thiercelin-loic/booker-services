import { Module } from '@nestjs/common';
<<<<<<< HEAD
=======
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
>>>>>>> feat/booking
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';

@Module({
<<<<<<< HEAD
  controllers: [BookingsController],
  providers: [BookingsService],
})
=======
  imports: [TypeOrmModule.forFeature([Booking])],
  controllers: [BookingsController],
  providers: [BookingsService],
})

>>>>>>> feat/booking
export class BookingsModule {}
