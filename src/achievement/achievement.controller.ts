import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { AchievementService } from './achievement.service';
import { CreateAchievementDto } from './dto/create-achievement.dto';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('Achievements')
@Controller('achievements')
export class AchievementController {
  constructor(private readonly achievementService: AchievementService) {}

  @Post('create')
  @ApiOperation({ summary: 'Создать достижение' })
  @ApiBody({ type: CreateAchievementDto })
  create(@Body() dto: CreateAchievementDto) {
    return this.achievementService.createAchievement(dto);
  }

  @Get('all')
  @ApiOperation({ summary: 'Получить список всех достижений' })
  getAll() {
    return this.achievementService.getAllAchievements();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить достижение по ID' })
  @ApiParam({ name: 'id', type: Number })
  async getOne(@Param('id') id: string) {
    const achievement = await this.achievementService.getAchievementById(+id);
    if (!achievement) {
      throw new NotFoundException('Достижение не найдено');
    }
    return achievement;
  }

  @Post('update/:id')
  @ApiOperation({ summary: 'Обновить достижение по ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CreateAchievementDto })
  async update(@Param('id') id: string, @Body() dto: CreateAchievementDto) {
    const updated = await this.achievementService.updateAchievement(+id, dto);
    if (!updated) {
      throw new NotFoundException('Достижение не найдено для обновления');
    }
    return updated;
  }

  @Post('delete/:id')
  @ApiOperation({ summary: 'Удалить достижение по ID' })
  @ApiParam({ name: 'id', type: Number })
  async delete(@Param('id') id: string) {
    const result = await this.achievementService.deleteAchievement(+id);
    if (!result) {
      throw new NotFoundException('Достижение не найдено для удаления');
    }
    return { message: 'Достижение удалено успешно' };
  }

  @Post('assign')
  @ApiOperation({ summary: 'Назначить достижение пользователю' })
  @ApiBody({
    schema: {
      example: {
        userId: 1,
        achievementId: 2,
      },
    },
  })
  async assignByBody(@Body() body: { userId: number; achievementId: number }) {
    const result = await this.achievementService.assignAchievementToUser(
      body.userId,
      body.achievementId,
    );

    if (!result) {
      throw new NotFoundException('Пользователь или достижение не найдены');
    }

    return { message: 'Достижение успешно назначено пользователю' };
  }
}
