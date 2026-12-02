const blogs = [
  {
    id: 1,
    title: 'Understanding TypeScript Generics',
    author: 'John Smith',
    url: 'https://example.com/typescript-generics',
    likes: 42,
  },
  {
    id: 2,
    title: 'Getting Started with React',
    author: 'Jane Doe',
    url: 'https://example.com/getting-started-react',
    likes: 128,
  },
  {
    id: 3,
    title: 'Node.js Best Practices',
    author: 'Alex Johnson',
    url: 'https://example.com/nodejs-best-practices',
    likes: 76,
  },
  {
    id: 4,
    title: 'Introduction to REST APIs',
    author: 'Sarah Wilson',
    url: 'https://example.com/rest-apis',
    likes: 93,
  },
  {
    id: 5,
    title: 'Mastering JavaScript Async/Await',
    author: 'Michael Brown',
    url: 'https://example.com/javascript-async-await',
    likes: 215,
  },
];

export const getBlogs = () => {
  return blogs.sort((a, b) => b.likes - a.likes);
};

export const getBlogById = (id: number) => {
  return blogs.find((b) => id === b.id);
};

export const addBlog = (title: string, author: string, url: string) => {
  const nextId = blogs.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  blogs.push({ id: nextId, title: title, author: author, url: url, likes: 0 });
};

export const incrementBlogLikes = (id: number) => {
  const blog = getBlogById(id);

  if (blog) {
    blog.likes++;
  }
};
