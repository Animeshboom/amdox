import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bull';
import { DatabaseModule } from './modules/database/database.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { VendorModule } from './modules/vendor/vendor.module';
import { NotificationModule } from './modules/notification/notification.module';
import { ReportingModule } from './modules/reporting/reporting.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // BullModule.forRoot({
    //   redis: {
    //     host: process.env.REDIS_HOST || 'localhost',
    //     port: parseInt(process.env.REDIS_PORT) || 6379,
    //   },
    // }),
    DatabaseModule,
    AuthModule,
    InventoryModule,
    VendorModule,
    NotificationModule,
    ReportingModule,
  ],
})
export class AppModule {}
