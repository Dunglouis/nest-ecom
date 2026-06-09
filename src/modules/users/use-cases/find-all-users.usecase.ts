import { Injectable } from '@nestjs/common';
import { UserMapper } from '../mappers/user.mapper';
import { UserRepository } from '../repositories/user.repository';
@Injectable()
export class FindAllUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  async executive() {
    const users = await this.userRepository.findAll();
    return users.map((user) => UserMapper.toResponse(user));
  }
}
