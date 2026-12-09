import { eq, sql } from 'drizzle-orm';
import { db } from '@/db';
import { blogs } from '@/db/schema';

export const getBlogs = async () => {
  return db.query.blogs.findMany({
    orderBy: (blogs, { desc }) => [desc(blogs.likes)],
  });
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  });
};

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await db.query.users.findFirst({
    orderBy: sql`RANDOM()`,
  });

  await db.insert(blogs).values({ title, author, url, userId: user?.id || 1 });
};

export const incrementBlogLikes = async (id: number) => {
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id));
};
