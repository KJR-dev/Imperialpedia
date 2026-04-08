import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { Roles } from 'src/auth/decorators/roles.decorator';
import type { JwtPayload } from 'src/auth/interfaces/jwt-payload.interface';
import { Role } from 'src/generated/prisma/enums';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@ApiTags('Articles')
@ApiBearerAuth()
@Controller('api/articles')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Get()
  @ApiOperation({ summary: 'Get all articles' })
  async findAll() {
    return this.articleService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get article by ID' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.articleService.findOne(id);
  }

  @Post()
  @Roles(Role.ADMIN, Role.EDITOR, Role.WRITER)
  @ApiOperation({ summary: 'Create a new article' })
  async create(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateArticleDto,
  ) {
    return this.articleService.create(user.id, dto);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.EDITOR, Role.WRITER)
  @ApiOperation({ summary: 'Update an article' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateArticleDto,
  ) {
    return this.articleService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Delete an article' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.articleService.remove(id);
    return { message: 'Article deleted successfully' };
  }
}
