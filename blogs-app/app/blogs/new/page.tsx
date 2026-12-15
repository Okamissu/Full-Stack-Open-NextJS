'use client';

import { createBlog } from '@/app/actions/blogs';
import { useActionState } from 'react';

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, { error: '' });

  return (
    <div>
      <h2>Add a new blog</h2>
      <form action={formAction} className="flex flex-col gap-2 items-start">
        <label>
          Title <input type="text" name="title" />
        </label>
        <label>
          Author <input type="text" name="author" />
        </label>
        <label>
          URL <input type="url" name="url" placeholder="https://example.com" />
        </label>
        <button type="submit">Add</button>
        {state.error && <p className="text-red-700">{state.error}</p>}
      </form>
    </div>
  );
}
