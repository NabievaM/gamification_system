import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAchievementDto {
  @ApiProperty({
    description: 'Название достижения',
    example: 'Первое задание',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Описание достижения',
    example: 'Завершите своё первое задание',
  })
  @IsString()
  @IsNotEmpty()
  description: string;
}
