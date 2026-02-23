import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const { identity, login } = useInternetIdentity();
  const navigate = useNavigate();
  const isAuthenticated = !!identity;

  const handleStartTrading = () => {
    if (isAuthenticated) {
      navigate({ to: '/dashboard' });
    } else {
      login();
    }
  };

  const handleExploreSkills = () => {
    navigate({ to: '/explore' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-background py-20 md:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Trade Skills. Learn Anything. Pay Nothing.
              </h1>
              <p className="text-xl text-muted-foreground max-w-[600px]">
                Exchange skills with verified learners across India.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={handleStartTrading} className="text-lg h-12 px-8">
                Start Trading
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={handleExploreSkills} className="text-lg h-12 px-8">
                Explore Skills
              </Button>
            </div>
          </div>

          <div className="relative">
            <img
              src="/assets/generated/hero-exchange.dim_1200x600.png"
              alt="People exchanging skills"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
