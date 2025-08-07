import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Delete,
} from '@nestjs/common';
import { QuestService } from './quest.service';
import { CreateQuestDto } from './dto/create-quest.dto';
import { UpdateQuestDto } from './dto/update-quest.dto';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('Квесты')
@Controller('quests')
export class QuestController {
  constructor(private readonly questService: QuestService) {}

  @Post('create')
  @ApiOperation({ summary: 'Создать новый квест (только для админа)' })
  create(@Body() dto: CreateQuestDto) {
    return this.questService.createQuest(dto);
  }

  @Get('all')
  @ApiOperation({ summary: 'Получить список всех квестов' })
  findAll() {
    return this.questService.getAllQuests();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить квест по ID' })
  @ApiParam({ name: 'id', type: Number })
  findOne(@Param('id') id: number) {
    return this.questService.getQuestById(+id);
  }

  @Post('assign')
  @ApiOperation({ summary: 'Назначить квест пользователю' })
  assign(@Body() body: { userId: number; questId: number }) {
    return this.questService.assignQuestToUser(body.userId, body.questId);
  }

  @Patch('complete')
  @ApiOperation({ summary: 'Завершить квест и начислить XP' })
  complete(@Body() body: { userId: number; questId: number }) {
    return this.questService.completeQuest(body.userId, body.questId);
  }

  @Patch(':id/update')
  @ApiOperation({ summary: 'Обновить квест по ID' })
  @ApiParam({ name: 'id', type: Number })
  update(@Param('id') id: number, @Body() dto: UpdateQuestDto) {
    return this.questService.updateQuest(+id, dto);
  }

  @Delete(':id/delete')
  @ApiOperation({ summary: 'Удалить квест по ID' })
  @ApiParam({ name: 'id', type: Number })
  remove(@Param('id') id: number) {
    return this.questService.deleteQuest(+id);
  }
}
