import NavBar from './components/NavBar';
import Notification from './components/Notification';
import { NotificationProvider } from './components/NotificationContext';
import AuthSessionProvider from './components/SessionProvider';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <NotificationProvider>
            <h1>Blogs App</h1>
            <NavBar />
            <Notification />
            <main>{children}</main>
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
