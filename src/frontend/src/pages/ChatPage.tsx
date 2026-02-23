import { useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import DashboardTopBar from '../components/dashboard/DashboardTopBar';
import { Card } from '@/components/ui/card';

export default function ChatPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  if (!identity) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardTopBar />
      <div className="container py-8">
        <h1 className="text-3xl font-bold mb-8">Messages</h1>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-2">No conversations yet</p>
          <p className="text-sm text-muted-foreground">
            Connect with skill traders to start messaging!
          </p>
        </Card>
      </div>
    </div>
  );
}
