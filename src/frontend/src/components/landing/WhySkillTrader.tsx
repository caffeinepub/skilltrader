import { Card } from '@/components/ui/card';
import { DollarSign, Shield, Sparkles, Star } from 'lucide-react';

export default function WhySkillTrader() {
  const features = [
    {
      icon: DollarSign,
      title: 'No Money Required',
      description: 'Trade skills directly without any financial transactions. Learn and teach for free.',
    },
    {
      icon: Shield,
      title: 'Verified Profiles',
      description: 'All users are authenticated through Internet Identity for secure interactions.',
    },
    {
      icon: Sparkles,
      title: 'Smart Matching',
      description: 'Our algorithm finds the perfect skill exchange partners based on compatibility.',
    },
    {
      icon: Star,
      title: 'Rating & Trust System',
      description: 'Build your reputation with reviews and trust scores from successful exchanges.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why SkillTrader?</h2>
          <p className="text-xl text-muted-foreground">The smart way to learn and grow</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="p-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
