import { notFound } from 'next/navigation';
import { getBlogById } from '@/app/services/blogs';
import { likeBlog } from '@/app/actions/blogs';

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) notFound();

  return (
    <form action={likeBlog} className="flex flex-col items-start card">
      <h2>{blog.title}</h2>
      <p>Author: {blog.author}</p>
      <p>Likes: {blog.likes}</p>
      <p>
        URL:{' '}
        <a className="externalLink" href={blog.url}>
          {blog.url}
        </a>
      </p>
      <input type="hidden" name="id" value={blog.id} />
      <button type="submit">Like</button>
    </form>
  );
};

export default BlogPage;
