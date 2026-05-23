import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';


@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private jwtService : JwtService){}
  canActivate(
    context: ExecutionContext,
  ): boolean {
    const request : Request = context.switchToHttp().getRequest()
    
    const authorization = request.headers?.authorization
    if(!authorization){
      throw new UnauthorizedException("Invalid Authorization Header")
    }
    const[type , token] = authorization.split(" ")

    if(type !== "Bearer" || !token) throw new UnauthorizedException("Invalid Authorization Header")

      try {
        const user = this.jwtService.verify(token)
        request["user"] = user
        return true
      } catch (error) {
        throw new UnauthorizedException("Invalid Authorization Header")
      }
  }
}
