import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
} from 'class-validator';
import { TransactionType } from '../enum/transaction.type.enum';
import { Type } from 'class-transformer';

export class CreateTransactionDto {
  @IsNumber()
  amount: number;

  @IsEnum(TransactionType)
  type: TransactionType;

  @IsString()
  @IsNotEmpty()
  note: string;

  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsUUID()
  accountId: string;
}