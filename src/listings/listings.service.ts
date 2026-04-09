import { Injectable } from '@nestjs/common';
<<<<<<< HEAD
import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';

@Injectable()
export class ListingsService {
  create(createListingDto: CreateListingDto) {
    return 'This action adds a new listing';
  }

  findAll() {
    return `This action returns all listings`;
  }

  findOne(id: number) {
    return `This action returns a #${id} listing`;
  }

  update(id: number, updateListingDto: UpdateListingDto) {
    return `This action updates a #${id} listing`;
  }

  remove(id: number) {
    return `This action removes a #${id} listing`;
=======
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';
import { Listings } from './entities/listing.entity';

@Injectable()
export class ListingsService {
  constructor(
    @InjectRepository(Listings)
    private repository: Repository<Listings>,
  ) {}

  create(pattern: CreateListingDto) {
    const listing = this.repository.create(pattern);
    return this.repository.save(listing);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(id: number) {
    return this.repository.findOne({ where: { id } });
  }

  update(id: number, updateListingDto: UpdateListingDto) {
    return this.repository.update(id, updateListingDto);
  }

  remove(id: number) {
    return this.repository.delete(id);
>>>>>>> feat/booking
  }
}
