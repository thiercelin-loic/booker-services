import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  listing: number;

  @IsString()
  @MaxLength(100)
  user: string;

  @IsString()
  @MaxLength(10)
  arrival: string;

  @IsString()
  @MaxLength(10)
  departure: string;

  @IsOptional()
  @IsBoolean()
  confirmation?: boolean;
}
