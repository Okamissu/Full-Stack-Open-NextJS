'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/app/services/session';
import { addToReadingList, markReadingListEntryAsRead } from '@/app/services/reading-list';

const getPositiveInteger = (value: FormDataEntryValue | null, field: string) => {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(`Invalid ${field}`);
  }
  return id;
};

const requireCurrentUser = async () => {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  return user;
};

export const addBlogToReadingList = async (formData: FormData) => {
  const user = await requireCurrentUser();
  const blogId = getPositiveInteger(formData.get('blogId'), 'blog ID');

  await addToReadingList(user.id, blogId);
  revalidatePath(`/blogs/${blogId}`);
  revalidatePath('/me');
};

export const markReadingListAsRead = async (formData: FormData) => {
  const user = await requireCurrentUser();
  const entryId = getPositiveInteger(formData.get('entryId'), 'reading list entry ID');

  await markReadingListEntryAsRead(user.id, entryId);
  revalidatePath('/me');
};
