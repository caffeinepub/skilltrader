import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import BottomNav from '../navigation/BottomNav';
import Footer from '../landing/Footer';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      {isAuthenticated && <BottomNav />}
      <Footer />
    </div>
  );
}
