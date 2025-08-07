import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { UserModule } from './user/user.module';
import { QuestModule } from './quest/quest.module';
import { AchievementModule } from './achievement/achievement.module';
import { LevelProgressModule } from './level-progress/level-progress.module';

@Module({
  imports: [UserModule, QuestModule, AchievementModule, LevelProgressModule],
  controllers: [],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
