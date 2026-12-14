import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, timingSafeEqual } from 'crypto';

// Compares two strings in constant time (hashing first so lengths always match).
const safeEqual = (a: string, b: string) =>
  timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

@Injectable()
export class AuthService {
  constructor(
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
  ) {}

  // Single admin account, configured with ADMIN_EMAIL and ADMIN_PASSWORD.
  async login(email: string, password: string) {
    const adminEmail = this.config.getOrThrow<string>('ADMIN_EMAIL').trim().toLowerCase();
    const adminPassword = this.config.getOrThrow<string>('ADMIN_PASSWORD');

    const ok = safeEqual(email.trim().toLowerCase(), adminEmail) && safeEqual(password, adminPassword);
    if (!ok) throw new UnauthorizedException('Wrong email or password');

    const token = await this.jwt.signAsync({ sub: 'admin', email: adminEmail });
    return { token, email: adminEmail };
  }
}
