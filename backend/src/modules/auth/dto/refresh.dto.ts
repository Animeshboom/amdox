import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class RefreshDto {
  @ApiProperty({ example: 'refresh-token-uuid-or-string', description: 'Active refresh token' })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
