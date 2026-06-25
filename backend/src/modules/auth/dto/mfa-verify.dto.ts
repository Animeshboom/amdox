import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class MfaVerifyDto {
  @ApiProperty({ example: '123456', description: 'MFA 6-digit verification code' })
  @IsString()
  @IsNotEmpty()
  @Length(6, 6)
  code: string;

  @ApiProperty({ example: 'temp-jwt-token-here', description: 'Temporary auth token provided during initial login' })
  @IsString()
  @IsNotEmpty()
  tempToken: string;
}
