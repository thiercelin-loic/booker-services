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
    const rawConfirmation = (createBookingDto as { confirmation?: unknown })
      .confirmation;

    const booking = this.bookingRepository.create({
      ...createBookingDto,
      confirmation: this.normalizeConfirmation(rawConfirmation, false),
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
    const updatePayload = updateBookingDto as Partial<CreateBookingDto> & {
      confirmation?: unknown;
    };
    const { listing, ...rest } = updatePayload;
    const updateData: Partial<Booking> = { ...rest };
    const rawConfirmation = updatePayload.confirmation;

    if (listing !== undefined) {
      updateData.listing = this.buildListingReference(listing);
    }

    if (rawConfirmation !== undefined) {
      updateData.confirmation = this.normalizeConfirmation(rawConfirmation, false);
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

  private normalizeConfirmation(value: unknown, fallback: boolean): boolean {
    if (typeof value === 'boolean') {
      return value;
    }

    if (typeof value === 'number') {
      return value !== 0;
    }

    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();

      if (normalized === '' || normalized === 'false' || normalized === '0') {
        return false;
      }

      if (normalized === 'true' || normalized === '1') {
        return true;
      }
    }

    return fallback;
  }
}
