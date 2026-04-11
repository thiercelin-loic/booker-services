import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';

export class MessageItemDto {
  @IsString()
  sender: string;

  @IsString()
  content: string;

  @IsDateString()
  timestamp: string;
}

export class CreateMessageDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => MessageItemDto)
  messages: MessageItemDto[];
}
