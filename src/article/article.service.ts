import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticleService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.article.findMany({
      include: { category: true, tags: true, author: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const article = await this.prisma.article.findUnique({
      where: { id },
      include: { category: true, tags: true, author: { select: { id: true, name: true, email: true } } },
    });
    if (!article) throw new NotFoundException(`Article #${id} not found`);
    return article;
  }

  async create(authorId: number, dto: CreateArticleDto) {
    const { tagIds, ...data } = dto;
    return this.prisma.article.create({
      data: {
        ...data,
        authorId,
        tags: tagIds?.length ? { connect: tagIds.map((id) => ({ id })) } : undefined,
      },
      include: { category: true, tags: true, author: { select: { id: true, name: true, email: true } } },
    });
  }

  async update(id: number, dto: UpdateArticleDto) {
    await this.findOne(id); // throws if not found
    const { tagIds, ...data } = dto;
    return this.prisma.article.update({
      where: { id },
      data: {
        ...data,
        tags: tagIds ? { set: tagIds.map((tid) => ({ id: tid })) } : undefined,
      },
      include: { category: true, tags: true, author: { select: { id: true, name: true, email: true } } },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.article.delete({ where: { id } });
  }
}
