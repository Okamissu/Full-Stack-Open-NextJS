'use server';

import { redirect } from 'next/navigation';
import { addBlog, incrementBlogLikes } from '../services/blogs';
import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';

export const createBlog = async (prevState: { error: string }, formData: FormData) => {
  const session = await auth();

  if (!session) redirect('/login');

  let error = '';

  const title = formData.get('title') as string;
  if (!title || title.length < 5) error += 'Title must be at least 5 characters long. ';

  const author = formData.get('author') as string;
  if (!author || author.length < 5)
    error += 'Author must be at least 5 characters long. ';

  const url = formData.get('url') as string;
  if (!url || url.length < 5) error += 'URL must be at least 5 characters long. ';

  if (error.length > 0) return { error };

  await addBlog(title, author, url);

  revalidatePath('/blogs');
  redirect('/blogs');
};

export const likeBlog = async (formData: FormData) => {
  const id = Number(formData.get('id'));

  await incrementBlogLikes(id);
  revalidatePath(`/blogs/${id}`);
  revalidatePath(`/blogs`);
};
