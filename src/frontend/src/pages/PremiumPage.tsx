import { useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { useIsPremium, useUpgradeToPremium } from '../hooks/useQueries';
import DashboardTopBar from '../components/dashboard/DashboardTopBar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown } from 'lucide-react';
import { toast } from 'sonner';

export default function PremiumPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: isPremium } = useIsPremium();
  const upgradeMutation = useUpgradeToPremium();

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  const handleUpgrade = async () => {
    try {
      await upgradeMutation.mutateAsync();
      toast.success('Successfully upgraded to Premium!');
    } catch (error) {
      console.error('Upgrade error:', error);
      toast.error('Failed to upgrade. Please try again.');
    }
  };

  if (!identity) {
    return null;
  }

  const freeFeatures = [
    'Basic skill matching',
    'Up to 10 connections per month',
    'Standard profile',
    'Community support',
  ];

  const premiumFeatures = [
    'Unlimited matches',
    'Priority listing in search',
    'Verified badge',
    'Advanced matching algorithm',
    'Priority support',
    'Featured profile',
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardTopBar />
      <div className="container py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Upgrade to Premium</h1>
          <p className="text-xl text-muted-foreground">
            Unlock unlimited potential with Premium features
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Free</h2>
              <div className="text-4xl font-bold">₹0</div>
              <p className="text-muted-foreground">Forever</p>
            </div>
            <ul className="space-y-4 mb-8">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </Card>

          <Card className="p-8 border-2 border-blue-600 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-4 py-1">
                <Crown className="h-4 w-4 mr-1" />
                Most Popular
              </Badge>
            </div>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Premium</h2>
              <div className="text-4xl font-bold">₹149</div>
              <p className="text-muted-foreground">per month</p>
            </div>
            <ul className="space-y-4 mb-8">
              {premiumFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-blue-400"
              onClick={handleUpgrade}
              disabled={isPremium || upgradeMutation.isPending}
            >
              {isPremium ? 'Already Premium' : 'Upgrade Now'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
