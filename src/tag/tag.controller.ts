import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';
import { TagService } from './tag.service';
import { CreateTagDto } from './dto/create-tag.dto';

@ApiTags('Tags')
@ApiBearerAuth()
@Controller('api/tags')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Get()
  @ApiOperation({ summary: 'Get all tags' })
  async findAll() {
    return this.tagService.findAll();
  }

  @Post()
  @Roles(Role.ADMIN, Role.EDITOR, Role.WRITER)
  @ApiOperation({ summary: 'Create a tag' })
  async create(@Body() dto: CreateTagDto) {
    return this.tagService.create(dto);
  }
}
