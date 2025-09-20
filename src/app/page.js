import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header className="main-header">
        <div className="header-sticky">
          <nav className="navbar navbar-expand-lg">
            <div className="container">
              {/* Logo Start */}
              <a className="navbar-brand" href="/">
                <img src="https://infliv.io/logo.png" alt="Logo" width={120} height={40} />
              </a>
              {/* Logo End */}

              {/* Main Menu Start */}
              <div className="collapse navbar-collapse main-menu">
                            <div className="nav-menu-wrapper">
                                <ul className="navbar-nav mr-auto" id="menu">
                                    <li className="nav-item submenu"><Link className="nav-link" href="/">Home</Link>
                                        <ul>
                                            <li className="nav-item"><Link className="nav-link" href="/">Home - Main</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/">Home - Image</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/">Home - Video</Link></li>
                                        </ul>
                                    </li>                                
                                    <li className="nav-item"><Link className="nav-link" href="/about">About Us</Link></li>
                                    <li className="nav-item"><Link className="nav-link" href="/services">Services</Link></li>
                                    <li className="nav-item"><Link className="nav-link" href="/blog">Blog</Link></li>
                                    <li className="nav-item submenu"><Link className="nav-link" href="#">Pages</Link>
                                        <ul>                                        
                                            <li className="nav-item"><Link className="nav-link" href="/services/service-details">Service Details</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/blog/blog-details">Blog Details</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/projects">Projects</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/projects/project-details">Projects details</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/team">Our Team</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/team/team-details">Team Details</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/testimonials">Testimonials</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/gallery/image">Image Gallery</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/gallery/video">Video Gallery</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/faqs">FAQs</Link></li>
                                            <li className="nav-item"><Link className="nav-link" href="/404">404</Link></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item"><Link className="nav-link" href="/contact">Contact Us</Link></li>                   
                                </ul>
                            </div>
                            
                            {/* Header Btn Start */}
                            <div className="header-btn">
                                <Link href="/contact" className="btn-primary-grediant">Get Started</Link>
                            </div>
                            {/* Header Btn End */}
              </div>
              {/* Main Menu End */}
              <div className="navbar-toggle"></div>
            </div>
          </nav>
          <div className="responsive-menu"></div>
        </div>
      </header>
        <div className="hero">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-12">
                        {/* Hero Content Start */}
                        <div className="hero-content">
                            {/* Section Title Start */}
                            <div className="section-title">
                                <h1 className="wow fadeInUp" data-cursor="-opaque"><span>भारत का</span> Live & Transparent <span>Crypto</span> Exchange</h1>
                                <p className="wow fadeInUp" data-wow-delay="0.2s">India's leading crypto exchange that makes crypto buying-selling easiest and secure with transparent liquidity.</p>
                            </div>
                            {/* Section Title End */}
                            
                            {/* Hero Button Start */}
                            <div className="hero-btn wow fadeInUp" data-wow-delay="0.4s">
                                <Link href="/contact" className="btn-primary-grediant">Get Started Today</Link>
                            </div>
                            {/* Hero Button End */}

                            {/* Hero Company Slider Start */}
                            <div className="hero-company-slider">
                                <p>Already chosen by the leaders</p>

                                <div className="swiper">
                                    <div className="swiper-wrapper">
                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-1.svg" alt="Company Logo 1" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}

                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-2.svg" alt="Company Logo 2" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}

                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-3.svg" alt="Company Logo 3" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}
                                        
                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-4.svg" alt="Company Logo 4" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}
                                        
                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-1.svg" alt="Company Logo 1" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}
                                        
                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-2.svg" alt="Company Logo 2" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}

                                        {/* Company Logo Start */}
                                        <div className="swiper-slide">
                                            <div className="company-logo">
                                                <Image src="/assets/images/company-logo-3.svg" alt="Company Logo 3" width={120} height={40} />
                                            </div>
                                        </div>
                                        {/* Company Logo End */}
                                    </div>
                                </div>
                            </div>
                            {/* Hero Company Slider End */}
                        </div>
                        {/* Hero Content End */}
                    </div>
                </div>
            </div>
        </div>
        <div className="hero1 ico_about_section">
            <div className="container">
                <div className="row section-row align-items-center m-auto justify-content-center">
                    <div className="col-lg-5">
                        <div>
                            <h1 className="mb-5 text-light font-weight-bold">
                                <span>From </span>
                                <span className="gradient-text">USDT</span> 
                                to <span className="gradient-text">INR</span> to your Bank in Minute
                            </h1>
                            <Link href="/contact" className=" btn-primary-grediant">Register</Link>

                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="ico_about_image">
                            <div className="ripple_shape">
                                <svg viewBox="0 0 501 455" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M500.5 227.5C500.5 352.824 388.618 454.5 250.5 454.5C112.382 454.5 0.5 352.824 0.5 227.5C0.5 102.176 112.382 0.5 250.5 0.5C388.618 0.5 500.5 102.176 500.5 227.5Z" stroke="url(#sro_paint0)"></path>
                                <path d="M463.5 247.5C463.5 361.81 368.15 454.5 250.5 454.5C132.85 454.5 37.5 361.81 37.5 247.5C37.5 133.19 132.85 40.5 250.5 40.5C368.15 40.5 463.5 133.19 463.5 247.5Z" stroke="url(#sro_paint1)"></path>
                                <path d="M425.5 268C425.5 371.031 347.12 454.5 250.5 454.5C153.88 454.5 75.5 371.031 75.5 268C75.5 164.969 153.88 81.5 250.5 81.5C347.12 81.5 425.5 164.969 425.5 268Z" stroke="url(#sro_paint2)"></path>
                                <path d="M379.5 268C379.5 343.97 321.715 405.5 250.5 405.5C179.285 405.5 121.5 343.97 121.5 268C121.5 192.03 179.285 130.5 250.5 130.5C321.715 130.5 379.5 192.03 379.5 268Z" stroke="url(#sro_paint3)"></path>
                                <defs>
                                    <linearGradient id="sro_paint0" x1="250.5" y1="0" x2="250.5" y2="455" gradientUnits="userSpaceOnUse">
                                    <stop offset="0" stop-color="#2A246D"></stop>
                                    <stop offset="1" stop-color="#2A246D" stop-opacity="0"></stop>
                                    </linearGradient>
                                    <linearGradient id="sro_paint1" x1="250.5" y1="40" x2="250.5" y2="455" gradientUnits="userSpaceOnUse">
                                    <stop offset="0" stop-color="#2A246D"></stop>
                                    <stop offset="1" stop-color="#2A246D" stop-opacity="0"></stop>
                                    </linearGradient>
                                    <linearGradient id="sro_paint2" x1="250.5" y1="81" x2="250.5" y2="455" gradientUnits="userSpaceOnUse">
                                    <stop offset="0" stop-color="#2A246D"></stop>
                                    <stop offset="1" stop-color="#2A246D" stop-opacity="0"></stop>
                                    </linearGradient>
                                    <linearGradient id="sro_paint3" x1="250.5" y1="130" x2="250.5" y2="406" gradientUnits="userSpaceOnUse">
                                    <stop offset="0" stop-color="#2A246D"></stop>
                                    <stop offset="1" stop-color="#2A246D" stop-opacity="0"></stop>
                                    </linearGradient>
                                </defs>
                                </svg>
                            </div>
                            <div className="coin_image text-center">
                                <img src="https://html.xpressbuddy.com/coinpay/assets/images/about/about_image.svg" alt="About Image"/>
                            </div>

                        </div>
                    </div>
                    
                </div>
            </div>
            <div className="decoration_item shape_shadow_1">
                <img src="https://html.xpressbuddy.com/coinpay/assets/images/shapes/shape_poligon.svg" alt="Shape Color Shadow"/>
            </div>
            <div className="decoration_item shape_shadow_2">
                <img src="https://html.xpressbuddy.com/coinpay/assets/images/shapes/shape_poligon.svg" alt="Shape Color Shadow"/>
            </div>
        </div>
        <div className="our-services">
            <div className="container">
                <div className="row section-row">
                    <div className="col-lg-12">
                        <div className="section-title section-title-center">
                            <h3 className="wow fadeInUp">How to Start</h3>
                            <h2 className="wow fadeInUp" data-wow-delay="0.2s" data-cursor="-opaque">It is very simple and safe to start your <span>cryptocurrency</span> trading journey. Follow these simple steps to get started</h2>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-lg-4 col-md-6 wow fadeInUp">
                        <div className="guten-NiZyDI">
                            <div className="guten-column-wrapper">
                                <div>
                                    <h3 className=" mb-3">
                                        Register
                                    </h3>
                                    <div className="mb-0">
                                        <ul>
                                            <li><p>Lets begin start by simply clicking "Register" button look in the top right corner of the header, Fill in your basic information such as your full name, email address phone number and set a strong password.</p></li>
                                            <li><p>Make sure to use accurate information for a smooth verification process, then click next to verify received OTP, Congratulations you have successfully registered.</p></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-lg-4 col-md-6 wow fadeInUp">
                        <div className="guten-NiZyDI">
                            <div className="guten-column-wrapper">
                                <div>
                                    <h3 className="iconbox_title mb-3">
                                    ID Verification (KYC Process)
                                    </h3>
                                    <div className="mb-0">
                                        <ul>
                                            <li><p>Once your account is activated, you will need to complete the Know Your Customer (KYC) process. This is an important step to verify your identity and ensure the security of your transaction.</p></li>
                                            <li><p>Here your account (KYC) will be authenticated immediately, you just need an Aadhar number, PAN number and a live Selfie to be verified. all this may take you 5-10 minutes.</p></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 wow fadeInUp">
                        <div className="guten-NiZyDI">
                            <div className="guten-column-wrapper">
                                <div>
                                    <h3 className="iconbox_title mb-3">
                                    Deposit & Trade
                                    </h3>
                                    <div className="mb-0">
                                        <ul>
                                            <li><p>Before deposit funds to your wallet you need to verify your bank account once it done now your account ready to deposit and trade, Navigate to the deposit section of your account wallet.</p></li>
                                            <li><p>Select your preferred method of deposit INR or USDT, after deposit you feel ready, go to the swap and buy sell USDT smoothly like never before in indian crypto ecosystem.</p></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="d-none featured-sec">
            <div className="container">
            <div class="main-fetured-item">
                <div class="row">
                    <div class="col-md-4 wow fadeInUp" data-wow-duration="1.5s">
                        <div class="single-feaured-item">
                            <h3 class="feature-title">
                                Lowest Transaction Cost
                            </h3>
                            <p>
                                A better way to present your money using fully featured digital
                            </p>
                        </div>
                    </div>
                    <div class="col-md-4 wow fadeInUp" data-wow-duration="2s">
                        <div class="single-feaured-item">
                            <h3 class="feature-title">
                                Safe Smart Contracts 
                            </h3>
                            <p>
                                A better way to present your money using fully featured digital
                            </p>
                        </div>
                    </div>
                    <div class="col-md-4 wow fadeInUp" data-wow-duration="2.5s">
                        <div class="single-feaured-item">
                            <h3 class="feature-title">
                                Fast Blockchain Protocol
                            </h3>
                            <p>
                                A better way to present your money using fully featured digital
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="featured-poligonal-img wow fadeInUp" data-wow-duration="1.5s">
                <img class="poligonal-img" src="https://html.xpeedstudio.com/trypto/assets/images/feature/poligonal.png" alt=""/>
            </div>
            </div>
        </div>
        <div className="our-facts">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-title section-title-center">
                            <h3 className="wow fadeInUp">Our Features</h3>
                            <h2 className="wow fadeInUp" data-wow-delay="0.2s" data-cursor="-opaque">At InflivExchange, we are committed to providing our users with a platform that is not only advanced and user-friendly but also secure and reliable. Here’s a closer look at the core features that make <span>InflivExchange</span> stand out in the crowded landscape of <span>cryptocurrency</span> exchanges</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <section className="about-section section-b-space section-mb-space">
            <div className="bg-effect aos-init aos-animate"></div>
            <div className="container">
                <div className="row g-md-5 g-4">
                    <div className="col-lg-6 order-lg-0 order-1">
                        <div className="about-content">
                            <div>
                                <div className="title1">
                                    <span className="number-pattern">01.</span>
                                    <h2 className="text-white mb-4">Assets Security</h2>
                                </div>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Robust Protection:</h6>
                                <p> We employ state-of-the-art security measures to safeguard your digital assets. Our platform integrates advanced encryption technologies, ensuring that your funds and personal information are protected against unauthorized access.</p>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Cold Storage:</h6>
                                <p> A significant portion of our users' digital assets is stored in cold storage wallets. This offline storage method greatly reduces the risk of hacking and theft, as assets are not accessible via the internet.</p>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Two-Factor Authentication (2FA):</h6>
                                <p> For an added layer of security, we require two-factor authentication for all accounts. This means that in addition to your password, a second form of verification is needed to access your account, providing double the protection.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-img">
                            <img src="https://www.infliv.in/assets/landing/img/assets-security.png" className="img-fluid" alt="about"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="about-section right-version section-b-space section-mb-space">
            <div className="bg-effect aos-init aos-animate" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500"></div>
            <div className="container">
                <div className="row g-md-5 g-4">
                    <div className="col-lg-6">
                        <div className="about-img">
                            <img src="https://www.infliv.in/assets/landing/img/high-performance.png" className="img-fluid" alt="about"/>
                        </div>
                    </div>
                    <div className="col-lg-6 order-lg-0 order-1">
                        <div className="about-content">
                            <div>
                                <div className="title1">
                                    <span className="number-pattern">02.</span>
                                    <h2 className="text-white mb-4">High Performance</h2>
                                </div>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Speed and Reliability:</h6>
                                <p> Infliv Exchange is engineered for speed, handling millions of transactions seamlessly. Our platform ensures that your trades are executed in real-time, without lag, allowing you to take advantage of market movements as they happen.</p>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Scalability:</h6>
                                <p> As the crypto market grows, so does our platform. We are designed to scale with increasing demand, ensuring that performance remains smooth and uninterrupted, even during peak trading hours.</p>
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
                    <div className="col-lg-6 order-lg-0 order-1">
                        <div className="about-content">
                            <div>
                                <div className="title1">
                                    <span className="number-pattern">03.</span>
                                    <h2 className="text-white mb-4">Trade with Secure</h2>
                                </div>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Secure Trading Environment:</h6>
                                <p> Beyond safeguarding your assets, we ensure that every trade you make is secure. Our trading engine is built with industry-leading security protocols to prevent fraudulent activities and ensure fair trading practices.</p>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Continuous Monitoring:</h6>
                                <p> Our security team continuously monitors the platform for suspicious activity. We employ sophisticated detection techniques to identify and mitigate risks promptly, ensuring a secure trading environment for all users.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-img">
                            <img src="https://www.infliv.in/assets/landing/img/trading.png" className="img-fluid" alt="about"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="about-section right-version section-b-space section-mb-space">
            <div className="bg-effect aos-init aos-animate" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500"></div>
            <div className="container">
                <div className="row g-md-5 g-4">
                    <div className="col-lg-6">
                        <div className="about-img">
                            <img src="https://www.infliv.in/assets/landing/img/team.png" className="img-fluid" alt="about"/>
                        </div>
                    </div>
                    <div className="col-lg-6 order-lg-0 order-1">
                        <div className="about-content">
                            <div>
                                <div className="title1">
                                    <span className="number-pattern">04.</span>
                                    <h2 className="text-white mb-4">Professional Team</h2>
                                </div>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Expertise and Experience:</h6>
                                <p> InflivExchangeis backed by a team of professionals with deep expertise in blockchain technology, cybersecurity, and financial markets. Our team's extensive experience ensures that the platform remains at the forefront of the cryptocurrency exchange industry.</p>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Dedicated Support:</h6>
                                <p> Our professional team is not just about managing the platform; we're also here to support you. Whether you have a query about a transaction or need guidance on navigating the platform, our dedicated customer support team is available 24/7 to assist you.</p>
                                <h6 className="mb-1"><img src="https://themes.pixelstrap.net/mega_bot/assets/svg/tick.svg" class="img-fluid" alt="tick"/> Continuous Innovation:</h6>
                                <p> We believe in constant improvement and innovation. Our team is always working on new features and enhancements to ensure that InflivExchange remains a leader in the cryptocurrency exchange space, providing our users with the best possible buy experience.</p>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </section>
        <div className="our-testimonials position-relative">
        <div className="commu-rew"><img src="https://themes.pixelstrap.net/mega_bot/assets/images/feature-bg.png"/>
       </div>
            <div className="container">
                <div className="row section-row">
                    <div className="col-lg-12">
                        <div className="section-title section-title-center">
                            <h3 className="wow fadeInUp">Community Rewards</h3>
                            <h2 className="wow fadeInUp" data-wow-delay="0.2s" data-cursor="-opaque">Unlocking Potential with <span>IFV Token</span> and Earn Passive and Active Incomes</h2>
                        </div>
                    </div>
                </div>
                <div className="row m-auto justify-content-center">
                    <div className="col-lg-4">
                        <div className="testimonial-slider">
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="testimonial-item">
                                            <div className="testimonial-header">
                                                <div>
                                                    <h6 className='gradient-text-sm'>Multi-Type Referral Program</h6>
                                                </div>
                                                <div className="testimonial-quotes-img">
                                                    <img src="/assets/images/testimonials-quotes-img.svg" alt=""/>
                                                </div>
                                            </div>                                            
                                            <div className="testimonial-content">
                                                <p className='mb-3'><b>Earn by Referring Others:</b> Our Multi-Type Referral Program is structured to reward users who refer new traders to our platform. When your referrals register and trade, or participate in specific activities on InflivExchange, you receive a commission upto 70% of their trade or other activities in Indian Rupees.</p>
                                                <button className="btn-default btn-sm">Refer Friend</button>
                                                {/* <a data-cursor="pointer" className="btn-arrow" href="">
                                                    <div className="icon-arrow"><i className="iconsax" data-icon="arrow-up"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18.0711 10.3214C17.8811 10.3214 17.6911 10.2514 17.5411 10.1014L12.0011 4.56141L6.46109 10.1014C6.17109 10.3914 5.69109 10.3914 5.40109 10.1014C5.11109 9.81141 5.11109 9.33141 5.40109 9.04141L11.4711 2.97141C11.7611 2.68141 12.2411 2.68141 12.5311 2.97141L18.6011 9.04141C18.8911 9.33141 18.8911 9.81141 18.6011 10.1014C18.4611 10.2514 18.2611 10.3214 18.0711 10.3214Z" fill="#ffffff"></path>
  <path d="M12 21.2519C11.59 21.2519 11.25 20.9119 11.25 20.5019V3.67188C11.25 3.26188 11.59 2.92188 12 2.92188C12.41 2.92188 12.75 3.26188 12.75 3.67188V20.5019C12.75 20.9119 12.41 21.2519 12 21.2519Z" fill="#ffffff"></path>
</svg>

                                                        </i></div>View all
                                                </a> */}
                                            </div>                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>   
                    </div>
                    <div className="col-lg-4">
                        <div className="testimonial-slider">
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="testimonial-item">
                                            <div className="testimonial-header">
                                                <div>
                                                    <h6 className='gradient-text-sm'>IFV Holding Rewards</h6>
                                                </div>
                                                <div className="testimonial-quotes-img">
                                                    <img src="/assets/images/testimonials-quotes-img.svg" alt=""/>
                                                </div>
                                            </div>                                            
                                            <div className="testimonial-content">
                                                <p className='mb-3'><b>Hold and Earn:</b> Users have the opportunity to hod their IFV Tokens directly on our platform. Hoding not involves locking any portion of token . In return without any term, holder receive IFV Hold Reward every 60 minutes, which is your passive income.</p>
                                                <button className="btn-default btn-sm">Buy IFV</button>
                                            </div>                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>   
                    </div>
                    <div className="col-lg-4">
                        <div className="testimonial-slider">
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="testimonial-item">
                                            <div className="testimonial-header">
                                                <div>
                                                    <h6 className='gradient-text-sm'> Virtual VLP (Volume Liquidity Provider) Reward</h6>
                                                </div>
                                                <div className="testimonial-quotes-img">
                                                    <img src="/assets/images/testimonials-quotes-img.svg" alt=""/>
                                                </div>
                                            </div>                                            
                                            <div className="testimonial-content">
                                                <p className='mb-3'><b>Volume-Based Rewards:</b> The VLP Reward system is designed to reward users based on their refer liquid amount volume. This passive income stream benefits active users by giving virtual VLP amount upto 70% of their refer liquid amount volume and .</p>
                                                <button className="btn-default btn-sm">Get VLP</button>
                                            </div>                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>   
                    </div>
                    <div className="col-lg-4">
                        <div className="testimonial-slider">
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="testimonial-item">
                                            <div className="testimonial-header">
                                                <div>
                                                    <h6 className='gradient-text-sm'> High LP (Liquidity Provider) Reward</h6>
                                                </div>
                                                <div className="testimonial-quotes-img">
                                                    <img src="/assets/images/testimonials-quotes-img.svg" alt=""/>
                                                </div>
                                            </div>                                            
                                            <div className="testimonial-content">
                                                <p className='mb-3'><b>Boost Your Earnings by Providing Liquidity:</b>  Users who contribute to the liquidity pools of selected trading pairs on our platform will earn LP Rewards. By adding your assets to these pools, you help facilitate smoother trades and, in return, earn a portion of the trading fees generated every 60 minutes.</p>
                                                <button className="btn-default btn-sm">Provide Liquidity</button>
                                            </div>                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>   
                    </div>
                    <div className="col-lg-4">
                        <div className="testimonial-slider">
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="testimonial-item">
                                            <div className="testimonial-header">
                                                <div>
                                                    <h6 className='gradient-text-sm'>Join the InflivExchange Community</h6>
                                                </div>
                                                <div className="testimonial-quotes-img">
                                                    <img src="/assets/images/testimonials-quotes-img.svg" alt=""/>
                                                </div>
                                            </div>                                            
                                            <div className="testimonial-content">
                                                <p className='mb-3'>Our Community Rewards program is more than just an incentive system; it's a way for us to give back to our users and empower them to grow with us. By participating in these reward schemes, you're not only enhancing your own financial portfolio but also contributing to the strength and liquidity of the InflivExchange ecosystem.</p>
                                            </div>                                        
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>   
                    </div>
                </div>
            </div>
        </div>
        <div className="our-faqs">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="faqs-content">
                            <div class="section-title">
                                <h3 className="wow fadeInUp">faq's</h3>
                                <h2 className="wow fadeInUp" data-wow-delay="0.2s" data-cursor="-opaque">Find answers to the most common <br/><span>questions</span> about our platform</h2>
                            </div>

                            <div>
                                <img src="/assets/images/faq.png" className="faqimg"/>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="faq-accordion" id="accordion">
                            <div className="accordion-area wow fadeInUp">
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading1">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                                            <span className="number">1</span>What is cryptocurrency?</button>
                                    </h2>
                                    <div id="collapse1" className="accordion-collapse collapse" aria-labelledby="heading1" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>Cryptocurrency is nothing but a form of digital currency, which is designed to be anonymous and secure. It is associated with the internet, which uses cryptography - the process in which one converts data into an indecipherable code. It's mainly used to track transfers and purchases. The first cryptocurrency ever created was Bitcoin (2009).</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading2">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="true" aria-controls="collapse2">
                                            <span className="number">2</span>Which cryptocurrency can I swap on Infliv exchange? </button>
                                    </h2>
                                    <div id="collapse2" className="accordion-collapse collapse" aria-labelledby="heading2" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>Currently you can Swap USD Tether(USDT) digital assets. USDT is the most popular and no.3 position stable crypto in the crypto market.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading3">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="true" aria-controls="collapse3">
                                            <span className="number">3</span>Will Infliv exchange add more coins in the future? </button>
                                    </h2>
                                    <div id="collapse3" className="accordion-collapse collapse" aria-labelledby="heading3" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>Yes, we will add more cryptocurrencies in the near future</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading4">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="true" aria-controls="collapse4">
                                            <span className="number">4</span>Can I trade on Infliv exchange without KYC submission? </button>
                                    </h2>
                                    <div id="collapse4" className="accordion-collapse collapse" aria-labelledby="heading4" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No. In order to swap on Infliv exchange, you must first register and submit all the necessary KYC documents for verification.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading5">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="true" aria-controls="collapse5">
                                            <span className="number">5</span>Can I have multiple accounts on Infliv exchange? </button>
                                    </h2>
                                    <div id="collapse5" className="accordion-collapse collapse" aria-labelledby="heading5" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No. You can create only one account on Infliv exchange.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading6">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse6" aria-expanded="true" aria-controls="collapse6">
                                            <span className="number">6</span>What is the minimum trade amount? </button>
                                    </h2>
                                    <div id="collapse6" className="accordion-collapse collapse" aria-labelledby="heading6" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>You can Sell minimum 1 USDT anytime and as per your need you can Buy USDT in only ₹100.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading7">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse7" aria-expanded="true" aria-controls="collapse7">
                                            <span className="number">7</span>Can I deposit INR from a different bank, i.e., which is not verified in my Infliv account? </button>
                                    </h2>
                                    <div id="collapse7" className="accordion-collapse collapse" aria-labelledby="heading7" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No, you cannot deposit from a different bank. You have to deposit money through the bank you have verified on your Infliv account. Should you go ahead and deposit money from a different bank, the amount will be refunded to you in 15 days.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading8">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse8" aria-expanded="true" aria-controls="collapse8">
                                            <span className="number">8</span>What is the swap fee on Infliv Exchange? </button>
                                    </h2>
                                    <div id="collapse8" className="accordion-collapse collapse" aria-labelledby="heading8" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>USDT Buy or Sell Swap fee is 0.59% including GST on Infliv exchange.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='accordion-card active'>
                                    <h2 className="accordion-header" id="heading9">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse9" aria-expanded="true" aria-controls="collapse9">
                                            <span className="number">9</span>How to withdraw funds from Infliv exchange to a Bank account? </button>
                                    </h2>
                                    <div id="collapse9" className="accordion-collapse collapse" aria-labelledby="heading9" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>Go to 'IWallet' page and click the INR withdrawal button now enter the amount you want to withdraw, verify Pin and OTP then click 'Submit'. The Withdrawal amount will be sent to your bank account within minimum 3 to 24 working hours.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="cursor"></div>
        <div id="cursor-border"></div>
    </>
  );
}
