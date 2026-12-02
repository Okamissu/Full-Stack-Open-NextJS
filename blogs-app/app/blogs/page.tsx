import { getBlogs } from '../services/blogs';
import Link from 'next/link';

const Blogs = () => {
  const blogs = getBlogs();
  return (
    <div>
      <h2>Blogs</h2>
      <dl className="flex flex-col gap-2">
        {blogs.map((blog) => (
          <div key={blog.id}>
            <dt className="text-lg">
              <Link href={`/blogs/${blog.id}`}>
                {blog.title} | {blog.author} | {blog.likes} likes
              </Link>
            </dt>
            <dd className="italic">
              <a href={blog.url}> {blog.url}</a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
export default Blogs;
