import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  const { login } = useInternetIdentity();

  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
      <div className="container">
        <div className="text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold">Ready to Trade Your First Skill?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join thousands of learners exchanging skills every day. No credit card required.
          </p>
          <Button size="lg" variant="secondary" onClick={login} className="text-lg h-14 px-10">
            Create Free Account
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
