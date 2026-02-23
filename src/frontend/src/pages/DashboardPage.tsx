import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import DashboardTopBar from '../components/dashboard/DashboardTopBar';
import MySkillsSection from '../components/dashboard/MySkillsSection';
import SuggestedMatchesSection from '../components/dashboard/SuggestedMatchesSection';
import ActiveTradesSection from '../components/dashboard/ActiveTradesSection';

export default function DashboardPage() {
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
      <div className="container py-8 space-y-8">
        <MySkillsSection />
        <SuggestedMatchesSection />
        <ActiveTradesSection />
      </div>
    </div>
  );
}
