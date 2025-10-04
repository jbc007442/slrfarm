
import { HeroSection } from '@/components/landing/HeroSection';
import { AboutSection } from '@/components/landing/AboutSection';
import { ServicesSection } from '@/components/landing/ServicesSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { CommunityReward } from '@/components/landing/CommunityReward';
import { FaqsSection } from '@/components/landing/FaqsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FeaturesSection />
      <CommunityReward />
      <FaqsSection />
        
    </>
  );
}
