import { BadRequestException, NotFoundException } from '@nestjs/common';
import { generate } from 'otplib';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TwoFactorService } from './two-factor.service.js';

describe('TwoFactorService', () => {
  // Repositorio en memoria con un único usuario, para recorrer setup -> enable -> disable.
  let stored: any;
  const repo = {
    findOne: vi.fn(async () => (stored ? { ...stored } : null)),
    update: vi.fn(async (_id: string, changes: object) => {
      Object.assign(stored, changes);
    }),
  };
  let service: TwoFactorService;

  const codeFor = (secret: string) => generate({ secret });
  const wrongCode = async (secret: string) => ((await codeFor(secret)) === '000000' ? '111111' : '000000');

  beforeEach(() => {
    vi.clearAllMocks();
    stored = { id: 'user-1', email: 'ana@example.com', twoFactorEnabled: false, twoFactorSecret: null };
    service = new TwoFactorService(repo as never);
  });

  it('creates a secret and a QR code without enabling 2FA yet', async () => {
    const result = await service.setup('user-1');

    expect(result.otpauthUrl).toContain('otpauth://totp/TutorLink');
    expect(result.otpauthUrl).toContain(result.secret);
    expect(result.qrCode.startsWith('data:image/png;base64,')).toBe(true);
    expect(stored).toMatchObject({ twoFactorSecret: result.secret, twoFactorEnabled: false });
  });

  it('enables 2FA only with a valid code, then disables it and removes the secret', async () => {
    const { secret } = await service.setup('user-1');

    await expect(service.enable('user-1', await wrongCode(secret))).rejects.toThrow('Invalid two factor code');
    expect(stored.twoFactorEnabled).toBe(false);

    await expect(service.enable('user-1', await codeFor(secret))).resolves.toEqual({ twoFactorEnabled: true });
    await expect(service.disable('user-1', await wrongCode(secret))).rejects.toThrow(BadRequestException);
    await expect(service.disable('user-1', await codeFor(secret))).resolves.toEqual({ twoFactorEnabled: false });
    expect(stored.twoFactorSecret).toBeNull();
  });

  it('rejects operations in the wrong state', async () => {
    await expect(service.enable('user-1', '123456')).rejects.toThrow('Run the two factor setup first');
    await expect(service.disable('user-1', '123456')).rejects.toThrow('not enabled');

    stored.twoFactorEnabled = true;
    stored.twoFactorSecret = 'SECRET';
    await expect(service.setup('user-1')).rejects.toThrow('already enabled');
    await expect(service.enable('user-1', '123456')).rejects.toThrow('already enabled');
  });

  it('fails when the user does not exist', async () => {
    stored = null;
    await expect(service.setup('missing')).rejects.toThrow(NotFoundException);
  });
});
