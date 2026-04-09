import { Module } from '@nestjs/common';
<<<<<<< HEAD
import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';

@Module({
  controllers: [ListingsController],
  providers: [ListingsService],
})
=======
import { TypeOrmModule } from '@nestjs/typeorm';

import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';
import { Listings } from './entities/listing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Listings])],
  controllers: [ListingsController],
  providers: [ListingsService],
})

>>>>>>> feat/booking
export class ListingsModule {}
