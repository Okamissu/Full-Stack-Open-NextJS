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
    <main className="card w-full max-w-3xl">
      <h1>My account</h1>
      <dl className="grid gap-2 sm:grid-cols-2" data-testid="user-profile">
        <div>
          <dt className="font-semibold">Name</dt>
          <dd className="ml-0" data-testid="user-name">
            {user.name}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Username</dt>
          <dd className="ml-0" data-testid="user-username">
            {user.email}
          </dd>
        </div>
      </dl>

      <section data-testid="api-token-section">
        <h2>Personal API token</h2>
        <p>Generate a token to authenticate API requests as your account.</p>
        {apiToken ? (
          <p className="break-all" data-testid="token-display">
            Current token: <code data-testid="api-token">{apiToken}</code>
          </p>
        ) : (
          <p className="break-all">
            Current token: <code data-testid="no-token-message">No token generated</code>
          </p>
        )}
        <form action={generateToken}>
          <button data-testid="generate-token-button" type="submit">
            Generate API token
          </button>
        </form>
      </section>

      <section data-testid="reading-list-section">
        <h2>Reading list</h2>
        <div data-testid="unread-section">
          <h3>Unread</h3>
          {unreadEntries.length ? (
            <ul>
              {unreadEntries.map((entry) => (
                <li className="flex items-center gap-2" key={entry.id}>
                  <Link href={`/blogs/${entry.blog.id}`}>
                    {entry.blog.title} | {entry.blog.author}
                  </Link>
                  <form action={markReadingListAsRead}>
                    <input type="hidden" name="entryId" value={entry.id} />
                    <button
                      className="my-1"
                      data-testid={`mark-read-${entry.id}`}
                      type="submit"
                    >
                      Mark as read
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          ) : readingList.length === 0 ? (
            <p data-testid="empty-reading-list">No unread blogs.</p>
          ) : (
            <p data-testid="no-unread-blogs">No unread blogs.</p>
          )}
        </div>

        <h3>Read</h3>
        {readEntries.length ? (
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
          <p>No read blogs yet.</p>
        )}
      </section>
    </main>
  );
}
