import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { TransactionType } from "../enum/transaction.type.enum";
import { Account } from "src/accounts/entities/account.entity";
import { User } from "src/users/entities/user.entity";
import { Statment } from "src/statments/entities/statment.entity";

@Entity("transactions")
export class Transaction {
    @PrimaryGeneratedColumn("uuid")
    id : string

    @Column({type : "decimal" , precision : 15 , scale : 2 , nullable : false})
    amount : number

    @Column({type : "enum" , enum : [TransactionType.INCOME , TransactionType.EXPENSE]})
    type : TransactionType

    @Column({nullable : false})
    note : string

    @Column({nullable : false , type : "date"})
    date : Date

    @ManyToOne(()=>Account , (account)=>account.transactions , {onDelete : "CASCADE"})
    account : Account

    @ManyToOne(()=>User , (user)=>user.transactions)
    user : User

    @ManyToOne(()=>Statment , (statment)=>statment.transaction)
    statment : Statment

    @CreateDateColumn()
    createdAt : Date
    
    @UpdateDateColumn()
    updatedAt : Date
}
