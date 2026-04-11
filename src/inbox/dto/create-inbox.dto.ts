import {
  ArrayNotEmpty,
  IsArray,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateInboxDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsString()
  listing: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  participants: string[];

  @IsString()
  subject: string;
}
