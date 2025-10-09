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
      {/* <div className="our-facts">
        <div className="container">
          <div className="main-fetured-item">
            <div className="row">
                <div className="col-md-4 wow fadeInUp" data-wow-duration="1.5s">
                    <div className="single-feaured-item">
                        <img src="assets/images/feature/icon-1.png" alt=""/>
                        <h3 className="feature-title">
                          Lowest Transaction Cost
                        </h3>
                        <p>
                          A better way to present your money using fully featured digital
                        </p>
                    </div>
                </div>
                <div className="col-md-4 wow fadeInUp" data-wow-duration="2s">
                    <div className="single-feaured-item">
                        <img src="assets/images/feature/icon-2.png" alt=""/>
                        <h3 className="feature-title">
                          Safe Smart Contracts 
                        </h3>
                        <p>
                          A better way to present your money using fully featured digital
                        </p>
                    </div>
                </div>
                <div className="col-md-4 wow fadeInUp" data-wow-duration="2.5s" >
                    <div className="single-feaured-item">
                        <img src="assets/images/feature/icon-3.png" alt=""/>
                        <h3 className="feature-title">
                          Fast Blockchain Protocol
                        </h3>
                        <p>
                          A better way to present your money using fully featured digital
                        </p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div> */}
     
      <FeaturesSection />
      <CommunityReward />
      
      <FaqsSection />
        
    </>
  );
}
