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
					</div>
                </div>
            </div>
			<div className="row">
				<div className="col-lg-6 col-md-6">
					<div className="single-services-item">
						<div className="services-images">
							<img src="/assets/landing/services-icon-1.png" alt="services icon"/>
						</div>
						<div className="services-des">
							<h3>Assets Security</h3>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
						</div>
					</div>
				</div>
				<div className="col-lg-6 col-md-6">
					<div className="single-services-item">
						<div className="services-images">
							<img src="/assets/landing/services-icon-2.png" alt="services icon"/>
						</div>
						<div className="services-des">
							<h3>High Performance</h3>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
						</div>
					</div>
				</div>
				<div className="col-lg-6 col-md-6">
					<div className="single-services-item">
						<div className="services-images">
							<img src="/assets/landing/services-icon-3.png" alt="services icon"/>
						</div>
						<div className="services-des">
							<h3>Trade with Secure</h3>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
						</div>
					</div>
				</div>
				<div className="col-lg-6 col-md-6">
					<div className="single-services-item">
						<div className="services-images">
							<img src="/assets/landing/services-icon-4.png" alt="services icon"/>
						</div>
						<div className="services-des">
							<h3>Professional Team</h3>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
						</div>
					</div>
				</div>
				<div className="col-lg-6 col-md-6">
					<div className="single-services-item">
						<div className="services-images">
							<img src="/assets/landing/services-icon-5.png" alt="services icon"/>
						</div>
						<div className="services-des">
							<h3>Get free Wallet</h3>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
						</div>
					</div>
				</div>
				<div className="col-lg-6 col-md-6">
					<div className="single-services-item">
						<div className="services-images">
							<img src="/assets/landing/services-icon-6.png" alt="services icon"/>
						</div>
						<div className="services-des">
							<h3>Digital Currencies</h3>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
						</div>
					</div>
				</div>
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
								<h2>Leading the Trend in the Crypto World</h2>
								<p>We ensure quality and commitment throughout the development life-cycle</p>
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
