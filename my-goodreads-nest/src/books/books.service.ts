import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { and, eq, inArray, isNull, ne } from 'drizzle-orm';
import { unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { DATABASE_CONNECTION } from '../database/database-connection.js';
import type { AppDb } from '../database/db.js';
import { genreTable } from '../genre/schema.js';
import { COVERS_DIR } from './cover-upload.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import * as schema from './schema.js';
import { booksTable } from './schema.js';

@Injectable()
export class BooksService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly database: AppDb,
  ) {}

  private async deleteCoverFile(filename?: string | null) {
    if (!filename) return;
    await unlink(join(COVERS_DIR, filename)).catch(() => {});
  }

  async getBooks(userId: string) {
    const books = await this.database.query.books.findMany({
      where: eq(booksTable.user_id, userId),
    });

    if (books.length === 0) return [];

    const bookIds = books.map((book) => book.id);

    const genreRows = await this.database
      .select({
        book_id: schema.bookGenresTable.book_id,
        genre_id: genreTable.id,
        genre: genreTable.genre,
      })
      .from(schema.bookGenresTable)
      .innerJoin(genreTable, eq(schema.bookGenresTable.genre_id, genreTable.id))
      .where(inArray(schema.bookGenresTable.book_id, bookIds));

    const genresByBook = new Map<
      string,
      Array<{ id: string; genre: string }>
    >();

    for (const row of genreRows) {
      const genres = genresByBook.get(row.book_id) ?? [];
      genres.push({
        id: row.genre_id,
        genre: row.genre,
      });
      genresByBook.set(row.book_id, genres);
    }

    return books.map((book) => ({
      ...book,
      genres: genresByBook.get(book.id) ?? [],
    }));
  }

  async getBookById(userId: string, id: string) {
    const book = await this.database.query.books.findFirst({
      where: and(eq(booksTable.user_id, userId), eq(booksTable.id, id)),
    });

    if (book === undefined) {
      throw new NotFoundException(`No book ID: ${id}`);
    }

    const genres = await this.database
      .select({
        id: genreTable.id,
        genre: genreTable.genre,
      })
      .from(schema.bookGenresTable)
      .innerJoin(genreTable, eq(schema.bookGenresTable.genre_id, genreTable.id))
      .where(eq(schema.bookGenresTable.book_id, id));

    return {
      ...book,
      genres,
    };
  }

  async createBook(userId: string, book: CreateBookDto, coverImage?: string) {
    const { genre_ids, ...bookData } = book;
    const uniqueGenreIds = [...new Set(genre_ids)];

    return this.database.transaction(async (tx) => {
      const existingGenres = await tx
        .select({ id: genreTable.id })
        .from(genreTable)
        .where(inArray(genreTable.id, uniqueGenreIds));

      if (existingGenres.length !== uniqueGenreIds.length) {
        throw new BadRequestException('Genre ID(s) do not exist');
      }

      const [createdBook] = await tx
        .insert(booksTable)
        .values({
          ...bookData,
          user_id: userId,
          book_cover: coverImage ?? null,
        })
        .returning();

      await tx.insert(schema.bookGenresTable).values(
        uniqueGenreIds.map((genre_id) => ({
          book_id: createdBook.id,
          genre_id,
        })),
      );

      return createdBook;
    });
  }

  async updateBook(
    userId: string,
    id: string,
    data: UpdateBookDto,
    coverImage?: string,
  ) {
    const existingBook = await this.database.query.books.findFirst({
      where: and(eq(booksTable.user_id, userId), eq(booksTable.id, id)),
    });

    if (existingBook === undefined) {
      throw new NotFoundException(`No book ID: ${id}`);
    }

    const { genre_ids, ...bookData } = data;
    const title = bookData.title ?? existingBook.title;
    const author = bookData.author ?? existingBook.author;

    if (title !== existingBook.title || author !== existingBook.author) {
      const duplicate = await this.database.query.books.findFirst({
        where: and(
          eq(booksTable.user_id, userId),
          ne(booksTable.id, id),
          title === null
            ? isNull(booksTable.title)
            : eq(booksTable.title, title),
          author === null
            ? isNull(booksTable.author)
            : eq(booksTable.author, author),
        ),
      });

      if (duplicate !== undefined) {
        throw new ConflictException(
          `A book titled "${title}" by ${author} already exists.`,
        );
      }
    }

    const updatedBook = await this.database.transaction(async (tx) => {
      if (genre_ids !== undefined) {
        const uniqueGenreIds = [...new Set(genre_ids)];

        const existingGenres = await tx
          .select({ id: genreTable.id })
          .from(genreTable)
          .where(inArray(genreTable.id, uniqueGenreIds));

        if (existingGenres.length !== uniqueGenreIds.length) {
          throw new BadRequestException('Genre ID(s) do not exist');
        }
      }

      const [book] = await tx
        .update(booksTable)
        .set({
          ...bookData,
          ...(coverImage && { book_cover: coverImage }),
        })
        .where(and(eq(booksTable.user_id, userId), eq(booksTable.id, id)))
        .returning();

      if (!book) {
        throw new NotFoundException(`No book ID: ${id}`);
      }

      if (genre_ids !== undefined) {
        const uniqueGenreIds = [...new Set(genre_ids)];

        await tx
          .delete(schema.bookGenresTable)
          .where(eq(schema.bookGenresTable.book_id, id));

        await tx.insert(schema.bookGenresTable).values(
          uniqueGenreIds.map((genre_id) => ({
            book_id: id,
            genre_id,
          })),
        );
      }

      return book;
    });

    if (coverImage) {
      await this.deleteCoverFile(existingBook.book_cover);
    }

    return updatedBook;
  }

  async removeBook(userId: string, id: string) {
    const existingBook = await this.database.query.books.findFirst({
      where: and(eq(booksTable.user_id, userId), eq(booksTable.id, id)),
    });

    if (existingBook === undefined) {
      throw new NotFoundException(`No book ID: ${id}`);
    }

    await this.database
      .delete(booksTable)
      .where(and(eq(booksTable.user_id, userId), eq(booksTable.id, id)));

    await this.deleteCoverFile(existingBook.book_cover);

    return { id };
  }
}
