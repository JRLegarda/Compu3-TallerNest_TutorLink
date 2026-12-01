import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { generate } from 'otplib';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from './../src/app.module.js';

// Flujo completo del segundo factor contra PostgreSQL real.
// Se ejecuta con: RUN_E2E=true npm run test:e2e
const enabled = process.env.RUN_E2E === 'true';

describe.skipIf(!enabled)('Two factor authentication (e2e)', () => {
  let app: INestApplication;
  const email = `dosfactores${Date.now()}@example.com`;
  const password = 'Secreta123';
  let token = '';
  let secret = '';

  const server = () => app.getHttpServer();
  const login = (twoFactorCode?: string) =>
    request(server()).post('/tutorlink/user/auth').send({ email, password, twoFactorCode });
  const authorized = (path: string) =>
    request(server()).post(`/tutorlink/user/2fa/${path}`).set('Authorization', `Bearer ${token}`);
  const wrongCode = async () => ((await generate({ secret })) === '000000' ? '111111' : '000000');

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('tutorlink');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();

    const res = await request(server())
      .post('/tutorlink/user/signup')
      .send({ email, password, fullName: 'Usuario Dos Factores' })
      .expect(201);
    token = res.body.token;
  });

  afterAll(async () => {
    await app?.close();
  });

  it('requires a session', async () => {
    await request(server()).post('/tutorlink/user/2fa/setup').expect(401);
  });

  it('sets up and enables 2FA only with a valid code', async () => {
    const setup = await authorized('setup').expect(200);
    secret = setup.body.secret;
    expect(setup.body.qrCode).toContain('data:image/png;base64,');

    await login().expect(201); // aún no está activo
    await authorized('enable').send({ code: 'abc' }).expect(400);
    await authorized('enable').send({ code: await wrongCode() }).expect(400);
    await authorized('enable').send({ code: await generate({ secret }) }).expect(200);
  });

  it('asks for the code at login and validates it', async () => {
    const missing = await login().expect(401);
    expect(missing.body.message).toBe('Two factor code required');

    const wrong = await login(await wrongCode()).expect(401);
    expect(wrong.body.message).toBe('Invalid two factor code');

    const ok = await login(await generate({ secret })).expect(201);
    token = ok.body.token;
    expect(ok.body.twoFactorEnabled).toBe(true);
    expect(ok.body.twoFactorSecret).toBeUndefined();

    const me = await request(server())
      .get('/tutorlink/user/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(me.body.twoFactorEnabled).toBe(true);
    expect(me.body.twoFactorSecret).toBeUndefined();
  });

  it('disables 2FA and allows logging in with the password only', async () => {
    await authorized('disable').send({ code: await generate({ secret }) }).expect(200);
    await login().expect(201);
  });
});
