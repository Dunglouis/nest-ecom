import { Body, Controller, Post } from '@nestjs/common';
import { RegisterUseCases } from './use-cases/register.usecases';
import { RegisterDto } from './dto/register.dto';
import { LoginUseCases } from './use-cases/login.usecases';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUseCases: RegisterUseCases,
    private readonly loginUseCases: LoginUseCases,
  ) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    return await this.registerUseCases.execute(body);
  }
  @Post('login')
  async login(@Body() body: RegisterDto) {
    return await this.loginUseCases.execute(body);
  }
}
