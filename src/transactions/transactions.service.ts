import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction } from './entities/transaction.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Account } from 'src/accounts/entities/account.entity';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRpo: Repository<Transaction>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Account)
    private accountRepo: Repository<Account>,
  ) {}

  async create(createTransactionDto: CreateTransactionDto, userId: string) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });
    if (!user) throw new NotFoundException('User Not Found');

    const account = await this.accountRepo.findOne({
      where: { id: createTransactionDto.accountId },
      relations: ['user'],
    });
    if (!account) throw new NotFoundException('Account Not Found');

    if (account.user.id !== userId) {
      throw new NotFoundException('Account does not belong to this user');
    }

    const ts = this.transactionRpo.create({
      ...createTransactionDto,
      user,
      account,
    });

    return this.transactionRpo.save(ts);
  }

  findAll(userId: string) {
    return this.transactionRpo.find({
      where: { user: { id: userId } },
      relations: ['account' , "user"],
    });
  }

  async findOne(id: string, userId: string) {
    const transaction = await this.transactionRpo.findOne({
      where: { id, user: { id: userId } },
      relations: ['account', 'user'],
    });

    if (!transaction) throw new NotFoundException('Transaction Not Found');

    if (transaction.user.id !== userId) {
      throw new ForbiddenException('Access Denide');
    }

    return transaction;
  }

  async update(
    id: string,
    userId: string,
    updateTransactionDto: UpdateTransactionDto,
  ) {
    const transaction = await this.findOne(id, userId);

    Object.assign(transaction, updateTransactionDto);

    return this.transactionRpo.save(transaction);
  }

  async remove(id: string, userId: string) {
    const transaction = await this.findOne(id, userId);
    return this.transactionRpo.remove(transaction);
  }
}
