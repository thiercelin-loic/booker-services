import { Injectable, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { RedisService } from '../redis/redis.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { Message } from './entities/message.entity';

@Injectable()
export class MessagesService implements OnModuleInit {
  private readonly MESSAGE_KEY = 'messages';
  private readonly MESSAGE_PREFIX = 'message:';

  constructor(private readonly redisService: RedisService) {}

  async onModuleInit() {
    await this.initializeDefaultData();
  }

  private async initializeDefaultData() {
    const existingMessages = await this.findAll();

    if (existingMessages.length === 0) {
      const now = new Date().toISOString();

      const defaultMessage: Message = {
        id: '1e4145ed-d5f7-44f3-b484-b2e0dbab5a53',
        messages: [
          {
            sender: 'host-user-id',
            content: 'Hi',
            timestamp: now,
          },
          {
            sender: 'guest-user-id',
            content: 'Hi',
            timestamp: now,
          },
          {
            sender: 'host-user-id',
            content: 'What your want ?',
            timestamp: now,
          },
          {
            sender: 'guest-user-id',
            content: 'I need help !',
            timestamp: now,
          },
        ],
      };

      await this.create(defaultMessage);
    }
  }

  async create(createMessageDto: CreateMessageDto): Promise<Message> {
    const newMessage: Message = {
      ...createMessageDto,
      id: createMessageDto.id ?? randomUUID(),
    };

    await this.saveMessage(newMessage);
    await this.addMessageId(newMessage.id);

    return newMessage;
  }

  async findAll(): Promise<Message[]> {
    const messageIds = await this.getMessageIds();
    const messages = await Promise.all(
      messageIds.map((id) => this.findOne(id)),
    );

    return messages.filter((message): message is Message => message !== null);
  }

  findOne(id: string): Promise<Message | null> {
    return this.redisService.get<Message>(this.getMessageRedisKey(id));
  }

  async update(
    id: string,
    updateMessageDto: UpdateMessageDto,
  ): Promise<Message | null> {
    const existingMessage = await this.findOne(id);

    if (!existingMessage) {
      return null;
    }

    const updatedMessage: Message = {
      ...existingMessage,
      messages: [
        ...existingMessage.messages,
        ...(updateMessageDto.messages ?? []),
      ],
    };

    await this.saveMessage(updatedMessage);
    return updatedMessage;
  }

  async remove(id: string): Promise<{ message: string } | null> {
    const existingMessage = await this.findOne(id);

    if (!existingMessage) {
      return null;
    }

    await this.redisService.del(this.getMessageRedisKey(id));
    await this.removeMessageId(id);

    return { message: 'Message deleted successfully' };
  }

  private async getMessageIds(): Promise<string[]> {
    const messageIds = await this.redisService.get<string[]>(this.MESSAGE_KEY);
    return messageIds ?? [];
  }

  private getMessageRedisKey(id: string): string {
    return `${this.MESSAGE_PREFIX}${id}`;
  }

  private async saveMessage(message: Message): Promise<void> {
    await this.redisService.set(this.getMessageRedisKey(message.id), message);
  }

  private async addMessageId(id: string): Promise<void> {
    const messageIds = await this.getMessageIds();
    if (messageIds.includes(id)) {
      return;
    }

    messageIds.push(id);
    await this.redisService.set(this.MESSAGE_KEY, messageIds);
  }

  private async removeMessageId(id: string): Promise<void> {
    const messageIds = await this.getMessageIds();
    const filteredIds = messageIds.filter((messageId) => messageId !== id);
    await this.redisService.set(this.MESSAGE_KEY, filteredIds);
  }
}
