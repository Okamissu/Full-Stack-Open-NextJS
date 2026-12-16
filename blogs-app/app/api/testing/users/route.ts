import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users } from '@/db/schema';

export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'This endpoint is not available in production' },
      { status: 403 },
    );
  }

  const body: unknown = await request.json();
  if (
    typeof body !== 'object' ||
    body === null ||
    !('username' in body) ||
    !('name' in body) ||
    !('password' in body) ||
    typeof body.username !== 'string' ||
    typeof body.name !== 'string' ||
    typeof body.password !== 'string'
  ) {
    return NextResponse.json({ error: 'Invalid user data' }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(body.password, 10);
  const [user] = await db
    .insert(users)
    .values({ username: body.username, name: body.name, passwordHash })
    .returning({ id: users.id, username: users.username, name: users.name });

  return NextResponse.json(user, { status: 201 });
}
