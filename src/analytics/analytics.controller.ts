import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';
import { AnalyticsService } from './analytics.service';

@ApiTags('Analytics')
@ApiBearerAuth()
@Controller('api/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('visitors')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get visitor stats grouped by page' })
  async getVisitors() {
    return this.analyticsService.getVisitors();
  }

  @Get('traffic')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get traffic data for the last 30 days' })
  async getTraffic() {
    return this.analyticsService.getTraffic();
  }
}
