import { Injectable, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { RedisService } from '../redis/redis.service';
import { CreateInboxDto } from './dto/create-inbox.dto';
import { UpdateInboxDto } from './dto/update-inbox.dto';
import { Inbox } from './entities/inbox.entity';

@Injectable()
export class InboxService implements OnModuleInit {
  private readonly INBOX_KEY = 'inboxes';
  private readonly INBOX_PREFIX = 'inbox:';

  constructor(private readonly redisService: RedisService) {}

  async onModuleInit() {
    await this.initializeDefaultData();
  }

  private async initializeDefaultData() {
    const existingInboxes = await this.findAll();

    if (existingInboxes.length === 0) {
      const defaultInbox: Inbox = {
        id: '1e4145ed-d5f7-44f3-b484-b2e0dbab5a53',
        listing: 'listing',
        participants: ['host-user-id', 'guest-user-id'],
        subject: 'subject',
      };

      await this.create(defaultInbox);
    }
  }

  async create(createInboxDto: CreateInboxDto): Promise<Inbox> {
    const newInbox: Inbox = {
      ...createInboxDto,
      id: createInboxDto.id ?? randomUUID(),
    };

    await this.saveInbox(newInbox);
    await this.addInboxId(newInbox.id);

    return newInbox;
  }

  async findAll(): Promise<Inbox[]> {
    const inboxIds = await this.getInboxIds();
    const inboxes = await Promise.all(inboxIds.map((id) => this.findOne(id)));

    return inboxes.filter((inbox): inbox is Inbox => inbox !== null);
  }

  findOne(id: string): Promise<Inbox | null> {
    return this.redisService.get<Inbox>(this.getInboxRedisKey(id));
  }

  async update(
    id: string,
    updateInboxDto: UpdateInboxDto,
  ): Promise<Inbox | null> {
    const existingInbox = await this.findOne(id);

    if (!existingInbox) {
      return null;
    }

    const updatedInbox: Inbox = {
      ...existingInbox,
      ...updateInboxDto,
      id: existingInbox.id,
    };

    await this.saveInbox(updatedInbox);
    return updatedInbox;
  }

  async remove(id: string): Promise<{ message: string } | null> {
    const existingInbox = await this.findOne(id);

    if (!existingInbox) {
      return null;
    }

    await this.redisService.del(this.getInboxRedisKey(id));
    await this.removeInboxId(id);

    return { message: `Inbox #${id} removed successfully` };
  }

  private async getInboxIds(): Promise<string[]> {
    const inboxIds = await this.redisService.get<string[]>(this.INBOX_KEY);
    return inboxIds ?? [];
  }

  private getInboxRedisKey(id: string): string {
    return `${this.INBOX_PREFIX}${id}`;
  }

  private async saveInbox(inbox: Inbox): Promise<void> {
    await this.redisService.set(this.getInboxRedisKey(inbox.id), inbox);
  }

  private async addInboxId(id: string): Promise<void> {
    const inboxIds = await this.getInboxIds();
    if (inboxIds.includes(id)) {
      return;
    }

    inboxIds.push(id);
    await this.redisService.set(this.INBOX_KEY, inboxIds);
  }

  private async removeInboxId(id: string): Promise<void> {
    const inboxIds = await this.getInboxIds();
    const filteredIds = inboxIds.filter((inboxId) => inboxId !== id);
    await this.redisService.set(this.INBOX_KEY, filteredIds);
  }
}
