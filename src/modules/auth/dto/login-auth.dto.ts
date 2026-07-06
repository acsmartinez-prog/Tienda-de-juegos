import { IsEmail, IsNotEmpty, MaxLength, MinLength } from 'class-validator';
import { UserInterface } from '../interfaces/user.interface';

export class LoginAuthDto implements UserInterface {
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @MinLength(6)
  @MaxLength(25)
  @IsNotEmpty()
  password!: string;
}