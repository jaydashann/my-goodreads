import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const genreTable = pgTable('genre', {
  id: uuid('id').defaultRandom().primaryKey(),
  genre: text('genre').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});
