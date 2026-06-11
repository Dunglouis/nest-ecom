import { HttpException, Injectable } from '@nestjs/common';
import { LoginDto } from '../dto/login.dto';
import { UserRepository } from 'src/modules/users/repositories/user.repository';
import { UserMapper } from 'src/modules/users/mappers/user.mapper';
import { AppException } from 'src/common/exceptions/app.exception';
import { AuthError } from '../constant/auth.error';
import { PasswordHasherStrategy } from '../strategies/password-haser.strategy';
import { AuthTokenFactory } from '../factories/auth-token.factory';
import { SessionRepository } from 'src/modules/sessions/repositories/session.repository';
import { sessionStatus } from 'src/generated/prisma/client';

@Injectable()
export class LoginUseCases {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasherStrategy: PasswordHasherStrategy,
    private readonly authTokenFactory: AuthTokenFactory,
    private readonly sessionRepository: SessionRepository,
  ) {}
  async execute(data: LoginDto) {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new AppException(AuthError.INVALID_CREDENTIALS);
    }
    const isPasswordCorrect = await this.passwordHasherStrategy.compare(
      data.password,
      user.passwordHash,
    );
    if (!isPasswordCorrect) {
      throw new AppException(AuthError.INVALID_CREDENTIALS);
    }
    // Revoke all active sessions of the user
    await this.sessionRepository.revokeAllActiveByUserId(user.id);
    const loginResponse = await this.authTokenFactory.createLoginResponse(user);
    const hashRefreshToken = await this.passwordHasherStrategy.hash(
      loginResponse.refreshToken,
    );
    await this.sessionRepository.create({
      userId: user.id,
      refreshTokenHash: hashRefreshToken,
      status: sessionStatus.ACTIVE,
    });
    return loginResponse;
  }
}
