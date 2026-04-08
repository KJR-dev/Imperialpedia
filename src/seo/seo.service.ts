import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';

@Injectable()
export class SeoService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * GET /api/seo/index-status
   * Returns all pages with their indexing status and any SEO issues.
   */
  async getIndexStatus() {
    return this.prisma.seo.findMany({
      orderBy: { pageUrl: 'asc' },
    });
  }

  /**
   * GET /api/seo/sitemap
   * Generates a sitemap structure from all published articles + categories.
   */
  async getSitemap() {
    const [articles, categories, glossary] = await Promise.all([
      this.prisma.article.findMany({
        where: { status: 'PUBLISHED' },
        select: { slug: true, updatedAt: true, title: true },
        orderBy: { updatedAt: 'desc' },
      }),
      this.prisma.category.findMany({
        select: { slug: true, createdAt: true, name: true },
        orderBy: { name: 'asc' },
      }),
      this.prisma.glossary.findMany({
        select: { slug: true, createdAt: true, term: true },
        orderBy: { term: 'asc' },
      }),
    ]);

    return {
      generatedAt: new Date().toISOString(),
      urls: [
        ...articles.map((a) => ({
          loc: `/articles/${a.slug}`,
          lastmod: a.updatedAt.toISOString(),
          priority: 0.8,
          title: a.title,
        })),
        ...categories.map((c) => ({
          loc: `/categories/${c.slug}`,
          lastmod: c.createdAt.toISOString(),
          priority: 0.6,
          title: c.name,
        })),
        ...glossary.map((g) => ({
          loc: `/glossary/${g.slug}`,
          lastmod: g.createdAt.toISOString(),
          priority: 0.5,
          title: g.term,
        })),
      ],
    };
  }
}
