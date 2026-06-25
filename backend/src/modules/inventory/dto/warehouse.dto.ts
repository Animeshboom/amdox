import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, IsOptional, Min } from 'class-validator';

export class CreateWarehouseDto {
  @ApiProperty({ example: 'Main Hub' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'New York, USA' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiPropertyOptional({ example: 1000 })
  @IsInt()
  @IsOptional()
  @Min(0)
  capacity?: number;
}

export class UpdateStockDto {
  @ApiProperty({ example: 'product-uuid' })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({ example: 'warehouse-uuid' })
  @IsString()
  @IsNotEmpty()
  warehouseId: string;

  @ApiProperty({ example: 50 })
  @IsInt()
  @Min(0)
  quantity: number;

  @ApiPropertyOptional({ example: 10 })
  @IsInt()
  @IsOptional()
  @Min(0)
  reorderLevel?: number;
}
