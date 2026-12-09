import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <h1>Blogs App</h1>
        <nav>
          <Link href="/">Home</Link>
          {' | '}
          <Link href="/blogs">Blogs</Link>
          {' | '}
          <Link href="/users">Users</Link>
          {' | '}
          <Link href="/blogs/new">Create New</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
