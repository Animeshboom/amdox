import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { StockController } from './stock.controller';
import { StockService } from './stock.service';

@Module({
  controllers: [ProductController, StockController],
  providers: [ProductService, StockService],
  exports: [ProductService, StockService],
})
export class InventoryModule {}
