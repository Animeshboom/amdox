import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { MfaVerifyDto } from './dto/mfa-verify.dto';
import { RefreshDto } from './dto/refresh.dto';
import { JwtAuthGuard, Public } from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';

@ApiTags('Authentication')
@Controller('auth')
@UseGuards(JwtAuthGuard)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'User login with email and password' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Login successful' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto) {
    console.log('[AuthController] Login request received for:', {
      email: loginDto.email,
      tenantId: loginDto.tenantId,
      timestamp: new Date().toISOString(),
    });
    try {
      const result = await this.authService.login(loginDto);
      console.log('[AuthController] Login successful for user:', loginDto.email);
      return result;
    } catch (error: any) {
      console.error('[AuthController] Login error for user:', loginDto.email, {
        message: error.message,
        name: error.name,
        stack: error.stack,
      });
      throw error;
    }
  }

  @Public()
  @Post('mfa/verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify MFA 6-digit code' })
  @ApiResponse({ status: HttpStatus.OK, description: 'MFA verified and tokens generated' })
  async verifyMfa(@Body() dto: MfaVerifyDto) {
    return this.authService.verifyMfa(dto);
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token using refresh token' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Tokens refreshed' })
  async refresh(@Body() dto: RefreshDto) {
    return this.authService.refresh(dto);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Logout and revoke refresh tokens' })
  async logout(@CurrentUser('userId') userId: string) {
    return this.authService.logout(userId);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current authenticated user profile and active tenant' })
  async getMe(
    @CurrentUser('userId') userId: string,
    @Query('tenantId') tenantId?: string,
  ) {
    return this.authService.getMe(userId, tenantId);
  }

  @Get('tenants')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all tenants associated with current user' })
  async getTenants(@CurrentUser('userId') userId: string) {
    return this.authService.getTenants(userId);
  }
}
