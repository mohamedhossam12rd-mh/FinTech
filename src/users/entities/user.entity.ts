import { Exclude } from 'class-transformer';
import { Account } from 'src/accounts/entities/account.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Transaction } from 'src/transactions/entities/transaction.entity';
import { Statment } from 'src/statments/entities/statment.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false, length: 50 })
  username: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: false })
  // @Exclude()
  password: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updateAt: Date;

  @OneToMany(() => Account, (account) => account.user , {cascade : true})
  accounts: Account[];

  @OneToMany(() => Transaction, (transaction) => transaction.user)
  transactions: Transaction[];

  @OneToMany(()=>Statment , (statment)=>statment.user , {cascade : true})
  statments : Statment[]

  // @BeforeInsert()
  // async hashPassword() {
  //   this.password = await bycrpt.hash(this.password, 12);
  // }
}
