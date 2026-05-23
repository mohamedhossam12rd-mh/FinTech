import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { LoginDto } from './dto/login-dto';
import { RegisterDto } from './dto/register-dto';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

async login(loginDto: LoginDto) {
  const user = await this.userService.findByEmail(loginDto.email);
  console.log("Login DTO:", loginDto); 
  console.log("User from DB:", user);

  if (!user) {
    throw new BadRequestException('Invalid credentials');
  }

  const IsMatch = await bcrypt.compare(
    loginDto.password,
    user.password,
  );

  if (!IsMatch) {
    throw new BadRequestException('Invalid credentials');
  }
console.log("Password Match:", IsMatch);

  const token = this.jwtService.sign({
    id: user.id,
  });

  return {token};
}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.userService.findByEmail(registerDto.email);

    if (existingUser) {
      throw new ConflictException('User already exists');
    }
    
    const hashPassword = await bcrypt.hash(registerDto.password, 12);

    const newUser = await this.userService.create({
      ...registerDto,
      password: hashPassword,
    });

    const token = this.jwtService.sign({ id: newUser.id });

    return {
      access_token: token,
    };
  }

  verify(userId: string) {
    return this.userService.findOne(userId);
  }
}

