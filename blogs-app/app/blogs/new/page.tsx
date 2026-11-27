import { createBlog } from '@/app/actions/blogs';

export default function NewBlog() {
  return (
    <div>
      <h2>Add a new blog</h2>
      <form action={createBlog} className="flex flex-col gap-2 items-start">
        <label>
          Title <input type="text" name="title" required />
        </label>
        <label>
          Author <input type="text" name="author" required />
        </label>
        <label>
          URL <input type="url" name="url" placeholder="https://example.com" required />
        </label>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
