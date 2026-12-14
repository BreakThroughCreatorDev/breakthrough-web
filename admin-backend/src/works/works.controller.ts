import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PLACEHOLDER_ARTS, WORK_CATEGORIES } from '../common/constants';
import { CreateWorkDto, UpdateWorkDto } from './dto/work.dto';
import { WorksService } from './works.service';

// Public, read-only: used by the website. Only published projects.
@Controller('works')
export class PublicWorksController {
  constructor(private readonly works: WorksService) {}

  @Get()
  list() {
    return this.works.listPublished();
  }

  @Get('meta')
  meta() {
    return { categories: WORK_CATEGORIES, placeholderArts: PLACEHOLDER_ARTS };
  }

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.works.getPublishedBySlug(slug);
  }
}

// Admin: full create / edit / delete. Requires a login token.
@Controller('admin/works')
@UseGuards(JwtAuthGuard)
export class AdminWorksController {
  constructor(private readonly works: WorksService) {}

  @Get()
  list() {
    return this.works.listAll();
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.works.getById(id);
  }

  @Post()
  create(@Body() dto: CreateWorkDto) {
    return this.works.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateWorkDto) {
    return this.works.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.works.remove(id);
  }
}
