import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Controller('bookings')
export class BookingsController {
<<<<<<< HEAD
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Body() createBookingDto: CreateBookingDto) {
    return this.bookingsService.create(createBookingDto);
=======
  constructor(private readonly service: BookingsService) {}

  @Post()
  create(@Body() pattern: CreateBookingDto) {
    return this.service.create(pattern);
>>>>>>> feat/booking
  }

  @Get()
  findAll() {
<<<<<<< HEAD
    return this.bookingsService.findAll();
=======
    return this.service.findAll();
>>>>>>> feat/booking
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
<<<<<<< HEAD
    return this.bookingsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookingDto: UpdateBookingDto) {
    return this.bookingsService.update(+id, updateBookingDto);
=======
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() pattern: UpdateBookingDto) {
    return this.service.update(+id, pattern);
>>>>>>> feat/booking
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
<<<<<<< HEAD
    return this.bookingsService.remove(+id);
=======
    return this.service.remove(+id);
>>>>>>> feat/booking
  }
}
