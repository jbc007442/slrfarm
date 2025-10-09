import React from 'react';
import Image from 'next/image';

export function AnnouncementSection() {
  const announcements = [
    {
      icon: '🚀',
      title: 'New Features Live',
      description: 'Experience our latest trading tools and charting features for better market analysis.',
      delay: '0.2s'
    },
    {
      icon: '🔒',
      title: 'Security Upgrade',
      description: 'Enhanced security protocols implemented for safer transactions.',
      delay: '0.4s'
    },
    {
      icon: '📈',
      title: 'Trading Competition',
      description: 'Join our monthly trading competition with $50,000 in prizes!',
      delay: '0.6s'
    },
    {
      icon: '🤝',
      title: 'Referral Program',
      description: 'Invite friends and earn rewards with our new referral program!',
      delay: '0.8s'
    }
  ];

  return (
    <section className="our-facts">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title section-title-center">
              <h3 className="wow fadeInUp">Announcements</h3>
              <h2 className="wow fadeInUp mb-5" data-wow-delay="0.2s" data-cursor="-opaque">
                Stay updated with the latest developments and opportunities at <span>InflivExchange</span>
              </h2>
            </div>
          </div>
        </div>
        
        <div className="row align-items-center">
          {/* Left Side - Image */}
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="wow fadeInLeft" data-wow-duration="1s">
              <div>
                <Image 
                  src="/assets/images/announcement.png" 
                  alt="Announcements"
                  width={500}
                  height={500}
                  className="img-fluid rounded-3"
                  />
                <div className="ripple-shape">
                  <img src="/images/ripple-shape.png" alt="" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Side - Announcement Cards */}
          <div className="col-lg-7">
            <div className="row g-4">
              {announcements.map((item, index) => (
                <div key={index} className="col-md-6">
                  <div 
                    className="feature-box p-4 h-100 wow fadeInRight" 
                    data-wow-duration="1s" 
                    data-wow-delay={item.delay}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: '15px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div className="d-flex align-items-start">
                      <div className="me-3" style={{ fontSize: '2rem' }}>
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="h5 mb-2" style={{ color: '#fff' }}>{item.title}</h3>
                        <p className="mb-0" style={{ color: '#b3b3b3' }}>{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
