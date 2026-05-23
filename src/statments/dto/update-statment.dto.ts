import { PartialType } from '@nestjs/mapped-types';
import { CreateStatmentDto } from './create-statment.dto';

export class UpdateStatmentDto extends PartialType(CreateStatmentDto) {}
