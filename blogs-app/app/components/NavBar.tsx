'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

const NavBar = () => {
  const { data: session } = useSession();

  return (
    <nav>
      <Link href="/">Home</Link>
      {' | '}
      <Link href="/blogs">Blogs</Link>
      {' | '}
      <Link href="/users">Users</Link>
      {' | '}
      {session ? (
        <>
          <Link href="/blogs/new">Create New</Link>
          {' | '}
          <em>{session.user?.name} logged in</em>{' '}
          <button onClick={() => signOut()}>Logout</button>
        </>
      ) : (
        <>
          <Link href="/login">Login</Link>
          {' | '}
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
};

export default NavBar;
