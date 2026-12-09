import { hash } from 'argon2';
import { usersTable } from '../../users/schema.js';
import { db } from '../db.js';

export async function seedUsers() {
  const testPassword = await hash('Test123!');
  const exPassword = await hash('Example123!');

  const userData: (typeof usersTable.$inferInsert)[] = [
    {
      email: 'example@gmail.com',
      password: exPassword,
      username: 'example',
      role: 'admin',
    },
    {
      email: 'test@gmail.com',
      password: testPassword,
      username: 'test',
      role: 'admin',
    },
  ];

  await db.insert(usersTable).values(userData).onConflictDoNothing();
}

seedUsers();
