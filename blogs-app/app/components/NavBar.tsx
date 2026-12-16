'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

const NavBar = () => {
  const { data: session } = useSession();

  return (
    <nav>
      <Link className="linkBtn" href="/">
        Home
      </Link>
      <Link className="linkBtn" href="/blogs">
        Blogs
      </Link>
      <Link className="linkBtn" href="/users">
        Users
      </Link>
      {session ? (
        <>
          <Link className="linkBtn" href="/blogs/new">
            Create New
          </Link>
          <Link className="linkBtn" href="/me">
            Me
          </Link>
          <button onClick={() => signOut()}>Logout</button>
          {' | '}
          <em>{session.user?.name} logged in</em>
        </>
      ) : (
        <>
          <Link className="linkBtn" href="/login">
            Login
          </Link>
          <Link className="linkBtn" href="/register">
            Register
          </Link>
        </>
      )}
    </nav>
  );
};

export default NavBar;
