import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { BackgroundSection } from '@/components/BackgroundSection';
import { ProblemSection } from '@/components/ProblemSection';
import { ObjectivesSection } from '@/components/ObjectivesSection';
import { MarketDataSection } from '@/components/MarketDataSection';
import { MethodologySection } from '@/components/MethodologySection';
import { BudgetSection } from '@/components/BudgetSection';
import { TimelineSection } from '@/components/TimelineSection';
import { ReferencesSection } from '@/components/ReferencesSection';

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Navigation />
      <HeroSection />
      <BackgroundSection />
      <ProblemSection />
      <ObjectivesSection />
      <MarketDataSection />
      <MethodologySection />
      <BudgetSection />
      <TimelineSection />
      <ReferencesSection />
    </main>
  );
};

export default Index;
