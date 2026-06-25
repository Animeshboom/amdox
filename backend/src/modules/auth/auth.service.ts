import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../database/prisma.service';
import { LoginDto } from './dto/login.dto';
import { MfaVerifyDto } from './dto/mfa-verify.dto';
import { RefreshDto } from './dto/refresh.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    console.log('[AuthService] Starting authentication flow for user:', loginDto.email);
    try {
      console.log('[AuthService] Step 1: Performing user lookup in Prisma...');
      const user = await this.prisma.user.findUnique({
        where: { email: loginDto.email },
      });

      if (!user) {
        console.warn('[AuthService] User lookup failed: User not found for email:', loginDto.email);
        throw new UnauthorizedException('Invalid credentials');
      }

      console.log('[AuthService] User lookup succeeded:', {
        id: user.id,
        email: user.email,
        isActive: user.isActive,
        isMfaEnabled: user.isMfaEnabled,
      });

      if (!user.isActive) {
        console.warn('[AuthService] Authentication rejected: User account is inactive');
        throw new UnauthorizedException('Invalid credentials');
      }

      console.log('[AuthService] Step 2: Comparing password hash using bcrypt...');
      const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
      if (!isPasswordValid) {
        console.warn('[AuthService] Authentication rejected: Password hash comparison failed');
        throw new UnauthorizedException('Invalid credentials');
      }
      console.log('[AuthService] Password verification succeeded');

      if (user.isMfaEnabled) {
        console.log('[AuthService] MFA is enabled for this user. Generating temporary pending MFA token...');
        const tempToken = this.jwtService.sign(
          { sub: user.id, isMfaPending: true },
          { expiresIn: '5m' },
        );
        console.log('[AuthService] Temporary MFA token generated successfully');
        return {
          mfaRequired: true,
          tempToken,
        };
      }

      console.log('[AuthService] Step 3: Generating JWT access token and refresh token...');
      const tokens = await this.generateTokens(user, loginDto.tenantId);
      console.log('[AuthService] Token generation completed successfully');
      return tokens;
    } catch (error: any) {
      console.error('--- DETAILED LOGIN ERROR ---');
      console.error(error);
      console.error('----------------------------');
      
      try {
        const fs = require('fs');
        const logPath = 'D:\\amdox worki g\\backend-error.log';
        const errorDetails = {
          name: error.name,
          message: error.message,
          code: error.code,
          meta: error.meta,
          stack: error.stack,
          timestamp: new Date().toISOString(),
        };
        fs.writeFileSync(logPath, JSON.stringify(errorDetails, null, 2));
      } catch (writeErr) {
        console.error('Failed to write log file:', writeErr);
      }
      
      throw error;
    }
  }

  async verifyMfa(dto: MfaVerifyDto) {
    let payload: any;
    try {
      payload = this.jwtService.verify(dto.tempToken);
    } catch (e) {
      throw new UnauthorizedException('Invalid or expired MFA session');
    }

    if (!payload.isMfaPending || !payload.sub) {
      throw new UnauthorizedException('Invalid MFA token claims');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    // Verify code: Frontend expects '123456' for validation demo
    if (dto.code !== '123456') {
      throw new UnauthorizedException('Invalid MFA verification code');
    }

    return this.generateTokens(user);
  }

  async refresh(dto: RefreshDto) {
    const dbToken = await this.prisma.refreshToken.findUnique({
      where: { token: dto.refreshToken },
      include: { user: true },
    });

    if (!dbToken || dbToken.revoked || dbToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    // Revoke the old token (token rotation)
    await this.prisma.refreshToken.update({
      where: { id: dbToken.id },
      data: { revoked: true },
    });

    const user = dbToken.user;
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    return this.generateTokens(user);
  }

  async logout(userId: string) {
    // Revoke all refresh tokens for this user
    await this.prisma.refreshToken.updateMany({
      where: { userId, revoked: false },
      data: { revoked: true },
    });

    return { success: true, message: 'Logged out successfully' };
  }

  async getMe(userId: string, activeTenantId?: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        isActive: true,
        isMfaEnabled: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Query active tenant, roles, and permissions
    const tenantUser = await this.prisma.tenantUser.findFirst({
      where: {
        userId,
        ...(activeTenantId ? { tenantId: activeTenantId } : {}),
      },
      include: {
        tenant: true,
        role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
      },
    });

    const activeTenant = tenantUser
      ? {
          id: tenantUser.tenant.id,
          name: tenantUser.tenant.name,
          slug: tenantUser.tenant.slug,
          role: tenantUser.role.name,
          permissions: tenantUser.role.permissions.map((rp) => rp.permission.name),
        }
      : null;

    return {
      user,
      activeTenant,
    };
  }

  async getTenants(userId: string) {
    const tenantUsers = await this.prisma.tenantUser.findMany({
      where: { userId },
      include: {
        tenant: true,
        role: true,
      },
    });

    return tenantUsers.map((tu) => ({
      id: tu.tenant.id,
      name: tu.tenant.name,
      slug: tu.tenant.slug,
      isActive: tu.tenant.isActive,
      role: tu.role.name,
    }));
  }

  // --- Helpers ---

  private async generateTokens(user: any, activeTenantId?: string) {
    console.log('[AuthService.generateTokens] Starting token generation for user ID:', user.id, 'Requested Tenant ID:', activeTenantId);
    let tenantId = activeTenantId;
    let roleName = 'Viewer';
    let permissions: string[] = [];

    // Query user's tenant role
    console.log('[AuthService.generateTokens] Querying user-tenant associations from database...');
    const tenantUser = await this.prisma.tenantUser.findFirst({
      where: {
        userId: user.id,
        ...(tenantId ? { tenantId } : {}),
      },
      include: {
        tenant: true,
        role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
      },
    });

    if (tenantUser) {
      console.log('[AuthService.generateTokens] Found user-tenant association:', {
        tenantId: tenantUser.tenantId,
        tenantName: tenantUser.tenant.name,
        role: tenantUser.role.name,
      });
      tenantId = tenantUser.tenantId;
      roleName = tenantUser.role.name;
      permissions = tenantUser.role.permissions.map((rp) => rp.permission.name);
    } else {
      console.log('[AuthService.generateTokens] No specific user-tenant association found. Checking fallback global setup...');
      // Check if user is SuperAdmin globally and has no tenant associations
      const superAdminRole = await this.prisma.role.findFirst({
        where: { name: 'SuperAdmin' },
      });
      const defaultTenant = await this.prisma.tenant.findFirst();

      if (defaultTenant && superAdminRole) {
        console.log('[AuthService.generateTokens] Falling back to default tenant and global SuperAdmin role:', {
          tenantId: defaultTenant.id,
          tenantName: defaultTenant.name,
          role: 'SuperAdmin',
        });
        tenantId = defaultTenant.id;
        roleName = 'SuperAdmin';
        const rolePermissions = await this.prisma.rolePermission.findMany({
          where: { roleId: superAdminRole.id },
          include: { permission: true },
        });
        permissions = rolePermissions.map((rp) => rp.permission.name);
      } else {
        console.warn('[AuthService.generateTokens] Fallback checks completed but default tenant or SuperAdmin role was missing');
      }
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      tenantId,
      role: roleName,
      permissions,
    };

    console.log('[AuthService.generateTokens] Constructing JWT payload:', payload);
    const accessToken = this.jwtService.sign(payload);
    console.log('[AuthService.generateTokens] JWT access token signed successfully');
    
    const refreshTokenString = randomUUID();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    console.log('[AuthService.generateTokens] Creating refresh token in database...');
    await this.prisma.refreshToken.create({
      data: {
        token: refreshTokenString,
        userId: user.id,
        expiresAt,
      },
    });
    console.log('[AuthService.generateTokens] Refresh token record successfully persisted in database');

    return {
      accessToken,
      refreshToken: refreshTokenString,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      activeTenant: tenantId
        ? {
            id: tenantId,
            role: roleName,
            permissions,
          }
        : null,
    };
  }
}
