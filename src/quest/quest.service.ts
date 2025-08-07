import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuestDto } from './dto/create-quest.dto';
import { UpdateQuestDto } from './dto/update-quest.dto';

@Injectable()
export class QuestService {
  constructor(private readonly prisma: PrismaService) {}

  async createQuest(dto: CreateQuestDto) {
    return this.prisma.quest.create({
      data: dto,
    });
  }

  async getAllQuests() {
    return this.prisma.quest.findMany();
  }

  async getQuestById(id: number) {
    const quest = await this.prisma.quest.findUnique({
      where: { id },
    });

    if (!quest) {
      return { message: `Квест с ID ${id} не найден.` };
    }

    return quest;
  }

  async assignQuestToUser(userId: number, questId: number) {
    return this.prisma.userQuest.create({
      data: {
        userId,
        questId,
        status: 'PENDING',
      },
    });
  }

  async completeQuest(userId: number, questId: number) {
    const userQuest = await this.prisma.userQuest.findFirst({
      where: { userId, questId },
    });

    if (!userQuest) {
      throw new NotFoundException('Квест не найден у пользователя');
    }

    await this.prisma.userQuest.updateMany({
      where: { userId, questId },
      data: { status: 'COMPLETED' },
    });

    const quest = await this.prisma.quest.findUnique({
      where: { id: questId },
    });

    if (quest?.rewardXP) {
      await this.prisma.levelProgress.updateMany({
        where: { userId },
        data: {
          currentXP: {
            increment: quest.rewardXP,
          },
        },
      });
    }

    return { message: 'Квест успешно завершён и опыт начислен' };
  }

  async updateQuest(id: number, dto: UpdateQuestDto) {
    return this.prisma.quest.update({
      where: { id },
      data: dto,
    });
  }

  async deleteQuest(id: number) {
    return this.prisma.quest.delete({
      where: { id },
    });
  }
}
