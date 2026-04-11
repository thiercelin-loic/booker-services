import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';
import { Listing } from '../listings/entities/listing.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {}

  create(createBookingDto: CreateBookingDto): Promise<Booking> {
    const booking = this.bookingRepository.create({
      ...createBookingDto,
      listing: this.buildListingReference(createBookingDto.listing),
    });
    return this.bookingRepository.save(booking);
  }

  findAll(): Promise<Booking[]> {
    return this.bookingRepository.find();
  }

  findOne(id: number): Promise<Booking | null> {
    return this.bookingRepository.findOne({ where: { id } });
  }

  update(id: number, updateBookingDto: UpdateBookingDto) {
    const { listing, ...rest } = updateBookingDto;
    const updateData: Partial<Booking> = { ...rest };

    if (listing !== undefined) {
      updateData.listing = this.buildListingReference(listing);
    }

    return this.bookingRepository.update(id, updateData);
  }

  remove(id: number) {
    return this.bookingRepository.delete(id);
  }

  private buildListingReference(listingId: number): Listing {
    const listing = new Listing();
    listing.id = listingId;
    return listing;
  }
}
