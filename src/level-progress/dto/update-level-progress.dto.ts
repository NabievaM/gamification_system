import { PartialType } from '@nestjs/swagger';
import { AddExperienceDto } from './create-level-progress.dto';

export class UpdateLevelProgressDto extends PartialType(AddExperienceDto) {}
