import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/modules/database/prisma.service';
import * as bcrypt from 'bcrypt';

describe('AuthModule (e2e)', () => {
  let app: INestApplication;
  
  // Mock data
  const mockUser = {
    id: 'user-uuid',
    email: 'admin@amdox.com',
    passwordHash: '', // Will be hashed in beforeAll
    firstName: 'System',
    lastName: 'Administrator',
    isActive: true,
    isMfaEnabled: false,
  };
  
  const mockTenant = {
    id: 'tenant-uuid',
    name: 'Amdox Global Inc.',
    slug: 'amdox-global',
    isActive: true,
  };

  const mockRole = {
    id: 'role-uuid',
    name: 'SuperAdmin',
    description: 'Global Admin',
  };

  const mockTenantUser = {
    id: 'tenant-user-uuid',
    tenantId: 'tenant-uuid',
    userId: 'user-uuid',
    roleId: 'role-uuid',
    tenant: mockTenant,
    role: {
      ...mockRole,
      permissions: [
        {
          permission: {
            name: 'read:inventory',
          },
        },
      ],
    },
  };

  const mockRefreshToken = {
    id: 'token-uuid',
    token: 'refresh-token-uuid',
    userId: 'user-uuid',
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
    revoked: false,
    user: mockUser,
  };

  const prismaServiceMock = {
    user: {
      findUnique: jest.fn().mockImplementation(({ where }) => {
        if (where.email === mockUser.email || where.id === mockUser.id) {
          return mockUser;
        }
        return null;
      }),
      upsert: jest.fn().mockResolvedValue(mockUser),
    },
    tenant: {
      findFirst: jest.fn().mockResolvedValue(mockTenant),
    },
    role: {
      findFirst: jest.fn().mockResolvedValue(mockRole),
    },
    rolePermission: {
      findMany: jest.fn().mockResolvedValue([
        { permission: { name: 'read:inventory' } },
        { permission: { name: 'write:inventory' } },
      ]),
    },
    tenantUser: {
      findFirst: jest.fn().mockResolvedValue(mockTenantUser),
      findMany: jest.fn().mockResolvedValue([mockTenantUser]),
    },
    refreshToken: {
      create: jest.fn().mockResolvedValue(mockRefreshToken),
      findUnique: jest.fn().mockImplementation(({ where }) => {
        if (where.token === mockRefreshToken.token) {
          return mockRefreshToken;
        }
        return null;
      }),
      update: jest.fn().mockResolvedValue(mockRefreshToken),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
    },
  };

  beforeAll(async () => {
    mockUser.passwordHash = await bcrypt.hash('Admin@123', 10);

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaServiceMock)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /auth/login', () => {
    it('should successfully authenticate user and return tokens', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@amdox.com',
          password: 'Admin@123',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('accessToken');
          expect(res.body).toHaveProperty('refreshToken');
          expect(res.body.user.email).toBe('admin@amdox.com');
          expect(res.body.activeTenant.role).toBe('SuperAdmin');
        });
    });

    it('should reject invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@amdox.com',
          password: 'wrong-password',
        })
        .expect(401);
    });
  });

  describe('POST /auth/refresh', () => {
    it('should return new access and refresh tokens', () => {
      return request(app.getHttpServer())
        .post('/auth/refresh')
        .send({
          refreshToken: 'refresh-token-uuid',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('accessToken');
          expect(res.body).toHaveProperty('refreshToken');
        });
    });
  });

  describe('GET /auth/me', () => {
    it('should block requests without JWT token', () => {
      return request(app.getHttpServer())
        .get('/auth/me')
        .expect(401);
    });

    it('should return profile information when valid JWT is provided', async () => {
      // Step 1: Login to get token
      const loginRes = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@amdox.com',
          password: 'Admin@123',
        });
      
      const token = loginRes.body.accessToken;

      // Step 2: Use token
      return request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${token}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.user.email).toBe('admin@amdox.com');
          expect(res.body.activeTenant.name).toBe('Amdox Global Inc.');
          expect(res.body.activeTenant.role).toBe('SuperAdmin');
        });
    });
  });

  describe('GET /auth/tenants', () => {
    it('should return user tenants list with token', async () => {
      const loginRes = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@amdox.com',
          password: 'Admin@123',
        });
      
      const token = loginRes.body.accessToken;

      return request(app.getHttpServer())
        .get('/auth/tenants')
        .set('Authorization', `Bearer ${token}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body[0].name).toBe('Amdox Global Inc.');
          expect(res.body[0].role).toBe('SuperAdmin');
        });
    });
  });
});
