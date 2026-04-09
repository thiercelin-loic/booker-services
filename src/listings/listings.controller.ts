import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';

@Controller('listings')
export class ListingsController {
<<<<<<< HEAD
  constructor(private readonly listingsService: ListingsService) {}

  @Post()
  create(@Body() createListingDto: CreateListingDto) {
    return this.listingsService.create(createListingDto);
=======
  constructor(private readonly service: ListingsService) {}

  @Post()
  create(@Body() pattern: CreateListingDto) {
    return this.service.create(pattern);
>>>>>>> feat/booking
  }

  @Get()
  findAll() {
<<<<<<< HEAD
    return this.listingsService.findAll();
=======
    return this.service.findAll();
>>>>>>> feat/booking
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
<<<<<<< HEAD
    return this.listingsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateListingDto: UpdateListingDto) {
    return this.listingsService.update(+id, updateListingDto);
=======
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() pattern: UpdateListingDto) {
    return this.service.update(+id, pattern);
>>>>>>> feat/booking
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
<<<<<<< HEAD
    return this.listingsService.remove(+id);
=======
    return this.service.remove(+id);
>>>>>>> feat/booking
  }
}
