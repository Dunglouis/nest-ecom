import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ValidationMessage } from 'src/common/constants/validation.messages';
export class CreateUserDto {
  @IsEmail({}, { message: ValidationMessage.EMAIL.INVALID })
  @IsNotEmpty({ message: ValidationMessage.EMAIL.REQUIRED })
  email!: string;

  @IsNotEmpty({ message: ValidationMessage.PASSWORD.REQUIRED })
  @IsString({ message: ValidationMessage.PASSWORD.MUST_BE_STRING })
  @MinLength(3, { message: ValidationMessage.PASSWORD.MIN_LENGTH })
  password!: string;
}
