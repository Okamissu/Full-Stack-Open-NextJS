import { notFound } from 'next/navigation';
import { getBlogById } from '@/app/services/blogs';

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = getBlogById(Number(id));

  if (!blog) notFound();

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>Author: {blog.author}</p>
      <p>{blog.likes} likes</p>
      <a href={blog.url}> {blog.url}</a>
    </div>
  );
};

export default BlogPage;
