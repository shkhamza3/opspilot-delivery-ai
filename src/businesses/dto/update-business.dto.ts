import {
  IsInt,
  IsISO4217CurrencyCode,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsTimeZone,
  Min,
} from 'class-validator';

export class UpdateBusinessDto{
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;
  @IsOptional()
  @IsTimeZone()
  timezone?: string;
  @IsOptional()
  @IsISO4217CurrencyCode()
  currency?: string;
  @IsOptional()
  @IsInt()
  @Min(1)
  cashLimitHours?: number;
  @IsOptional()
  @IsInt()
  @Min(1)
  idleLimitMinutes?: number;
}
