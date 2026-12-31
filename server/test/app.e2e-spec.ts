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

  it('GET /Year/:year/:day/:part reports pending solver migration', () => {
    return request(app.getHttpServer())
      .get('/Year/2026/1/1')
      .expect(501)
      .expect(({ body }) => {
        const error: unknown = body;
        expect(error).toMatchObject({
          message:
            'Puzzle solutions are not implemented in the NestJS server yet.',
        });
      });
  });

  it('rejects invalid puzzle parameters', () => {
    return request(app.getHttpServer()).get('/Year/2026/1/3').expect(400);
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
