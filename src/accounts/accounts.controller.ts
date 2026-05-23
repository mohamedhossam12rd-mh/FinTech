import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Post()
  create(
    @Req() request: Request,
    @Body() createAccountDto: CreateAccountDto,
  ) {
    const userId: string = request['user'].id;
    return this.accountsService.create(createAccountDto, userId);
  }

  @Get('/user')
  findAll(@Req() request: Request) {
    const userId: string = request['user'].id;
    return this.accountsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Req() request: Request, @Param('id') id: string) {
    const userId: string = request['user'].id;
    return this.accountsService.findOne(id, userId); 
  }

  @Patch(':id')
  update(
    @Req() request: Request,
    @Param('id') id: string,
    @Body() updateAccountDto: UpdateAccountDto,
  ) {
    const userId: string = request['user'].id;
    return this.accountsService.update(id, userId, updateAccountDto);
  }

  @Delete(':id')
  remove(@Req() request: Request, @Param('id') id: string) {
    const userId: string = request['user'].id;
    return this.accountsService.remove(id, userId);
  }
}