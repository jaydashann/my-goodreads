import { seedGenres } from './seed-genres.js';
import { seedUsers } from './seed-users.js';

export async function runSeeder() {
  console.log('Seeding users...');
  await seedUsers();

  console.log('Seeding genres...');
  await seedGenres();

  console.log('Done.');
}

runSeeder();
