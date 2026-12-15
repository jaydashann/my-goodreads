import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DATABASE_CONNECTION } from '../database/database-connection.js';
import type { AppDb } from '../database/db.js';
import { genre } from '../database/index.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import * as schema from './schema.js';
import { genreTable } from './schema.js';

@Injectable()
export class GenreService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly database: AppDb,
  ) {}

  async getGenre() {
    return this.database.query.genre.findMany();
  }

  async getGenreById(id: string) {
    return await this.database.query.genre.findFirst({
      where: eq(genreTable.id, id),
    });
  }

  async createGenre(genre: CreateGenreDto) {
    const { ...rest } = genre;

    return this.database
      .insert(schema.genreTable)
      .values({
        ...rest,
      })
      .returning();
  }

  async updateGenre(id: string, data: CreateGenreDto) {
    const existingGenre = await this.database.query.genre.findFirst({
      where: eq(genreTable.id, id),
    });

    if (existingGenre === undefined) {
      throw new NotFoundException(`No genre ID: ${id}`);
    }

    const [updateGenre] = await this.database
      .update(schema.genreTable)
      .set({ ...data })
      .where(eq(genreTable.id, id))
      .returning();

    return updateGenre;
  }

  async removeGenre(id: string) {
    const existingGenre = await this.database.query.genre.findFirst({
      where: eq(genreTable.id, id),
    });

    if (existingGenre === undefined) {
      throw new NotFoundException(`No genre ID: ${id}`);
    }

    await this.database.delete(schema.genreTable).where(eq(genreTable.id, id));

    return { id };
  }
}
