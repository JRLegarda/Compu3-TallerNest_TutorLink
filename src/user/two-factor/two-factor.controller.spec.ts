import { describe, expect, it, vi } from 'vitest';
import { User } from '../entities/user.entity.js';
import { TwoFactorController } from './two-factor.controller.js';

describe('TwoFactorController', () => {
  it('delegates to the service using the authenticated user', async () => {
    const service = { setup: vi.fn(), enable: vi.fn(), disable: vi.fn() };
    const controller = new TwoFactorController(service as never);
    const user = { id: 'user-1' } as User;

    await controller.setup(user);
    await controller.enable(user, { code: '123456' });
    await controller.disable(user, { code: '654321' });

    expect(service.setup).toHaveBeenCalledWith('user-1');
    expect(service.enable).toHaveBeenCalledWith('user-1', '123456');
    expect(service.disable).toHaveBeenCalledWith('user-1', '654321');
  });
});
