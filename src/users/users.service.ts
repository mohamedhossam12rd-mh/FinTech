import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepositry : Repository<User>){}
  create(createUserDto: CreateUserDto) {
    const user = this.userRepositry.create(createUserDto)
    return this.userRepositry.save(user);
  }

  findAll() {
    return this.userRepositry.find({relations : ["accounts" , "transactions"]});
  }


async findOne(id: string) {
  const user = await this.userRepositry.findOneBy({ id })
  if(!user) throw new NotFoundException("Not Found User")
  return user;
}

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id)
    Object.assign(user , updateUserDto)
    return this.userRepositry.save(user);
  }

  async remove(id: string) {
    const user = await this.findOne(id)
    return this.userRepositry.remove(user);
  }

  async findByEmail(email : string){
    return this.userRepositry.findOneBy({email})
  }
}
