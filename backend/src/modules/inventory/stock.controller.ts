import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { StockService } from './stock.service';
import { UpdateStockDto } from './dto/warehouse.dto';

@ApiTags('Inventory - Stock Tracking')
@Controller('inventory/stock')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post('update')
  @ApiOperation({ summary: 'Update stock levels for a product in a warehouse' })
  async updateStock(@Body() dto: UpdateStockDto) {
    const data = await this.stockService.updateStock(dto);
    return { message: 'Stock level updated', data };
  }

  @Get('alerts')
  @ApiOperation({ summary: 'Get products with low stock levels' })
  async getAlerts() {
    const data = await this.stockService.getLowStockAlerts();
    return { message: 'Stock alerts retrieved', data };
  }

  @Get('warehouse/:id')
  @ApiOperation({ summary: 'Get all stock for a specific warehouse' })
  async getByWarehouse(@Param('id') id: string) {
    const data = await this.stockService.getInventoryByWarehouse(id);
    return { message: 'Warehouse inventory retrieved', data };
  }
}
