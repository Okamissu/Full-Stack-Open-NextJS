'use client';

import { createBlog } from '@/app/actions/blogs';
import { useActionState } from 'react';

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
    values: { title: '', author: '', url: '' },
  });

  return (
    <div>
      <h2>Add a new blog</h2>
      <form action={formAction} className="flex flex-col gap-2 items-start">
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
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
