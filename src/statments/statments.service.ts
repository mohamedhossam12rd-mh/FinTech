import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStatmentDto } from './dto/create-statment.dto';
import { UpdateStatmentDto } from './dto/update-statment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Statment } from './entities/statment.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Account } from 'src/accounts/entities/account.entity';

@Injectable()
export class StatmentsService {
  constructor(@InjectRepository(Statment) private readonly statmentRepo : Repository<Statment>){}

create(
  createStatmentDto: CreateStatmentDto,
  user: User,
  account: Account,
) {
  const statment = this.statmentRepo.create({
    ...createStatmentDto,
    user,
    account,
  });

  return this.statmentRepo.save(statment);
}

findAll(userId: string) {
  return this.statmentRepo.find({
    where: {
      user: { id: userId },
    },
  });
}

async findOne(id: string, userId: string) {
  const statement = await this.statmentRepo.findOne({
    where: {
      id,
      user: { id: userId },
    },
    relations: ['user'],
  });

  if (!statement) {
    throw new NotFoundException('Statement Not Found');
  }

  return statement;
}
async update(id: string, userId: string, updateStatmentDto: UpdateStatmentDto) {
  const statement = await this.findOne(id, userId);

  Object.assign(statement, updateStatmentDto);

  return this.statmentRepo.save(statement);
}

  async remove( userId: string, id: string) {
    const statement = await this.findOne(id, userId);

    return this.statmentRepo.remove(statement)
  }
}
