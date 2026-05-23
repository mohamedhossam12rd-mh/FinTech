import { Module } from '@nestjs/common';
import { StatmentsService } from './statments.service';
import { StatmentsController } from './statments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Statment } from './entities/statment.entity';
import { AccountsModule } from 'src/accounts/accounts.module';
import { UsersModule } from 'src/users/users.module';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([Statment]),
    AccountsModule,
    UsersModule,
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: Number(process.env.JWT_EXPIRES_AT) },
    }),
  ],
  controllers: [StatmentsController],
  providers: [StatmentsService],
})
export class StatmentsModule {}
