import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LevelProgressService } from './level-progress.service';
import { AddExperienceDto } from './dto/create-level-progress.dto';

@ApiTags('Level Progress')
@Controller('level-progress')
export class LevelProgressController {
  constructor(private readonly levelProgressService: LevelProgressService) {}

  @ApiOperation({ summary: 'Получить прогресс пользователя по userId' })
  @Get()
  getProgress(@Query('userId', ParseIntPipe) userId: number) {
    return this.levelProgressService.getLevelProgress(userId);
  }

  @ApiOperation({ summary: 'Добавить опыт и обновить уровень' })
  @Post('add-xp')
  addExperience(@Body() dto: AddExperienceDto) {
    return this.levelProgressService.addExperience(dto);
  }
}
