import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'AI Server Rack' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'SKU-001' })
  @IsString()
  @IsNotEmpty()
  sku: string;

  @ApiPropertyOptional({ example: 'High-performance AI processing rack' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 5000.00 })
  @IsNumber()
  price: number;

  @ApiProperty({ example: 'Hardware' })
  @IsString()
  @IsNotEmpty()
  category: string;
}

export class UpdateProductDto extends CreateProductDto {}
