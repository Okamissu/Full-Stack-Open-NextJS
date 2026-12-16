import { notFound } from 'next/navigation';
import { getBlogById } from '@/app/services/blogs';
import { likeBlog } from '@/app/actions/blogs';
import { getCurrentUser } from '@/app/services/session';
import { getReadingListEntry } from '@/app/services/reading-list';
import { addBlogToReadingList } from '@/app/actions/reading-list';

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) notFound();

  const user = await getCurrentUser();
  const isOwner = user?.id === blog.userId;
  const readingListEntry =
    user && !isOwner ? await getReadingListEntry(user.id, blog.id) : undefined;

  return (
    <div className="flex flex-col items-start card" data-testid="blog-detail">
      <h2 data-testid="blog-title">{blog.title}</h2>
      <p data-testid="blog-author">Author: {blog.author}</p>
      <p>Likes: {blog.likes}</p>
      <p>
        URL:{' '}
        <a className="externalLink" href={blog.url}>
          {blog.url}
        </a>
      </p>
      <form action={likeBlog}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">Like</button>
      </form>
      {user && !isOwner && (
        readingListEntry ? (
          <p>In your reading list</p>
        ) : (
          <form action={addBlogToReadingList}>
            <input type="hidden" name="blogId" value={blog.id} />
            <button data-testid="add-to-reading-list-button" type="submit">
              Add to reading list
            </button>
          </form>
        )
      )}
    </div>
  );
};

export default BlogPage;
