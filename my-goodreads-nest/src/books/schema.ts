import {
  date,
  doublePrecision,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { genreTable } from '../genre/schema.js';
import { usersTable } from '../users/schema.js';

export const bookStatusEnum = pgEnum('status', [
  'want-to-read',
  'currently-reading',
  'read',
  'did-not-finish',
]);

export const booksTable = pgTable('books', {
  id: uuid('id').defaultRandom().primaryKey(),
  user_id: uuid('user_id')
    .notNull()
    .references(() => usersTable.id, { onDelete: 'cascade' }),
  book_cover: text('book_cover'),
  title: text('title'),
  author: text('author'),
  description: text('description'),
  status: bookStatusEnum('status').default('want-to-read'),
  rating: doublePrecision('rating'),
  notes: text('notes'),
  started_at: date('started_at'),
  completed_at: date('completed_at'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const bookGenresTable = pgTable(
  'book_genre',
  {
    book_id: uuid('book_id')
      .notNull()
      .references(() => booksTable.id, { onDelete: 'cascade' }),
    genre_id: uuid('genre_id')
      .notNull()
      .references(() => genreTable.id, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.book_id, table.genre_id] })],
);
