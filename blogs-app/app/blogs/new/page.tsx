'use client';

import { createBlog } from '@/app/actions/blogs';
import { useNotification } from '@/app/components/NotificationContext';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
    values: { title: '', author: '', url: '' },
    success: false,
  });

  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      showNotification('blog created');
      router.push('/blogs');
    }
  }, [state, showNotification, router]);

  return (
    <div>
      <h2>Add a new blog</h2>
      <form action={formAction} className="flex flex-col gap-2 items-start card">
        <label>
          Title <input type="text" name="title" defaultValue={state.values?.title} />
        </label>
        {state.errors.title && <p className="text-red-700">{state.errors.title}</p>}
        <label>
          Author <input type="text" name="author" defaultValue={state.values?.author} />
        </label>
        {state.errors.author && <p className="text-red-700">{state.errors.author}</p>}
        <label>
          URL{' '}
          <input
            type="url"
            name="url"
            placeholder="https://example.com"
            defaultValue={state.values?.url}
          />
        </label>
        {state.errors.url && <p className="text-red-700">{state.errors.url}</p>}
        <button data-testid="create-blog-button" type="submit">
          Create
        </button>
      </form>
    </div>
  );
}
