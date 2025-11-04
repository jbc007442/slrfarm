
import { HeroSection } from '@/components/landing/HeroSection';
import { AboutSection } from '@/components/landing/AboutSection';
import { ServicesSection } from '@/components/landing/ServicesSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { CommunityReward } from '@/components/landing/CommunityReward';
import { FaqsSection } from '@/components/landing/FaqsSection';
import { AnnouncementSection } from '@/components/landing/AnnouncementSection';


export default function Home() {
 
  return (
    <>
      <HeroSection />
      <AboutSection />
     
  
      <ServicesSection />
      <AnnouncementSection />
      <FeaturesSection />
      <CommunityReward />
      
      <FaqsSection />
        
    </>
  );
}
