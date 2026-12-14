import z from 'zod';

export const genreSchema = z
  .object({
    genre: z.string(),
  })
  .required();

export type CreateGenreDto = z.infer<typeof genreSchema>;
