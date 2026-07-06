import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginAuthDto } from './dto/login-auth.dto';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(user: LoginAuthDto) {
    const payload = {
      email: user.email,
      id: 1,
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
    };
  }
}