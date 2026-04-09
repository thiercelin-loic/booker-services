import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Controller('reviews')
export class ReviewsController {
<<<<<<< HEAD
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewsService.create(createReviewDto);
=======
  constructor(private readonly service: ReviewsService) {}

  @Post()
  create(@Body() pattern: CreateReviewDto) {
    return this.service.create(pattern);
>>>>>>> feat/booking
  }

  @Get()
  findAll() {
<<<<<<< HEAD
    return this.reviewsService.findAll();
=======
    return this.service.findAll();
>>>>>>> feat/booking
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
<<<<<<< HEAD
    return this.reviewsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReviewDto: UpdateReviewDto) {
    return this.reviewsService.update(+id, updateReviewDto);
=======
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() pattern: UpdateReviewDto) {
    return this.service.update(+id, pattern);
>>>>>>> feat/booking
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
<<<<<<< HEAD
    return this.reviewsService.remove(+id);
=======
    return this.service.remove(+id);
>>>>>>> feat/booking
  }
}
