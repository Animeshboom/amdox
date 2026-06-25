import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { UpdateStockDto } from './dto/warehouse.dto';

@Injectable()
export class StockService {
  constructor(private prisma: PrismaService) {}

  async updateStock(dto: UpdateStockDto) {
    const stock = await this.prisma.stock.upsert({
      where: {
        productId_warehouseId: {
          productId: dto.productId,
          warehouseId: dto.warehouseId,
        },
      },
      update: {
        quantity: dto.quantity,
        reorderLevel: dto.reorderLevel ?? undefined,
      },
      create: {
        productId: dto.productId,
        warehouseId: dto.warehouseId,
        quantity: dto.quantity,
        reorderLevel: dto.reorderLevel ?? 10,
      },
    });

    return stock;
  }

  async getLowStockAlerts() {
    return this.prisma.stock.findMany({
      where: {
        quantity: { lte: this.prisma.stock.fields.reorderLevel as any },
      },
      include: {
        product: true,
        warehouse: true,
      },
    });
  }

  async getInventoryByWarehouse(warehouseId: string) {
    return this.prisma.stock.findMany({
      where: { warehouseId },
      include: { product: true },
    });
  }
}
