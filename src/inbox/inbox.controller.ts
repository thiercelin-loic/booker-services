import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InboxService } from './inbox.service';
import { CreateInboxDto } from './dto/create-inbox.dto';
import { UpdateInboxDto } from './dto/update-inbox.dto';

@Controller('inbox')
export class InboxController {
  constructor(private readonly inboxService: InboxService) {}

  @Post()
  create(@Body() createInboxDto: CreateInboxDto) {
    return this.inboxService.create(createInboxDto);
  }

  @Get()
  findAll() {
    return this.inboxService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
<<<<<<< HEAD
    return this.inboxService.findOne(+id);
=======
    return this.inboxService.findOne(id);
>>>>>>> feat/messaging
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInboxDto: UpdateInboxDto) {
<<<<<<< HEAD
    return this.inboxService.update(+id, updateInboxDto);
=======
    return this.inboxService.update(id, updateInboxDto);
>>>>>>> feat/messaging
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
<<<<<<< HEAD
    return this.inboxService.remove(+id);
=======
    return this.inboxService.remove(id);
>>>>>>> feat/messaging
  }
}
