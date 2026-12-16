'use server';

import { db } from '@/db';
import { eq } from 'drizzle-orm';
import { users } from '@/db/schema';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';

export const registerUser = async (
  prevState: { errors: Record<string, string> },
  formData: FormData,
) => {
  const errors: Record<string, string> = {};

  const username = (formData.get('username') as string)?.trim();
  if (!username || username.length < 4)
    errors.username = 'Username must be at least 4 characters long';

  const name = (formData.get('name') as string)?.trim();
  if (!name || name.length < 4) errors.name = 'Name must be at least 4 characters long';

  const password = formData.get('password') as string;
  if (!password || password.length < 4)
    errors.password = 'Password must be at least 4 characters long';

  const confirmPassword = formData.get('confirmPassword') as string;
  if (confirmPassword !== password)
    errors.confirmPassword = 'Confirm password must match provided password';

  if (!errors.username) {
    const existingUser = await db.query.users.findFirst({
      columns: { id: true },
      where: eq(users.username, username),
    });

    if (existingUser) {
      errors.username = 'Username is already taken';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.insert(users).values({ username, name, passwordHash });

  redirect('/login');
};

export const generateToken = async () => {
  const session = await auth();

  if (!session?.user) redirect('/login');

  const username = session.user.email;
  if (!username) {
    throw new Error('Authenticated user has no username');
  }

  const token = crypto.randomUUID();

  const [updatedUser] = await db
    .update(users)
    .set({ token })
    .where(eq(users.username, username))
    .returning({ id: users.id });

  if (!updatedUser) {
    throw new Error('Authenticated user not found');
  }

  revalidatePath('/me');
};
