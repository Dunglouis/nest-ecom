import { Module } from '@nestjs/common';
import { RegisterUseCases } from './use-cases/register.usecases';
import { AuthController } from './auth.controller';
import { UserModule } from '../users/user.module';
import { LoginUseCases } from './use-cases/login.usecases';
import { BcryptPasswordHasherStrategy } from './strategies/bcrypt-password-hasher.strategy';
import { PasswordHasherStrategy } from './strategies/password-haser.strategy';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthTokenFactory } from './factories/auth-token.factory';
import { SessionRepository } from '../sessions/repositories/session.repository';

@Module({
  providers: [
    RegisterUseCases,
    LoginUseCases,
    AuthTokenFactory,
    BcryptPasswordHasherStrategy,
    SessionRepository,
    {
      provide: PasswordHasherStrategy,
      useClass: BcryptPasswordHasherStrategy,
    },
  ],
  controllers: [AuthController],
  imports: [
    UserModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET_KEY') || 'jwt-secret-key',
        signOptions: {
          expiresIn: Number(config.get<string>('JWT_EXPIRES_IN')) || '6000',
        },
      }),
    }),
  ],
})
export class AuthModule {}
