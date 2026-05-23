import { IsEmail, IsString, IsStrongPassword, Length,  } from "class-validator";

export class CreateUserDto {
    @IsString()
    @Length(3 , 100)
    username : string

    @IsEmail()
    email : string

    @IsStrongPassword()
    password : string
}
