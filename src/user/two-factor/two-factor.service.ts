import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { generateSecret, generateURI, verify } from 'otplib';
import QRCode from 'qrcode';
import { User } from '../entities/user.entity.js';

const ISSUER = 'TutorLink';
// Tolera el desfase de reloj entre el servidor y el teléfono (un período de 30 s).
const CLOCK_TOLERANCE_SECONDS = 30;

/** Segundo factor por TOTP (RFC 6238): Google Authenticator, Microsoft Authenticator, etc. */
@Injectable()
export class TwoFactorService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /** Genera un secreto nuevo. El 2FA NO queda activo hasta confirmar un código con `enable`. */
  async setup(userId: string) {
    const user = await this.findWithSecret(userId);
    if (user.twoFactorEnabled) {
      throw new BadRequestException('Two factor authentication is already enabled');
    }

    const secret = generateSecret();
    await this.userRepository.update(userId, { twoFactorSecret: secret });

    const otpauthUrl = generateURI({ issuer: ISSUER, label: user.email, secret });
    return { secret, otpauthUrl, qrCode: await QRCode.toDataURL(otpauthUrl) };
  }

  async enable(userId: string, code: string) {
    const user = await this.findWithSecret(userId);
    if (user.twoFactorEnabled) {
      throw new BadRequestException('Two factor authentication is already enabled');
    }
    if (!user.twoFactorSecret) {
      throw new BadRequestException('Run the two factor setup first');
    }
    await this.assertValidCode(user.twoFactorSecret, code);

    await this.userRepository.update(userId, { twoFactorEnabled: true });
    return { twoFactorEnabled: true };
  }

  async disable(userId: string, code: string) {
    const user = await this.findWithSecret(userId);
    if (!user.twoFactorEnabled || !user.twoFactorSecret) {
      throw new BadRequestException('Two factor authentication is not enabled');
    }
    await this.assertValidCode(user.twoFactorSecret, code);

    await this.userRepository.update(userId, { twoFactorEnabled: false, twoFactorSecret: null });
    return { twoFactorEnabled: false };
  }

  async isValidCode(secret: string, code: string) {
    const result = await verify({ secret, token: code, epochTolerance: CLOCK_TOLERANCE_SECONDS });
    return result.valid;
  }

  private async assertValidCode(secret: string, code: string) {
    if (!(await this.isValidCode(secret, code))) {
      throw new BadRequestException('Invalid two factor code');
    }
  }

  private async findWithSecret(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: { id: true, email: true, twoFactorEnabled: true, twoFactorSecret: true },
    });
    if (!user) throw new NotFoundException(`User with id ${userId} not found`);
    return user;
  }
}
