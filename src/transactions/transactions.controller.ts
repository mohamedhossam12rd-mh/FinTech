import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  create(@Req() request: Request, @Body() dto: CreateTransactionDto) {
    const userId = request['user'].id;
    return this.transactionsService.create(dto, userId);
  }

  @Get()
  findAll(@Req() request: Request) {
    const userId = request['user'].id;
    return this.transactionsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Req() request: Request, @Param('id') id: string) {
    const userId = request['user'].id;
    return this.transactionsService.findOne(id, userId);
  }

  @Patch(':id')
  update(
    @Req() request: Request,
    @Param('id') id: string,
    @Body() dto: UpdateTransactionDto,
  ) {
    const userId = request['user'].id;
    return this.transactionsService.update(id, userId, dto);
  }

  @Delete(':id')
  remove(@Req() request: Request, @Param('id') id: string) {
    const userId = request['user'].id;
    return this.transactionsService.remove(id, userId);
  }
}