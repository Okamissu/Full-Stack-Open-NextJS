import NavBar from './components/NavBar';
import AuthSessionProvider from './components/SessionProvider';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <h1>Blogs App</h1>
          <NavBar />
          <main>{children}</main>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
