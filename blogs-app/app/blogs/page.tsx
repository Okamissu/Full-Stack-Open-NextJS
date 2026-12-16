import { getBlogs } from '../services/blogs';
import Link from 'next/link';

const Blogs = async ({ searchParams }: { searchParams: Promise<{ title?: string }> }) => {
  const { title: searchedTitle } = await searchParams;
  const allBlogs = await getBlogs();
  const blogs = searchedTitle
    ? allBlogs.filter((b) => b.title.toLowerCase().includes(searchedTitle.toLowerCase()))
    : allBlogs;

  return (
    <div>
      <h2>Blogs</h2>
      <form>
        <input
          aria-label="Search for a blog"
          data-testid="filter-input"
          type="text"
          name="title"
          defaultValue={searchedTitle}
        />
        <button data-testid="search-button" type="submit">
          Search
        </button>
      </form>
      <dl className="flex flex-col gap-2" data-testid="blogs-list">
        {blogs.map((blog) => (
          <div className="card" key={blog.id}>
            <dt className="text-lg">
              <Link href={`/blogs/${blog.id}`}>
                {blog.title} | {blog.author} | {blog.likes} likes
              </Link>
            </dt>
            <dd className="externalLink">
              <a href={blog.url}> {blog.url}</a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
export default Blogs;
