import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import request from 'supertest';
import {
  PostgreSqlContainer,
  StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';
import { PrismaClient } from '@prisma/client';
import { execSync } from 'child_process';

describe('UserController (e2e)', () => {
  let app: INestApplication;
  let container: StartedPostgreSqlContainer;
  let prisma: PrismaClient;

  jest.setTimeout(60000);

  beforeAll(async () => {
    container = await new PostgreSqlContainer('postgres:16')
      .withDatabase('gamification_system')
      .withUsername('postgres')
      .withPassword('03juny2007')
      .start();

    process.env.DATABASE_URL = container.getConnectionUri();

    prisma = new PrismaClient();
    await prisma.$connect();
    await prisma.$executeRawUnsafe(
      `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`,
    );
    await prisma.$disconnect();

    execSync('npx prisma db push', {
      stdio: 'inherit',
      env: {
        ...process.env,
        DATABASE_URL: container.getConnectionUri(),
      },
    });

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
    if (container) {
      await container.stop();
    }
  });

  it('/users/create (POST)', async () => {
    const res = await request(app.getHttpServer()).post('/users/create').send({
      username: 'testuser',
      email: 'test@example.com',
    });

    expect(res.status).toBe(201);
    expect(res.body.username).toBe('testuser');
  });

  it('/users/all (GET)', async () => {
    const res = await request(app.getHttpServer()).get('/users/all');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
