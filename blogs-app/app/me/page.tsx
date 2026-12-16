import { auth } from '@/auth';
import { generateToken } from '@/app/actions/users';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getReadingListForUser } from '@/app/services/reading-list';
import { markReadingListAsRead } from '@/app/actions/reading-list';

export default async function MePage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const user = session.user;
  const account = user.email
    ? await db.query.users.findFirst({
        columns: { id: true, token: true },
        where: eq(users.username, user.email),
      })
    : undefined;
  const apiToken = account?.token;
  const readingList = account ? await getReadingListForUser(account.id) : [];
  const unreadEntries = readingList.filter((entry) => !entry.read);
  const readEntries = readingList.filter((entry) => entry.read);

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

      <h2>Reading list</h2>
      <section>
        <h3>Unread</h3>
        {unreadEntries.length > 0 ? (
          <ul>
            {unreadEntries.map((entry) => (
              <li key={entry.id}>
                <Link href={`/blogs/${entry.blog.id}`}>
                  {entry.blog.title} | {entry.blog.author}
                </Link>
                <form action={markReadingListAsRead}>
                  <input type="hidden" name="entryId" value={entry.id} />
                  <button type="submit">Mark as read</button>
                </form>
              </li>
            ))}
          </ul>
        ) : (
          <p>No unread blogs.</p>
        )}
      </section>

      <section>
        <h3>Read</h3>
        {readEntries.length > 0 ? (
          <ul>
            {readEntries.map((entry) => (
              <li key={entry.id}>
                <Link href={`/blogs/${entry.blog.id}`}>
                  {entry.blog.title} | {entry.blog.author}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>No read blogs.</p>
        )}
      </section>
    </main>
  );
}
