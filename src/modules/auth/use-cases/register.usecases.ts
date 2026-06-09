import { HttpException, Injectable } from '@nestjs/common';
import { UserRepository } from 'src/modules/users/repositories/user.repository';
import { RegisterDto } from '../dto/register.dto';
import { UserMapper } from 'src/modules/users/mappers/user.mapper';
import { AppException } from 'src/common/exceptions/app.exception';
import { AuthError } from '../constant/auth.error';
import { PasswordHasherStrategy } from '../strategies/password-haser.strategy';

@Injectable()
export class RegisterUseCases {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasherStrategy: PasswordHasherStrategy,
  ) {}

  async execute(data: RegisterDto) {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new AppException(AuthError.EMAIL_ALREADY_EXISTS);
    }

    const passwordHasher = await this.passwordHasherStrategy.hash(
      data.password,
    );
    const user = await this.userRepository.createUser({
      email: data.email,
      passwordHash: passwordHasher,
    });
    return {
      user: UserMapper.toResponse(user),
    };
  }
}
