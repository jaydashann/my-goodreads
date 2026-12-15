import { genreTable } from '../../genre/schema.js';
import { db } from '../db.js';

export async function seedGenres() {
  const genreData: (typeof genreTable.$inferInsert)[] = [
    {
      genre: 'Non-Fiction',
    },
    {
      genre: 'Fiction',
    },
    {
      genre: 'Poetry',
    },
    {
      genre: 'Drama',
    },
    {
      genre: 'Prose',
    },
    {
      genre: 'Crime/Mystery',
    },
    {
      genre: 'Romance',
    },
    {
      genre: 'Erotic',
    },
    {
      genre: 'Fantasy',
    },
    {
      genre: 'Science Fiction',
    },
    {
      genre: 'Action/Adventure',
    },
    {
      genre: 'Horror',
    },
    {
      genre: 'Literary Prose',
    },
    {
      genre: 'Comedy',
    },
    {
      genre: 'Historical',
    },
    {
      genre: 'LGBTQ+',
    },
  ];

  await db.insert(genreTable).values(genreData).onConflictDoNothing();
}

seedGenres();
