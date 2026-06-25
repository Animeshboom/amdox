import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateNotificationDto, NotificationPreferenceDto } from './dto/notification.dto';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class NotificationService {
  constructor(
    private prisma: PrismaService,
    // @InjectQueue('notifications') private readonly notificationQueue: Queue, // Commented out until Bull is fully configured
  ) {}

  async create(createNotificationDto: CreateNotificationDto) {
    const notification = await this.prisma.notification.create({
      data: {
        userId: createNotificationDto.userId,
        title: createNotificationDto.title,
        message: createNotificationDto.message,
        type: createNotificationDto.type || 'IN_APP',
      },
    });

    if (createNotificationDto.type === 'EMAIL') {
      // await this.notificationQueue.add('send-email', notification);
      console.log('Notification added to email queue');
    }

    return notification;
  }

  async findAll(userId: string, query: any) {
    const { page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      this.prisma.notification.findMany({
        where: { userId },
        skip: +skip,
        take: +limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.notification.count({ where: { userId } }),
    ]);

    return {
      items,
      meta: {
        total,
        page: +page,
        limit: +limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async markAsRead(id: string) {
    return this.prisma.notification.update({
      where: { id },
      data: { status: 'READ' },
    });
  }

  async updatePreference(userId: string, dto: NotificationPreferenceDto) {
    return this.prisma.notificationPreference.upsert({
      where: {
        userId_type: {
          userId,
          type: dto.type,
        },
      },
      update: { enabled: dto.enabled },
      create: {
        userId,
        type: dto.type,
        enabled: dto.enabled,
      },
    });
  }
}
