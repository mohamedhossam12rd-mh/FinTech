import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccountsModule } from './accounts/accounts.module';
import { User } from './users/entities/user.entity';
import { Account } from './accounts/entities/account.entity';
import { Transaction } from './transactions/entities/transaction.entity';
import { TransactionsModule } from './transactions/transactions.module';
import { AuthModule } from './auth/auth.module';
import { StatmentsModule } from './statments/statments.module';
import { Statment } from './statments/entities/statment.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),

      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,

      username: process.env.DB_USERNAME,
      type: 'mysql',

      entities: [User, Account, Transaction , Statment],
      synchronize: true,
    }),
    UsersModule,
    AccountsModule,
    TransactionsModule,
    AuthModule,
    StatmentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
