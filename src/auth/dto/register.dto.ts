import {
  IsEmail,
  IsISO4217CurrencyCode,
  IsNotEmpty,
  IsString,
  IsTimeZone,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  businessName!: string;
  @IsNotEmpty()
  @IsString()
  managerName!: string;
  @IsTimeZone()
  timezone!: string;
  @IsISO4217CurrencyCode()
  currency!: string;
  @IsEmail()
  email!: string;
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password!: string;
}
