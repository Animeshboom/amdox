import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ReportingService } from './reporting.service';

@ApiTags('Reporting & Analytics')
@Controller('reporting')
export class ReportingController {
  constructor(private readonly reportingService: ReportingService) {}

  @Get('dashboard/kpis')
  @ApiOperation({ summary: 'Get dashboard KPI metrics' })
  async getKPIs() {
    const data = await this.reportingService.getDashboardKPIs();
    return { message: 'KPIs retrieved successfully', data };
  }

  @Get('inventory/summary')
  @ApiOperation({ summary: 'Get inventory summary report' })
  async getInventorySummary() {
    const data = await this.reportingService.getInventorySummary();
    return { message: 'Inventory summary retrieved successfully', data };
  }

  @Get('vendors/top-performers')
  @ApiOperation({ summary: 'Get top performing vendors' })
  async getVendorPerformance() {
    const data = await this.reportingService.getVendorPerformance();
    return { message: 'Vendor performance retrieved successfully', data };
  }
}
