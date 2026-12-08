'use server';

import { redirect } from 'next/navigation';
import { addBlog, incrementBlogLikes } from '../services/blogs';
import { revalidatePath } from 'next/cache';

export const createBlog = async (formData: FormData) => {
  const title = formData.get('title') as string;
  const author = formData.get('author') as string;
  const url = formData.get('url') as string;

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
