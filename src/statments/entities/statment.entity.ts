import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { StatmentEnum } from '../enum/statment-enum';
import { Transaction } from 'src/transactions/entities/transaction.entity';
import { User } from 'src/users/entities/user.entity';
import { Account } from 'src/accounts/entities/account.entity';
import { StatmentStatus } from '../enum/statment-status-enum';

@Entity('bank_statment')
export class Statment {
  @PrimaryGeneratedColumn('uuid')
  id: string;


  @Column({nullable : false})
  title : string
  
  @Column({
    type: 'enum',
    enum: [StatmentEnum.BANK_ACCOUNT , StatmentEnum.CREDIT_CARD],
    nullable: false,
  })
  type: StatmentEnum;

  @Column({
    type: 'enum',
    enum: StatmentStatus,
    nullable: false,
    default : StatmentStatus.PENDING
  })
  status: StatmentStatus;

  @Column({nullable : false , type: 'decimal', precision: 15, scale: 2 , default : 0})
  openingBalance : number

  @Column({nullable : false , type: 'decimal', precision: 15, scale: 2 , default : 0})
  closingBalance : number

  @OneToMany(() => Transaction, (transaction) => transaction.statment)
  transaction: Transaction[];

  @ManyToOne(() => User, (user) => user.statments)
  user: User;

  @ManyToOne(() => Account, (account) => account.statements)
  account: Account;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
