import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email!: string;
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(72)
  password!: string;
}
