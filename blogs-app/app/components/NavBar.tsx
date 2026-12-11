import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

const NavBar = () => (
  <nav>
    <Link href="/">Home</Link>
    {' | '}
    <Link href="/blogs">Blogs</Link>
    {' | '}
    <Link href="/users">Users</Link>
    {' | '}
    <Link href="/blogs/new">Create New</Link>
  </nav>
);

export default NavBar;
