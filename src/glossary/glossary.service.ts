import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { CreateGlossaryDto } from './dto/create-glossary.dto';
import { UpdateGlossaryDto } from './dto/update-glossary.dto';

@Injectable()
export class GlossaryService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.glossary.findMany({
      include: { relatedTo: true, relatedFrom: true },
      orderBy: { term: 'asc' },
    });
  }

  async findOne(id: number) {
    const entry = await this.prisma.glossary.findUnique({
      where: { id },
      include: { relatedTo: true, relatedFrom: true },
    });
    if (!entry) throw new NotFoundException(`Glossary #${id} not found`);
    return entry;
  }

  async create(dto: CreateGlossaryDto) {
    const { relatedTermIds, ...data } = dto;
    return this.prisma.glossary.create({
      data: {
        ...data,
        relatedTo: relatedTermIds?.length
          ? { connect: relatedTermIds.map((id) => ({ id })) }
          : undefined,
      },
      include: { relatedTo: true, relatedFrom: true },
    });
  }

  async update(id: number, dto: UpdateGlossaryDto) {
    await this.findOne(id);
    const { relatedTermIds, ...data } = dto;
    return this.prisma.glossary.update({
      where: { id },
      data: {
        ...data,
        relatedTo: relatedTermIds
          ? { set: relatedTermIds.map((tid) => ({ id: tid })) }
          : undefined,
      },
      include: { relatedTo: true, relatedFrom: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.glossary.delete({ where: { id } });
  }
}
