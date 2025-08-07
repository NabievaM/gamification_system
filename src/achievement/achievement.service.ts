import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAchievementDto } from './dto/create-achievement.dto';

@Injectable()
export class AchievementService {
  constructor(private readonly prisma: PrismaService) {}

  async createAchievement(dto: CreateAchievementDto) {
    return this.prisma.achievement.create({ data: dto });
  }

  async getAllAchievements() {
    return this.prisma.achievement.findMany();
  }

  async getAchievementById(id: number) {
    const achievement = await this.prisma.achievement.findUnique({
      where: { id },
    });
    if (!achievement) throw new NotFoundException('Достижение не найдено');
    return achievement;
  }

  async assignAchievementToUser(userId: number, achievementId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Пользователь не найден');

    const achievement = await this.prisma.achievement.findUnique({
      where: { id: achievementId },
    });
    if (!achievement) throw new NotFoundException('Достижение не найдено');

    return this.prisma.userAchievement.create({
      data: {
        userId,
        achievementId,
      },
    });
  }

  async updateAchievement(id: number, dto: CreateAchievementDto) {
    await this.getAchievementById(id);
    return this.prisma.achievement.update({ where: { id }, data: dto });
  }

  async deleteAchievement(id: number) {
    await this.getAchievementById(id);
    return this.prisma.achievement.delete({ where: { id } });
  }
}
