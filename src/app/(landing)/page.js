
import { HeroSection } from '@/components/landing/HeroSection';
import { StartSection } from '@/components/landing/StartSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { CommunityReward } from '@/components/landing/CommunityReward';
import { FaqsSection } from '@/components/landing/FaqsSection';
import { Journey } from '@/components/landing/Journey';

export default function Home() {
 
  return (
    <>
      <HeroSection />
      <StartSection />
      <FeaturesSection />
      <CommunityReward />
      <FaqsSection />
      <Journey/>
        
    </>
  );
}
