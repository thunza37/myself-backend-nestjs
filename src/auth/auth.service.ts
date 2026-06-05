import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

export interface JwtPayload {
  sub: string;
  username: string;
  role: 'admin';
}

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Validates the single hardcoded admin (credentials live in .env) and
   * returns a signed JWT. There is only ever one user in this portfolio app.
   */
  login({ username, password }: LoginDto): { accessToken: string; user: { username: string; role: string } } {
    const adminUsername = this.configService.get<string>('ADMIN_USERNAME');
    const adminPassword = this.configService.get<string>('ADMIN_PASSWORD');

    const isValid = username === adminUsername && password === adminPassword;
    if (!isValid) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const payload: JwtPayload = {
      sub: 'admin',
      username,
      role: 'admin',
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: { username, role: 'admin' },
    };
  }
}
