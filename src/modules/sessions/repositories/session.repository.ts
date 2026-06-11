import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { sessionStatus } from 'src/generated/prisma/enums';

@Injectable()
export class SessionRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: {
    userId: number;
    refreshTokenHash: string;
    status?: sessionStatus;
  }) {
    return await this.prismaService.session.create({
      data: {
        userId: data.userId,
        refreshTokenHash: data.refreshTokenHash,
        status: data.status || sessionStatus.ACTIVE,
      },
    });
  }
  async findActiveByUserId(userId: number) {
    return await this.prismaService.session.findFirst({
      where: {
        userId,
        status: sessionStatus.ACTIVE,
      },
    });
  }
  async findById(id: number) {
    return await this.prismaService.session.findUnique({
      where: { id },
    });
  }
  async updateStatus(id: number, status: sessionStatus) {
    return await this.prismaService.session.update({
      where: { id },
      data: { status },
    });
  }
  async revokeAllActiveByUserId(userId: number) {
    return await this.prismaService.session.updateMany({
      where: { userId, status: sessionStatus.ACTIVE },
      data: { status: sessionStatus.REVOKED },
    });
  }
  async delete(id: number) {
    return await this.prismaService.session.delete({
      where: { id },
    });
  }
}
