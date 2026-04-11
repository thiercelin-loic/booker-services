import { IsString, IsNotEmpty, IsBoolean } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  first_name?: string;

  @IsString()
  last_name?: string;

  @IsString()
  email?: string;

  @IsString()
  @IsNotEmpty()
  password?: string;

  @IsString()
  @IsNotEmpty()
  refresh_token?: string | null;

  @IsBoolean()
  email_verified?: boolean;

  @IsString()
  @IsNotEmpty()
  password_hash?: string;
}
