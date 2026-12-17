import {
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class EditUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(10)
  name: string;

  @IsString()
  avatar: string;

  @MinLength(8)
  @MaxLength(64)
  password: string;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  about?: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(254)
  email?: string;
}
