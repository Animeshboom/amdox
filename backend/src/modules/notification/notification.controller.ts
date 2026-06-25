import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { NotificationService } from './notification.service';
import { CreateNotificationDto, NotificationPreferenceDto } from './dto/notification.dto';

@ApiTags('Notifications')
@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @ApiOperation({ summary: 'Send a notification' })
  async create(@Body() createNotificationDto: CreateNotificationDto) {
    const data = await this.notificationService.create(createNotificationDto);
    return { message: 'Notification sent', data };
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get notifications for a user' })
  async findAll(@Param('userId') userId: string, @Query() query: any) {
    const data = await this.notificationService.findAll(userId, query);
    return { message: 'Notifications retrieved', data };
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark notification as read' })
  async markAsRead(@Param('id') id: string) {
    const data = await this.notificationService.markAsRead(id);
    return { message: 'Notification marked as read', data };
  }

  @Patch('preferences/:userId')
  @ApiOperation({ summary: 'Update notification preferences' })
  async updatePreference(
    @Param('userId') userId: string,
    @Body() dto: NotificationPreferenceDto,
  ) {
    const data = await this.notificationService.updatePreference(userId, dto);
    return { message: 'Preferences updated', data };
  }
}
