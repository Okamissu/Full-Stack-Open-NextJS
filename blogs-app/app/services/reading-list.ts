import { and, desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { blogs, readingList } from '@/db/schema';

export const getReadingListForUser = async (userId: number) => {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
    orderBy: [desc(readingList.id)],
  });
};

export const getReadingListEntry = async (userId: number, blogId: number) => {
  return db.query.readingList.findFirst({
    columns: { id: true },
    where: and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)),
  });
};

export const addToReadingList = async (userId: number, blogId: number) => {
  const blog = await db.query.blogs.findFirst({
    columns: { id: true, userId: true },
    where: eq(blogs.id, blogId),
  });

  if (!blog) throw new Error('Blog not found');
  if (blog.userId === userId) throw new Error('You cannot add your own blog to your reading list');

  await db
    .insert(readingList)
    .values({ userId, blogId })
    .onConflictDoNothing({
      target: [readingList.userId, readingList.blogId],
    });
};

export const markReadingListEntryAsRead = async (userId: number, entryId: number) => {
  const [entry] = await db
    .update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.id, entryId), eq(readingList.userId, userId)))
    .returning({ id: readingList.id });

  if (!entry) throw new Error('Reading list entry not found');
};
