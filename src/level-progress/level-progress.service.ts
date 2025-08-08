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
      throw new NotFoundException('Прогресс уровня не найден');
    }

    return progress;
  }

  async addExperience(dto: AddExperienceDto) {
    const { userId, amount } = dto;

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException('Пользователь не найден');
      }

      const [progressRow]: any[] = await tx.$queryRaw`
        SELECT "userId", "currentXP", "currentLevel"
        FROM "LevelProgress"
        WHERE "userId" = ${userId}
        FOR UPDATE
      `;

      let progress = progressRow;

      if (!progress) {
        try {
          progress = await tx.levelProgress.create({
            data: { userId, currentXP: 0, currentLevel: 1 },
          });
        } catch (e: any) {
          progress = await tx.levelProgress.findUnique({
            where: { userId },
          });
        }
      }

      let newXP = progress.currentXP + amount;
      let newLevel = progress.currentLevel;

      while (newLevel < 100 && newXP >= this.requiredXPForLevel(newLevel + 1)) {
        newXP -= this.requiredXPForLevel(newLevel + 1);
        newLevel++;
      }

      return tx.levelProgress.update({
        where: { userId },
        data: {
          currentXP: newXP,
          currentLevel: newLevel,
        },
      });
    });
  }

  private requiredXPForLevel(level: number): number {
    return level * level * 100;
  }
}
