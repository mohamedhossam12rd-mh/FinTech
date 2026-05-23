import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
} from 'class-validator';
import { StatmentEnum } from '../enum/statment-enum';
import { Type } from 'class-transformer';

export class CreateStatmentDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsEnum(StatmentEnum)
  type: StatmentEnum;

  @Type(() => Number)
  @IsNumber()
  openingBalance: number;

  @Type(() => Number)
  @IsNumber()
  closingBalance: number;

  @IsUUID()
  accountId: string;

  @IsUUID()
  transactionId: string;
}
