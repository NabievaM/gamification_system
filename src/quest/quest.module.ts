import { Module } from '@nestjs/common';
import { QuestService } from './quest.service';
import { QuestController } from './quest.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [QuestController],
  providers: [QuestService, PrismaService],
})
export class QuestModule {}
