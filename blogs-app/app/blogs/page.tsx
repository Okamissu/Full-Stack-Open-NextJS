import { getBlogs } from '../services/blogs';

const Blogs = () => {
  const blogs = getBlogs();
  return (
    <div>
      <h2>Blogs</h2>
      <dl className="flex flex-col gap-2">
        {blogs.map((blog) => (
          <div key={blog.id}>
            <dt className="text-lg">
              {blog.title} | {blog.author} | {blog.likes} likes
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
