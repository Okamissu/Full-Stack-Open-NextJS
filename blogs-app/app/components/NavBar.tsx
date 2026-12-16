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
        blogs
      </Link>
      <Link className="linkBtn" href="/users">
        users
      </Link>
      {session ? (
        <>
          <Link className="linkBtn" href="/blogs/new">
            Create New
          </Link>
          <Link className="linkBtn" href="/me">
            me
          </Link>
          <button onClick={() => signOut()}>Logout</button>
          {' | '}
          <em>{session.user?.name} logged in</em>
        </>
      ) : (
        <>
          <Link className="linkBtn" href="/login">
            login
          </Link>
          <Link className="linkBtn" href="/register">
            register
          </Link>
        </>
      )}
    </nav>
  );
};

export default NavBar;
