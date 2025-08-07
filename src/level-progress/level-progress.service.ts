import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddExperienceDto } from './dto/create-level-progress.dto';

@Injectable()
export class LevelProgressService {
  constructor(private readonly prisma: PrismaService) {}

  async getLevelProgress(userId: number) {
    const progress = await this.prisma.levelProgress.findUnique({
      where: { userId },
    });

    if (!progress) {
      throw new NotFoundException('Level progress not found');
    }

    return progress;
  }

  async addExperience(dto: AddExperienceDto) {
    const { userId, amount } = dto;

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    let progress = await this.prisma.levelProgress.findUnique({
      where: { userId },
    });

    if (!progress) {
      progress = await this.prisma.levelProgress.create({
        data: {
          userId,
          currentXP: 0,
          currentLevel: 1,
        },
      });
    }

    let newXP = progress.currentXP + amount;
    let newLevel = progress.currentLevel;

    while (newLevel < 100 && newXP >= this.requiredXPForLevel(newLevel + 1)) {
      newLevel++;
    }

    await this.prisma.levelProgress.update({
      where: { userId },
      data: {
        currentXP: newXP,
        currentLevel: newLevel,
      },
    });

    return { userId, newXP, newLevel };
  }

  private requiredXPForLevel(level: number): number {
    return level * level * 100;
  }
}
