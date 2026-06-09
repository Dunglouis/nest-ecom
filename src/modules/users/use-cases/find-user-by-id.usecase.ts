import { Injectable } from '@nestjs/common';
import { UserMapper } from '../mappers/user.mapper';
import { UserRepository } from '../repositories/user.repository';
@Injectable()
export class FindUserByIdUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  async executive(id: number) {
    const user = await this.userRepository.findOne(id);
    return UserMapper.toResponse(user);
  }
}
