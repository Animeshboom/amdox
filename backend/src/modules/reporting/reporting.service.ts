import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ReportingService {
  constructor(private prisma: PrismaService) {}

  async getDashboardKPIs() {
    const [totalProducts, totalVendors, lowStockCount, totalPOAmount] = await Promise.all([
      this.prisma.product.count(),
      this.prisma.vendor.count(),
      this.prisma.stock.count({
        where: {
          quantity: { lte: this.prisma.stock.fields.reorderLevel as any },
        },
      }),
      this.prisma.purchaseOrder.aggregate({
        _sum: { totalAmount: true },
      }),
    ]);

    return {
      totalProducts,
      totalVendors,
      lowStockCount,
      totalSpend: totalPOAmount._sum.totalAmount || 0,
    };
  }

  async getInventorySummary() {
    const categories = await this.prisma.product.groupBy({
      by: ['category'],
      _count: { _all: true },
    });

    const stockLevels = await this.prisma.stock.aggregate({
      _sum: { quantity: true },
    });

    return {
      categoryDistribution: categories,
      totalItemsInStock: stockLevels._sum.quantity || 0,
    };
  }

  async getVendorPerformance() {
    const vendors = await this.prisma.vendor.findMany({
      select: {
        id: true,
        name: true,
        rating: true,
        _count: { select: { purchaseOrders: true } },
      },
      orderBy: { rating: 'desc' },
      take: 5,
    });

    return vendors;
  }
}
