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
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';
import { GlossaryService } from './glossary.service';
import { CreateGlossaryDto } from './dto/create-glossary.dto';
import { UpdateGlossaryDto } from './dto/update-glossary.dto';

@ApiTags('Glossary')
@ApiBearerAuth()
@Controller('api/glossary')
export class GlossaryController {
  constructor(private readonly glossaryService: GlossaryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all glossary terms' })
  async findAll() {
    return this.glossaryService.findAll();
  }

  @Post()
  @Roles(Role.ADMIN, Role.EDITOR, Role.WRITER)
  @ApiOperation({ summary: 'Create a glossary entry' })
  async create(@Body() dto: CreateGlossaryDto) {
    return this.glossaryService.create(dto);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Update a glossary entry' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGlossaryDto,
  ) {
    return this.glossaryService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete a glossary entry (ADMIN only)' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.glossaryService.remove(id);
    return { message: 'Glossary entry deleted successfully' };
  }
}
