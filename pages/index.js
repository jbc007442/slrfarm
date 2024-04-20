import { useEffect } from "react"
import $ from 'jquery'

export default function Home() {
  useEffect(()=>{
	$('.accordion').find('.accordion-title').on('click', function(){
		// Adds Active Class
		$(this).toggleClass('active');
		// Expand or Collapse This Panel
		$(this).next().slideToggle('slow');
		// Hide The Other Panels
		$('.accordion-content').not($(this).next()).slideUp('slow');
		// Removes Active Class From Other Titles
		$('.accordion-title').not($(this)).removeClass('active');		
	});
  })
  return (
	
    <>
	<section id="home" className="home-area hero-equal-height section-padding">
		<div className="container">
			<div className="row">
				<div className="col-lg-6 col-md-12">
					<div className="home-content z-index position-relative">
						<h1 className="text-primary"><span className="text-warning">भारत का</span> World 1st Peer Liquid <span className="text-warning">
						<div class="codinfox-changing-keywords" id="change">
							<strong>
								<b class="loophidden">USDT</b><br/>
								<b class="loophidden">Crypto</b><br/>
								<b class="loophidden">USDT</b><br/>
								<b class="loophidden">Crypto</b>
							</strong>
						</div>
						 Exchange</span></h1>
						<p>India's leading crypto exchange that makes crypto buying-selling easiest and secure with transparent liquidity.</p>
						<div className="home-button-box">
							<a href="#" className="button home-btn-1">Get Started</a>
						</div>
					</div>
				</div>
				<div className="col-lg-6 col-md-12">
					<div className="home-content-image">
						<img src="/assets/landing/home-front.png" alt="home images"/>
					</div>
				</div>
			</div>
		</div>
	</section>
	<section className="hire-area section-padding">
		<div className="container">
			<div className="row">
				<div className="col-lg-7 col-md-12">
					<div className="hire-content-dec">
						<h2>From USDT/CRYPTO(animated) to INR to your Bank in Minute</h2>
					</div>
				</div>
				<div className="col-lg-5 col-md-12">
					<div className="hire-content-btn">
						<a className="button" href="#">Register Now</a>
					</div>
				</div>
			</div>
		</div>
	</section>
    <section className="work-process section-padding">
        <div className="container">
			<div className="row">
				<div className="col-md-8 m-auto">
					<div className="section-title">
						<h2>How to Start</h2>
						<h5 className="text-muted">It is very simple and safe to start your cryptocurrency trading journey. Follow these simple steps to get started</h5>
					</div>
				</div>
			</div>
            <div className="row">
                <div className="col-lg-4 col-md-6">
					<div className="work-process-content">
						<div className="work-process-icon">
							<span>1</span>
						</div>
						<div className="work-process-dec">
							<h3>Register</h3>
							<p className="text-justify">Lets begin start by simply clicking "Register" button look in the top right corner of the header, Fill in your basic information such as your full name, email address phone number and set a strong password.  make sure to use accurate information for a smooth verification process, then click next to verify received OTP,  Congratulations you have successfully registered.</p>
						</div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="work-process-content line-hr">
						<div className="work-process-icon">
							<span>2</span>
						</div>
						<div className="work-process-dec">
							<h3>ID Verification (KYC Process)</h3>
							<p className="text-justify">Once your account is activated, you will need to complete the Know Your Customer (KYC) process. This is an important step to verify your identity and ensure the security of your transaction. Here your account (KYC) will be authenticated immediately, you just need an Aadhaar number, PAN number and a live Selfie to be verified. all this may take you 5-10 minutes.</p>
						</div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="work-process-content">
						<div className="work-process-icon">
							<span>3</span>
						</div>
						<div className="work-process-dec">
							<h3>Deposit  &amp; Trade</h3>
							<p className="text-justify">Before deposit funds to your wallet you need to verify your bank account once it done now your account ready to deposit and trade, Navigate to the deposit section of your account wallet, select your preferred method of deposit INR or USDT,  after deposit you feel ready, go to the swap and buy sell USDT smoothly like never before in indian crypto ecosystem.</p>
						</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
	<section className="counter-area section-padding">
		<div className="container">
			<div className="row">
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<h2>
								<span className="counter-number">4</span>
								<span>Years</span>
							</h2>
							<h3 className="counter-heading">Reliable Exchange</h3>
						</div>
					</div>
				</div>
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<h2>
								<span className="counter-number">700</span>
								<span>+</span>
							</h2>
							<h3 className="counter-heading">Quality Projects</h3>
						</div>
					</div>
				</div>
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<h2>
								<span className="counter-number">130</span>
							</h2>
							<h3 className="counter-heading">Countries with 5 Million Users</h3>
						</div>
					</div>
				</div>
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<h2>
								<span className="counter-number">10</span>
								<span>Billion</span>
							</h2>
							<h3 className="counter-heading">High Liquidity</h3>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<section id="services" className="services-area section-padding">
		<div className="container">
            <div className="row">
                <div className="col-sm-12">
					<div className="section-title">
						<h2>Our Features</h2>
						<h5 className="text-muted">At InflivExchange, we are committed to providing our users with a platform that is not only advanced and user-friendly but also secure and reliable. Here’s a closer look at the core features that make InflivExchange stand out in the crowded landscape of cryptocurrency exchanges:</h5>
					</div>
                </div>
            </div>
			<div className="row">
				<div className="col-lg-12">
					<div className="single-services-item">
						<div className="row">
                            <div className="col-lg-5">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/assets-security.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
                            <div className="col-lg-7 services-des serdes-br-right">
								<div>
									<h3 class="text-primary">Assets Security</h3>
									<p><b>Robust Protection:</b> We employ state-of-the-art security measures to safeguard your digital assets. Our platform integrates advanced encryption technologies, ensuring that your funds and personal information are protected against unauthorized access.</p>
									<p><b>Cold Storage:</b> A significant portion of our users' digital assets is stored in cold storage wallets. This offline storage method greatly reduces the risk of hacking and theft, as assets are not accessible via the internet.</p>
									<p><b>Two-Factor Authentication (2FA):</b> For an added layer of security, we require two-factor authentication for all accounts. This means that in addition to your password, a second form of verification is needed to access your account, providing double the protection.</p>
								</div>
							</div>
						</div>
					</div>
					<div className="single-services-item">
						<div className="row">
                            <div className="col-lg-7 services-des serdes-br-left">
								<div>
									<h3 class="text-primary">High Performance</h3>
									<p><b>Speed and Reliability:</b> Infliv Exchange is engineered for speed, handling millions of transactions seamlessly. Our platform ensures that your trades are executed in real-time, without lag, allowing you to take advantage of market movements as they happen.</p>
									<p><b>Scalability:</b> As the crypto market grows, so does our platform. We are designed to scale with increasing demand, ensuring that performance remains smooth and uninterrupted, even during peak trading hours.</p>
								</div>
							</div>
							<div className="col-lg-5">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/high-performance.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
						</div>
					</div>
					<div className="single-services-item">
						<div className="row">
                            <div className="col-lg-5">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/trading.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
                            <div className="col-lg-7 services-des serdes-br-right">
								<div>
									<h3 class="text-primary">Trade with Secure</h3>
									<p><b>Secure Trading Environment:</b> Beyond safeguarding your assets, we ensure that every trade you make is secure. Our trading engine is built with industry-leading security protocols to prevent fraudulent activities and ensure fair trading practices.</p>
									<p><b>Continuous Monitoring:</b> Our security team continuously monitors the platform for suspicious activity. We employ sophisticated detection techniques to identify and mitigate risks promptly, ensuring a secure trading environment for all users.</p>
								</div>
							</div>
						</div>
					</div>
					<div className="single-services-item">
						<div className="row">
                            <div className="col-lg-7 services-des serdes-br-left">
								<div>
									<h3 class="text-primary">Professional Team</h3>
									<p><b>Expertise and Experience:</b> InflivExchangeis backed by a team of professionals with deep expertise in blockchain technology, cybersecurity, and financial markets. Our team's extensive experience ensures that the platform remains at the forefront of the cryptocurrency exchange industry.</p>
									<p><b>Dedicated Support:</b> Our professional team is not just about managing the platform; we're also here to support you. Whether you have a query about a transaction or need guidance on navigating the platform, our dedicated customer support team is available 24/7 to assist you.</p>
									<p><b>Continuous Innovation:</b> We believe in constant improvement and innovation. Our team is always working on new features and enhancements to ensure that InflivExchange remains a leader in the cryptocurrency exchange space, providing our users with the best possible buy experience.</p>
								</div>
							</div>
							<div className="col-lg-5">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/team.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12 mt-4"><p>At Infliv Exchange, we are more than just a cryptocurrency exchange; we are a comprehensive ecosystem designed to meet the needs of today’s digital asset traders. Our commitment to security, performance, and support is what makes us a trusted partner in your cryptocurrency trading journey.
</p></div>
			</div>
		</div>
	</section>
	<section className="about-area  section-padding">
		<div className="container">
			<div className="row">
				<div className="col-lg-12 col-md-12">
					<div className="row">
						<div className="col-lg-12 col-md-12">
							<div className="about-info">
								<h2>Community Rewards</h2>
								<h5 className="text-white">Unlocking Potential with IFV Token and Earn Passive and Active Incomes</h5>
							</div>
						</div>
						<div className="col-sm-3 col-xs-6">
							<div className="about-feature-item">
								<div className="about-feature-icon">
									<span className="ti-shine"></span>
								</div>
								<h6>Global Intelligence</h6>
								<p>We ensure quality and commitment throughout the development life-cycle</p>
							</div>
						</div>
						<div className="col-sm-3 col-xs-6">
							<div className="about-feature-item">
								<div className="about-feature-icon">
									<span className="ti-id-badge"></span>
								</div>
								<h6>Strategy Partners</h6>
								<p>We ensure quality and commitment throughout the development life-cycle</p>
							</div>
						</div>
						<div className="col-sm-3 col-xs-6">
							<div className="about-feature-item">
								<div className="about-feature-icon">
									<span className="ti-stats-up"></span>
								</div>
								<h6>Significant Performance</h6>
								<p>We ensure quality and commitment throughout the development life-cycle</p>
							</div>
						</div>
						<div className="col-sm-3 col-xs-6">
							<div className="about-feature-item">
								<div className="about-feature-icon">
									<span className="ti-layout-media-center-alt"></span>
								</div>
								<h6>Quality Experience</h6>
								<p>We ensure quality and commitment throughout the development life-cycle</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<section id="faq" className="faq-area section-padding">
		<div className="container">
			<div className="row">
				<div className="col-md-12">
					<div className="section-title">
						<h2>Frequently Asked Questions</h2>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-lg-10 offset-lg-1 col-md-12">
					<div className="faq-accordion first-faq">
						<ul className="accordion">
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> How can one buy/sell Crypto tokens?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehender</p>
							</li>
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> Where can I safely store my Crypto tokens?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa officia deserunt mollit anim id est laborum.</p>
							</li>
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> What is the initial price of the Crypto token?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa officia deserunt mollit anim id est laborum.</p>
							</li>
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> Can I get cashback when purchasing Crypto tokens?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa officia deserunt mollit anim id est laborum.</p>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</section>
	

    </>
  )
}
