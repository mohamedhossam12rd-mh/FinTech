import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Account } from './entities/account.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account)
    private accountRepositry: Repository<Account>,
  ) {}

  async create(createAccountDto: CreateAccountDto, userId: string) {
    const account = this.accountRepositry.create({
      ...createAccountDto,
      user: { id: userId }, // ✅ no extra query
    });

    return this.accountRepositry.save(account);
  }

  findAll(userId: string) {
    return this.accountRepositry.find({
      where: { user: { id: userId } },
      relations: ['transactions', 'statements'], // ✅ fixed spelling
    });
  }

  async findOne(id: string, userId: string) {
    const account = await this.accountRepositry.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!account) throw new NotFoundException('Account Not Found');

    if (account.user.id !== userId) {
      throw new ForbiddenException('Access Denied');
    }

    return account;
  }

  async update(id: string, userId: string, updateAccountDto: UpdateAccountDto) {
    const account = await this.findOne(id, userId);
    Object.assign(account, updateAccountDto);
    return this.accountRepositry.save(account);
  }

  async remove(id: string, userId: string) {
    const account = await this.findOne(id, userId);
    return this.accountRepositry.remove(account);
  }
}