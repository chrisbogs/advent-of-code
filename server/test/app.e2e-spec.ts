import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('NestJS API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('GET /health returns a healthy status', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('GET /Year/:year/:day/:part returns a computed puzzle result', () => {
    return request(app.getHttpServer())
      .get('/Year/2026/1/1')
      .expect(200)
      .expect('Content-Type', /text\/plain/)
      .expect(({ text }) => {
        expect(text).toBe('0');
      });
  });

  it('GET /Year/2015/1/1 runs a migrated solver with puzzle input', () => {
    return request(app.getHttpServer())
      .get('/Year/2015/1/1')
      .expect(200)
      .expect('Content-Type', /text\/plain/)
      .expect(({ text }) => {
        expect(text).toMatch(/^-?\d+$/);
      });
  });

  it('rejects invalid puzzle parameters', () => {
    return request(app.getHttpServer()).get('/Year/2026/1/3').expect(400);
  });

  it('rejects day 25 part 2', () => {
    return request(app.getHttpServer()).get('/Year/2026/25/2').expect(400);
  });

  it('returns not found when puzzle input is missing', () => {
    return request(app.getHttpServer()).get('/Year/2026/13/1').expect(404);
  });

  it('GET /api/FileReader/:year/:day returns input lines', () => {
    return request(app.getHttpServer())
      .get('/api/FileReader/2015/1')
      .expect(200)
      .expect(({ body }) => {
        const input: unknown = body;
        expect(Array.isArray(input)).toBe(true);
        if (Array.isArray(input)) {
          expect(input.length).toBeGreaterThan(0);
        }
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
