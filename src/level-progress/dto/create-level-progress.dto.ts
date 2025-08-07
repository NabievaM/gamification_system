import { IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddExperienceDto {
  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор пользователя',
  })
  @IsInt()
  userId: number;

  @ApiProperty({
    example: 50,
    description: 'Количество очков опыта для добавления (XP)',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  amount: number;
}
