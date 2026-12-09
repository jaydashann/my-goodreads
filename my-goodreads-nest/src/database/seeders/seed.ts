import { seedUsers } from './seed-users.js';

export async function runSeeder() {
  console.log('Seeding users...');
  await seedUsers();

  console.log('Done.');
}

runSeeder();
