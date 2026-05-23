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
import { StatmentsService } from './statments.service';
import { CreateStatmentDto } from './dto/create-statment.dto';
import { UpdateStatmentDto } from './dto/update-statment.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { UsersService } from 'src/users/users.service';
import { AccountsService } from 'src/accounts/accounts.service';

@UseGuards(AuthGuard)
@Controller('statments')
export class StatmentsController {
  constructor(
    private readonly statmentsService: StatmentsService,
    private readonly userSrvice: UsersService,
    private readonly accountService: AccountsService,
  ) {}

@Post()
async create(
  @Req() request: Request,
  @Body() createStatmentDto: CreateStatmentDto,
) {
  const userId = request["user"].id;

  const user = await this.userSrvice.findOne(userId);

  const account = await this.accountService.findOne(
    createStatmentDto.accountId,
    userId,
  );

  return this.statmentsService.create(createStatmentDto, user, account);
}

  @Get()
  findAll(@Req() request: Request) {
      const userId = request["user"].id;
    return this.statmentsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Req() request: Request , @Param('id') id: string) {
      const userId = request["user"].id;
    return this.statmentsService.findOne(id , userId);
  }

  @Patch(':id')
  update(
    @Req() request : Request,
    @Param('id') id: string,
    @Body() updateStatmentDto: UpdateStatmentDto,
  ) {
    const userId = request["user"].id
    return this.statmentsService.update(id,userId, updateStatmentDto);
  }

  @Delete(':id')
  remove(@Req() request : Request, @Param('id') id: string) {
    const userId = request["user"].id
    return this.statmentsService.remove(id , userId);
  }
}
