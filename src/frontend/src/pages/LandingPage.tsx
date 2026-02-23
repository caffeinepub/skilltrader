import Header from '../components/landing/Header';
import Hero from '../components/landing/Hero';
import HowItWorks from '../components/landing/HowItWorks';
import PopularCategories from '../components/landing/PopularCategories';
import WhySkillTrader from '../components/landing/WhySkillTrader';
import SocialProof from '../components/landing/SocialProof';
import FinalCTA from '../components/landing/FinalCTA';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <PopularCategories />
      <WhySkillTrader />
      <SocialProof />
      <FinalCTA />
    </div>
  );
}
