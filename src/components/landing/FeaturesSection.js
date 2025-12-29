import Image from 'next/image';

export function FeaturesSection() {
    return (
        <div className="container custom-section" id="features">
            <div className="row align-items-center justify-content-center">
                <div className="row text-center wow fadeInUp" data-wow-delay="0.3s">
                    <p className='maintitle'>Our <span> Features</span></p>
                    <p className='subtitle'>At InflivExchange, we are committed to providing our users with a platform that is not only advanced and user-friendly but also secure and reliable. Here’s a closer look at the core features that make InflivExchange stand out in the crowded landscape of cryptocurrency exchanges:</p>
                </div>
            </div>
            <div className='row'>
                <div className='col-md-6 features-img-box mimage'>
                    <Image className='features-img-right' width={520} height={520} alt="assets_security_works" src="/assets/images/landing/assets_security_works.png" />
                    <div className='features-filter'></div>
                </div>
                <div className='col-md-6 align-content-center'>
                    <p className='features-title'>Assets Security works</p>
                    <p className='features-des'>Robust Protection: We employ state-of-the-art security measures to safeguard your digital assets. Our platform integrates advanced encryption technologies, ensuring that your funds and personal information are protected against unauthorized access.</p>
                    <p className='features-des'>Cold Storage: A significant portion of our users' digital assets is stored in cold storage wallets. This offline storage method greatly reduces the risk of hacking and theft, as are not accessible via the internet.</p>
                    <p className='features-des'>Two-Factor Authentication (2FA): For an added layer of security, we require two-factor authentication for all accounts. This means that in addition to your password, a second form of verification is needed to access your account, providing double the protection.</p>
                </div>
                <div className='col-md-6 features-img-box dimage'>
                    <Image className='features-img-right' width={520} height={520} alt="assets_security_works" src="/assets/images/landing/assets_security_works.png" />
                    <div className='features-filter'></div>
                </div>
            </div>
            <div className='row'>
                <div className='col-md-6 features-img-box dimage'>
                    <Image className='features-img-left' width={520} height={520} alt='high-performance' src="/assets/images/landing/high-performance.png" />
                    <div className='features-filter'></div>
                </div>
                <div className='col-md-6 features-img-box mimage'>
                    <Image className='features-img-left' width={520} height={520} alt='high-performance' src="/assets/images/landing/high-performance.png" />
                    <div className='features-filter'></div>
                </div>
                <div className='col-md-6 align-content-center'>
                    <p className='features-title'>High Performance</p>
                    <p className='features-des'>Speed and Reliability: Infliv Exchange is engineered for speed, handling millions of transactions seamlessly. Our platform ensures that your trades are executed in real-time, without lag, allowing you to take advantage of market movements as they happen.</p>
                    <p className='features-des'>Scalability: As the crypto market grows, so does our platform. We are designed to scale with increasing demand, ensuring that performance remains smooth and uninterrupted, even during peak trading hours.</p>
                </div>

            </div>
            <div className='row mb-5'>
                <div className='col-md-6 features-img-box mimage'>
                    <Image width={520} height={520} className='features-img-right' alt="trade_with_secure" src="/assets/images/landing/trade_with_secure.png" />
                    <div className='features-filter'></div>
                </div>
                <div className='col-md-6 align-content-center'>
                    <p className='features-title'>Trade with Secure</p>
                    <p className='features-des'>Secure Trading Environment: Beyond safeguarding your assets, we ensure that every trade you make is secure. Our trading engine is built with industry-leading security protocols to prevent fraudulent activities and ensure fair trading practices.</p>
                    <p className='features-des'>Continuous Monitoring: Our security team continuously monitors the platform for suspicious activity. We employ sophisticated detection techniques to identify and mitigate risks promptly, ensuring a secure trading environment for all users.</p>
                </div>
                <div className='col-md-6 features-img-box dimage'>
                    <Image width={520} height={520} className='features-img-right' alt="trade_with_secure" src="/assets/images/landing/trade_with_secure.png" />
                    <div className='features-filter'></div>
                </div>
            </div>
            <div className='row'>
                <div className='col-md-6 features-img-box dimage'>
                    <Image width={520} height={520} alt='professional_team' className='features-img-left' src="/assets/images/landing/professional_team.png" />
                    <div className='features-filter'></div>
                </div>
                <div className='col-md-6 features-img-box mimage'>
                    <Image width={520} height={520} alt='professional_team' className='features-img-left' src="/assets/images/landing/professional_team.png" />
                    <div className='features-filter'></div>
                </div>
                <div className='col-md-6 align-content-center'>
                    <p className='features-title'>Professional Team</p>
                    <p className='features-des'>Expertise and Experience: InflivExchangeis backed by a team of professionals with deep expertise in blockchain technology, cybersecurity, and financial markets. Our team's extensive experience ensures that the platform remains at the forefront of the cryptocurrency exchange industry.</p>
                    <p className='features-des'>Dedicated Support: Our professional team is not just about managing the platform; we're also here to support you. Whether you have a query about a transaction or need guidance on navigating the platform, our dedicated customer support team is available 24/7 to assist you.</p>
                    <p className='features-des'>Continuous Innovation: We believe in constant improvement and innovation. Our team is always working on new features and enhancements to ensure that InflivExchange remains a leader in the cryptocurrency exchange space, providing our users with the best possible buy experience.</p>
                </div>

            </div>
            <div className='col-md-12 '>
                <div className='feature-note d-flex'>
                    <i className='mt-1 mx-2 text-info fa fa-info-circle'></i> <p className='mb-0'>At Infliv Exchange, we’re more than just a cryptocurrency exchange, we’re a complete ecosystem built to meet the needs of today’s digital asset traders. Our unwavering commitment to security, performance, and dedicated support makes us a trusted partner in your cryptocurrency trading journey.</p>
                </div>
            </div>
        </div>
    );
}