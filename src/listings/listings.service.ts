import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';
import { Listing } from './entities/listing.entity';

@Injectable()
export class ListingsService {
  constructor(
    @InjectRepository(Listing)
    private readonly listingRepository: Repository<Listing>,
  ) {}

  create(createListingDto: CreateListingDto): Promise<Listing> {
    const listing = this.listingRepository.create(createListingDto);
    return this.listingRepository.save(listing);
  }

  findAll(): Promise<Listing[]> {
    return this.listingRepository.find();
  }

  findOne(id: number): Promise<Listing | null> {
    return this.listingRepository.findOne({ where: { id } });
  }

  update(id: number, updateListingDto: UpdateListingDto) {
    return this.listingRepository.update(id, updateListingDto);
  }

  remove(id: number) {
    return this.listingRepository.delete(id);
  }
}
