import { auth } from '@/auth';
import { generateToken } from '@/app/actions/users';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

export default async function MePage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const user = session.user;
  const account = user.email
    ? await db.query.users.findFirst({
        columns: { token: true },
        where: eq(users.username, user.email),
      })
    : undefined;
  const apiToken = account?.token;

  return (
    <main className="card">
      <h1>My account</h1>
      <dl>
        <dt>Name</dt>
        <dd>{user.name}</dd>
        <dt>Username</dt>
        <dd>{user.email}</dd>
      </dl>

      <h2>Personal API token</h2>
      <p>Generate a token to authenticate API requests as your account.</p>
      <p>
        Current token: <code>{apiToken || 'No token generated'}</code>
      </p>
      <form action={generateToken}>
        <button type="submit">Generate API token</button>
      </form>
    </main>
  );
}
