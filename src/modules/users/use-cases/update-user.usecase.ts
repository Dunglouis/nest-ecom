import { Injectable } from '@nestjs/common';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserMapper } from '../mappers/user.mapper';
import { UserRepository } from '../repositories/user.repository';
@Injectable()
export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  async executive(id: number, data: UpdateUserDto) {
    const updateData: any = {
      email: data.email,
      role: data.role,
      status: data.status,
    };
    if (data.password) updateData.passwordHash = data.password;
    const user = await this.userRepository.updateUser(id, updateData);
    return UserMapper.toResponse(user);
  }
}
