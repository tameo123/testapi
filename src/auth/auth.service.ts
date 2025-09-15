// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { users } from './mock-users';

@Injectable()
export class AuthService {
  async validateUser(email: string, password: string) {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return null;
    return { id: user.id, email: user.email, name: user.name };
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Trả về token giả
    return {
      access_token: 'mock-jwt-token',
      user,
    };
  }
}
