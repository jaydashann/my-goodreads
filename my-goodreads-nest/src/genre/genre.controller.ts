import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { request } from 'http';
import { JwtAuthGuard } from '../auth/guard/jwt.guard.js';
import { Modules } from '../common/decorators/modules.decorator.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { SystemModule } from '../system-module/system-module.enum.js';
import type { CreateGenreDto } from './dto/create-genre.dto.js';
import { genreSchema } from './dto/create-genre.dto.js';
import { GenreService } from './genre.service.js';

@UseGuards(JwtAuthGuard)
@Controller('genre')
export class GenreController {
  constructor(private readonly genreService: GenreService) {}

  @Get()
  @Modules(SystemModule.Genre)
  @UseGuards(JwtAuthGuard, RolesGuard)
  async getGenre() {
    return this.genreService.getGenre();
  }

  @Get(':id')
  @Modules(SystemModule.Genre)
  @UseGuards(JwtAuthGuard, RolesGuard)
  async getGenreById(@Param('id', ParseUUIDPipe) id: string) {
    return this.genreService.getGenreById(id);
  }

  @Post()
  @Modules(SystemModule.Genre)
  @UseGuards(JwtAuthGuard, RolesGuard)
  async createGenre(
    @Body(new ZodValidationPipe(genreSchema)) request: CreateGenreDto,
  ) {
    return this.genreService.createGenre(request);
  }

  @Patch(':id')
  @Modules(SystemModule.Genre)
  @UseGuards(JwtAuthGuard, RolesGuard)
  async updateGenre(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new ZodValidationPipe(genreSchema)) request: CreateGenreDto,
  ) {
    return this.genreService.updateGenre(id, request);
  }

  @Delete(':id')
  @Modules(SystemModule.Genre)
  @UseGuards(JwtAuthGuard, RolesGuard)
  async deleteGenre(@Param('id', ParseUUIDPipe) id: string) {
    return this.genreService.removeGenre(id);
  }
}
