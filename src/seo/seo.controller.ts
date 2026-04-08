import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';
import { SeoService } from './seo.service';

@ApiTags('SEO')
@ApiBearerAuth()
@Controller('api/seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get('index-status')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get SEO indexing status for all pages' })
  async getIndexStatus() {
    return this.seoService.getIndexStatus();
  }

  @Get('sitemap')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Generate sitemap data' })
  async getSitemap() {
    return this.seoService.getSitemap();
  }
}
