import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { GenreController } from './genre.controller.js';
import { GenreService } from './genre.service.js';

@Module({
  imports: [DatabaseModule],
  controllers: [GenreController],
  providers: [GenreService],
})
export class GenreModule {}
