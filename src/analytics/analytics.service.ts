import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * GET /api/analytics/visitors
   * Returns page view counts grouped by page, recent first.
   */
  async getVisitors() {
    const results = await this.prisma.analytics.groupBy({
      by: ['page'],
      _sum: { views: true },
      _count: { id: true },
      orderBy: { _sum: { views: 'desc' } },
    });

    return results.map((r) => ({
      page: r.page,
      totalViews: r._sum.views ?? 0,
      entries: r._count.id,
    }));
  }

  /**
   * GET /api/analytics/traffic
   * Returns daily traffic stats (views per day) for the last 30 days.
   */
  async getTraffic() {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const records = await this.prisma.analytics.findMany({
      where: { timestamp: { gte: thirtyDaysAgo } },
      orderBy: { timestamp: 'asc' },
    });

    // Group by date
    const dailyMap = new Map<string, number>();
    for (const record of records) {
      const day = record.timestamp.toISOString().slice(0, 10);
      dailyMap.set(day, (dailyMap.get(day) ?? 0) + record.views);
    }

    return {
      period: { from: thirtyDaysAgo.toISOString(), to: new Date().toISOString() },
      daily: Array.from(dailyMap.entries()).map(([date, views]) => ({
        date,
        views,
      })),
      totalViews: records.reduce((sum, r) => sum + r.views, 0),
    };
  }
}
