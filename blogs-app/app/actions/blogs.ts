'use server';

import { redirect } from 'next/navigation';
import { addBlog, incrementBlogLikes } from '../services/blogs';
import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';

export const createBlog = async (
  prevState: { errors: Record<string, string>; values: Record<string, string> },
  formData: FormData,
) => {
  const session = await auth();

  if (!session) redirect('/login');

  const errors: Record<string, string> = {};

  const title = formData.get('title') as string;
  if (!title || title.length < 5)
    errors.title = 'Title must be at least 5 characters long. ';

  const author = formData.get('author') as string;
  if (!author || author.length < 5)
    errors.author = 'Author must be at least 5 characters long. ';

  const url = formData.get('url') as string;
  if (!url || url.length < 5) errors.url = 'URL must be at least 5 characters long. ';

  if (Object.keys(errors).length > 0)
    return { errors, values: { title, author, url }, success: false };

  await addBlog(title, author, url);

  revalidatePath('/blogs');
  return { errors, values: { title: '', author: '', url: '' }, success: true };
};

export const likeBlog = async (formData: FormData) => {
  const id = Number(formData.get('id'));

  await incrementBlogLikes(id);
  revalidatePath(`/blogs/${id}`);
  revalidatePath(`/blogs`);
};
