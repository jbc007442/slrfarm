import Image from 'next/image';

export function FeaturesSection() {
  return (
    <div className="our-facts">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title section-title-center">
              <h3 className="wow fadeInUp">Our Features</h3>
              <h2 className="wow fadeInUp mb-5" data-wow-delay="0.2s" data-cursor="-opaque">
                At InflivExchange, we are committed to providing our users with a platform that is not only advanced and user-friendly but also secure and reliable. Here’s a closer look at the core features that make <span>InflivExchange</span> stand out in the crowded landscape of <span>cryptocurrency</span> exchanges
              </h2>
            </div>
          </div>
        </div>
      </div>
      <section className="about-section section-b-space section-mb-space">
        <div className="bg-effect aos-init aos-animate"></div>
        <div className="container">
          <div className="row g-md-5 g-4">
            <div className="col-lg-6 order-lg-0 order-1 wow fadeInUp" data-wow-delay="0.3s">
              <div className="about-content">
                <div>
                  <div className="title1">
                    <span className="number-pattern">01.</span>
                    <h2 className="text-white mb-4 wow fadeInUp" data-wow-delay="0.4s">Assets Security</h2>
                  </div>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.5s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Robust Protection:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.6s">
                    We employ state-of-the-art security measures to safeguard your digital assets. Our platform integrates advanced encryption technologies, ensuring that your funds and personal information are protected against unauthorized access.
                  </p>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.7s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Cold Storage:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.8s">
                    A significant portion of our users&apos; digital assets is stored in cold storage wallets. This offline storage method greatly reduces the risk of hacking and theft, as assets are not accessible via the internet.
                  </p>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.9s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Two-Factor Authentication (2FA):
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="1.0s">
                    For an added layer of security, we require two-factor authentication for all accounts. This means that in addition to your password, a second form of verification is needed to access your account, providing double the protection.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInRight" data-wow-delay="1.1s">
              <div className="about-img">
                <Image src="/assets/images/landing/assets-security.png" className="img-fluid" alt="about" width={500} height={500} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about-section right-version section-b-space section-mb-space">
        <div className="bg-effect aos-init aos-animate" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500"></div>
        <div className="container">
          <div className="row g-md-5 g-4">
            <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
              <div className="about-img">
                <Image src="/assets/images/landing/high-performance.png" className="img-fluid" alt="about" width={500} height={500} />
              </div>
            </div>
            <div className="col-lg-6 order-lg-0 order-1 wow fadeInUp" data-wow-delay="0.4s">
              <div className="about-content">
                <div>
                  <div className="title1">
                    <span className="number-pattern">02.</span>
                    <h2 className="text-white mb-4 wow fadeInUp" data-wow-delay="0.5s">High Performance</h2>
                  </div>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.6s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Speed and Reliability:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.7s">
                    Infliv Exchange is engineered for speed, handling millions of transactions seamlessly. Our platform ensures that your trades are executed in real-time, without lag, allowing you to take advantage of market movements as they happen.
                  </p>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.8s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Scalability:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.9s">
                    As the crypto market grows, so does our platform. We are designed to scale with increasing demand, ensuring that performance remains smooth and uninterrupted, even during peak trading hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about-section section-b-space section-mb-space">
        <div className="bg-effect aos-init aos-animate" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500"></div>
        <div className="container">
          <div className="row g-md-5 g-4">
            <div className="col-lg-6 order-lg-0 order-1 wow fadeInUp" data-wow-delay="0.3s">
              <div className="about-content">
                <div>
                  <div className="title1">
                    <span className="number-pattern">03.</span>
                    <h2 className="text-white mb-4 wow fadeInUp" data-wow-delay="0.4s">Trade with Secure</h2>
                  </div>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.5s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Secure Trading Environment:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.6s">
                    Beyond safeguarding your assets, we ensure that every trade you make is secure. Our trading engine is built with industry-leading security protocols to prevent fraudulent activities and ensure fair trading practices.
                  </p>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.7s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Continuous Monitoring:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.8s">
                    Our security team continuously monitors the platform for suspicious activity. We employ sophisticated detection techniques to identify and mitigate risks promptly, ensuring a secure trading environment for all users.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.9s">
              <div className="about-img">
                <Image src="/assets/images/landing/trading.png" className="img-fluid" alt="about" width={500} height={500} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about-section right-version section-b-space section-mb-space">
        <div className="bg-effect aos-init aos-animate" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500"></div>
        <div className="container">
          <div className="row g-md-5 g-4">
            <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
              <div className="about-img">
                <Image src="/assets/images/landing/team.png" className="img-fluid" alt="about" width={500} height={500} />
              </div>
            </div>
            <div className="col-lg-6 order-lg-0 order-1 wow fadeInUp" data-wow-delay="0.4s">
              <div className="about-content">
                <div>
                  <div className="title1">
                    <span className="number-pattern">04.</span>
                    <h2 className="text-white mb-4 wow fadeInUp" data-wow-delay="0.5s">Professional Team</h2>
                  </div>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.6s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Expertise and Experience:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.7s">
                    InflivExchange is backed by a team of professionals with deep expertise in blockchain technology, cybersecurity, and financial markets. Our team&apos;s extensive experience ensures that the platform remains at the forefront of the cryptocurrency exchange industry.
                  </p>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="0.8s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Dedicated Support:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="0.9s">
                    Our professional team is not just about managing the platform; we&apos;re also here to support you. Whether you have a query about a transaction or need guidance on navigating the platform, our dedicated customer support team is available 24/7 to assist you.
                  </p>
                  <h6 className="mb-1 wow fadeInUp" data-wow-delay="1.0s">
                    <Image src="/assets/images/landing/tick.svg" className="img-fluid" alt="tick" width={20} height={20} />
                    Continuous Innovation:
                  </h6>
                  <p className="wow fadeInUp" data-wow-delay="1.1s">
                    We believe in constant improvement and innovation. Our team is always working on new features and enhancements to ensure that InflivExchange remains a leader in the cryptocurrency exchange space, providing our users with the best possible buy experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}