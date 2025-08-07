import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';

export class CreateQuestDto {
  @ApiProperty({
    example: 'Завершить регистрацию',
    description: 'Название квеста',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Зарегистрироваться в системе',
    description: 'Описание квеста',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 100, description: 'Награда в виде XP (опыт)' })
  @IsInt()
  @Min(1)
  rewardXP: number;
}
