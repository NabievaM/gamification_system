import { Module } from '@nestjs/common';
import { LevelProgressService } from './level-progress.service';
import { LevelProgressController } from './level-progress.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [LevelProgressController],
  providers: [LevelProgressService, PrismaService],
})
export class LevelProgressModule {}
