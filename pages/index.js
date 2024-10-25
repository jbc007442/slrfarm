import { useEffect, useState,useContext } from "react"
import $ from 'jquery'
import Link from "next/link";
import {formatCurrency} from '@/utils/comman'
import Modal from 'react-bootstrap/Modal';
import {ContextData} from "@/context/authcontext"

export default function Home() {
	const {authData} = useContext(ContextData)
	const [data,setData] = useState()
const [faqData,setFaqData] = useState()
  useEffect(()=>{
	if(faqData?.length > 0){
		// $('.accordion').find('.accordion-title').on('click', function(){
		// 	// Adds Active Class
		// 	$(this).toggleClass('active');
		// 	// Expand or Collapse This Panel
		// 	$(this).next().slideToggle('slow');
		// 	// Hide The Other Panels
		// 	// $('.accordion-content').not($(this).next()).slideUp('slow');
		// 	// Removes Active Class From Other Titles
		// 	$('.accordion-title').not($(this)).removeClass('active');		
		// 	$('.accordion-content').not($(this)).css({'display':'none'});		
		// });
	}
  },[faqData])

const getdata = async() =>{
	let response = await fetch(process.env.API_URL+"get-realtime-data", {
	method: 'GET',
	headers:{'content-type': 'application/json'}
	});
	response = await response.json()
	setData(response.data)
	setFaqData(response.data?.getFaqData || [])
}
useEffect(()=>{
	getdata()
	setInterval(()=>{
		getdata()
	},60000)
	
},[])
var startDate = new Date(process.env.SITESTARTDATE * 1000);
function getTimeDifference(startDate) {
    var now = new Date();
    var difference = now - startDate;
    var days = Math.floor(difference / (1000 * 60 * 60 * 24));
    var hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((difference % (1000 * 60)) / 1000);
    return {
        days: days,
        hours: hours,
        minutes: minutes,
        seconds: seconds
    };
}
const [stTimer,setStTimer] = useState('')
function updateCounter(startDate) {
    var timeDifference = getTimeDifference(startDate);
    setStTimer([timeDifference.days >= 10 ? timeDifference.days : '0'+timeDifference.days,
		timeDifference.hours >= 10 ? timeDifference.hours : '0'+timeDifference.hours,
		timeDifference.minutes >= 10 ? timeDifference.minutes : '0'+timeDifference.minutes,
		timeDifference.seconds >= 10 ? timeDifference.seconds : '0'+timeDifference.seconds]);
}

setInterval(function() {
    updateCounter(startDate);
}, 1000); 
useEffect(()=>{
   if(faqData?.length > 0){
		$(function() {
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
		});
   }
},[faqData])
const [stmodel,setStmodel] = useState(false)
useEffect(()=>{
	if(authData?.email){
	setStmodel(true)
	}
},[authData])
const setShowPromoMdl = (t) =>{
	setStmodel(t)
}
  return (
	
    <>
	<section id="home" className="home-area hero-equal-height section-padding">
		<div className="container">
			<div className="row">
			    <div className="col-lg-5 col-md-12 mimage">
					<div className="home-content-image">
						<img src="/assets/landing/home-screen.gif" alt="home images"/>
					</div>
				</div>
				<div className="col-lg-7 col-md-12">
					<div className="home-content z-index position-relative">
						<h1><span className="landing-home-blue">भारत का</span> <span className="landing-home-primary">Live</span> <br/><span className="text-warning">
						<span className="landing-home-primary">& Transparent </span>
						<div className="codinfox-changing-keywords" id="change">
							<strong>
								<b className="loophidden landing-home-blue">USDT</b><br/>
								<b className="loophidden landing-home-blue">Crypto</b><br/>
								<b className="loophidden landing-home-blue">USDT</b><br/>
								<b className="loophidden landing-home-blue">Crypto</b>
							</strong>
						</div>
						 <span className="landing-home-exc">Exchange</span></span></h1>
						<p>India's leading crypto exchange that makes crypto buying-selling easiest and secure with transparent liquidity.</p>
						<div className="home-button-box">
							<a href="/auth/register" className="button home-btn-1">Get Started</a>
						</div>
					</div>
				</div>
				<div className="col-lg-5 col-md-12 dimage">
					<div className="home-content-image">
						<img src="/assets/landing/home-screen.gif" alt="home images"/>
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
						<div className="home-content z-index position-relative">
							<h1 className="text-light font-weight-bold">
							<span>From </span>
							<div className="codinfox-changing-keywords-2" id="change">
								<strong>
									<b className="loophidden">USDT</b><br/>
									<b className="loophidden">Crypto</b><br/>
									<b className="loophidden">USDT</b><br/>
									<b className="loophidden">Crypto</b>
								</strong>
							</div>
							to INR to your Bank in Minute</h1>
						</div>
					</div>
				</div>
				<div className="col-lg-5 col-md-12">
					<div className="hire-content-btn">
						<Link className="button" href="/auth/register">Register Now</Link>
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
							<p className="text-justify">Once your account is activated, you will need to complete the Know Your Customer (KYC) process. This is an important step to verify your identity and ensure the security of your transaction. Here your account (KYC) will be authenticated immediately, you just need an Aadhar number, PAN number and a live Selfie to be verified. all this may take you 5-10 minutes.</p>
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
							<div className="row">
								<div class="col-3 p-0">
									<div><span className="sitetimebox">{stTimer[0]}</span></div>
									<div className="sitetimersub"><span>Day(s)</span></div>
								</div>
								<div class="col-3 p-0">
									<div>
										<span className="sitetimebox">{stTimer[1]}</span></div>
										<div className="sitetimersub"><span>Hour(s)</span>
									</div>
								</div>
								<div class="col-3 p-0">
									<div>
										<span className="sitetimebox">{stTimer[2]}</span></div>
										<div className="sitetimersub"><span>Minute(s)</span>
									</div>
								</div>
								<div class="col-3 p-0">
									<div>
										<span className="sitetimebox">{stTimer[3]}</span></div>
										<div className="sitetimersub"><span>Second(s)</span>
									</div>
								</div>
							</div>
							<h3 className="counter-heading mt-3">Exchange Launching</h3>
						</div>
					</div>
				</div>
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<div>
								<span className="sitetimebox pr-4 pl-4">{data?.totalSwap || 0}</span>
							</div>
							<h3 className="counter-heading chead">Quality Swapping</h3>
						</div>
					</div>
				</div>
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<div>
								<span className=" sitetimebox  pr-4 pl-4">{data?.totalUser || 0}</span>
							</div>
							<h3 className="counter-heading chead">Happy Users</h3>
						</div>
					</div>
				</div>
				<div className="col-lg-3 col-md-6 counter-item">
					<div className="single-counter">
						<div className="counter-contents">
							<div>
								<span className=" sitetimebox pr-4 pl-4">{'₹'+data?.lpsdFund || 0}</span>
							</div>
							<h3 className="counter-heading chead">Liquidity</h3>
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
                            <div className="col-lg-5 mt-3">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/assets-security.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
                            <div className="col-lg-7 services-des mt-3 ml-auto mr-auto serdes-br-right">
								<div>
									<h3 className="text-primary">Assets Security</h3>
									<p><b>Robust Protection:</b> We employ state-of-the-art security measures to safeguard your digital assets. Our platform integrates advanced encryption technologies, ensuring that your funds and personal information are protected against unauthorized access.</p>
									<p><b>Cold Storage:</b> A significant portion of our users' digital assets is stored in cold storage wallets. This offline storage method greatly reduces the risk of hacking and theft, as assets are not accessible via the internet.</p>
									<p><b>Two-Factor Authentication (2FA):</b> For an added layer of security, we require two-factor authentication for all accounts. This means that in addition to your password, a second form of verification is needed to access your account, providing double the protection.</p>
								</div>
							</div>
						</div>
					</div>
					<div className="single-services-item">
						<div className="row">
						    <div className="col-lg-5 mimage">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/high-performance.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
                            <div className="col-lg-7 services-des serdes-br-left">
								<div>
									<h3 className="text-primary">High Performance</h3>
									<p><b>Speed and Reliability:</b> Infliv Exchange is engineered for speed, handling millions of transactions seamlessly. Our platform ensures that your trades are executed in real-time, without lag, allowing you to take advantage of market movements as they happen.</p>
									<p><b>Scalability:</b> As the crypto market grows, so does our platform. We are designed to scale with increasing demand, ensuring that performance remains smooth and uninterrupted, even during peak trading hours.</p>
								</div>
							</div>
							<div className="col-lg-5 dimage">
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
									<h3 className="text-primary">Trade with Secure</h3>
									<p><b>Secure Trading Environment:</b> Beyond safeguarding your assets, we ensure that every trade you make is secure. Our trading engine is built with industry-leading security protocols to prevent fraudulent activities and ensure fair trading practices.</p>
									<p><b>Continuous Monitoring:</b> Our security team continuously monitors the platform for suspicious activity. We employ sophisticated detection techniques to identify and mitigate risks promptly, ensuring a secure trading environment for all users.</p>
								</div>
							</div>
						</div>
					</div>
					<div className="single-services-item">
						<div className="row">
						    <div className="col-lg-5 mimage">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/team.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
                            <div className="col-lg-7 services-des serdes-br-left">
								<div>
									<h3 className="text-primary">Professional Team</h3>
									<p><b>Expertise and Experience:</b> InflivExchangeis backed by a team of professionals with deep expertise in blockchain technology, cybersecurity, and financial markets. Our team's extensive experience ensures that the platform remains at the forefront of the cryptocurrency exchange industry.</p>
									<p><b>Dedicated Support:</b> Our professional team is not just about managing the platform; we're also here to support you. Whether you have a query about a transaction or need guidance on navigating the platform, our dedicated customer support team is available 24/7 to assist you.</p>
									<p><b>Continuous Innovation:</b> We believe in constant improvement and innovation. Our team is always working on new features and enhancements to ensure that InflivExchange remains a leader in the cryptocurrency exchange space, providing our users with the best possible buy experience.</p>
								</div>
							</div>
							<div className="col-lg-5 dimage">
								<div className="align-items-center d-flex h-100 justify-content-center text-center">
									<img src="/assets/landing/img/team.png" className="ser-img" alt="services icon"/>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12 mt-4"><p className="text-center">At Infliv Exchange, we are more than just a cryptocurrency exchange; we are a comprehensive ecosystem designed to meet the needs of today’s digital asset traders. Our commitment to security, performance, and support is what makes us a trusted partner in your cryptocurrency trading journey.
              </p></div>
			</div>
		</div>
	</section>
	<section className="section-padding">
		<div className="container">
		    <div className="row">
                <div className="col-sm-12">
					<div className="section-title">
						<h2>Community Rewards</h2>
						<h5 className="text-muted">Unlocking Potential with IFV Token and Earn Passive and Active Incomes </h5>
					</div>
                </div>
            </div>
			<div className="row comm-rew">
			    <div className="col-xl-4 col-md-12">
					<div className="card-container">
						<div className="card">
							<Link href="/referral">
								<div className="card--display">
								    <h6 className="font-w50 text-black">Multi-Type Referral Program</h6>
									<p className="mt-2">Earn by Referring Others: Our Multi-Type Referral Program is structured to reward users who refer new traders to our platform. When your referrals register and trade, or participate in specific activities on InflivExchange, you receive a commission upto 70% of their trade or other activities in Indian Rupees.</p>
									<p className="link text-primary "><b>Refer Friend</b></p>
								</div>
							</Link>
							<div className="card--border">
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-4 col-md-12">
					<div className="card-container">
						<div className="card">
						    <Link href="https://pancakeswap.finance/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&outputCurrency=0x198958753988228c100556B5C38e784862687219"  target="_blank">
								<div className="card--display">
								    <h6 className="font-w50 text-black">IFV Holding Rewards</h6>
									<p className="mt-2">Hold and Earn: Users have the opportunity to hod their IFV Tokens directly on our platform. Hoding not involves locking any portion of token . In return without any term, holder receive IFV Hold Reward every 60 minutes, which is your passive income.</p>
									<p className="link text-primary "><b>Buy IFV</b></p>
								</div>
							</Link>
							<div className="card--border">
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-4 col-md-12">
					<div className="card-container">
						<div className="card">
						    <Link href="/farming">
								<div className="card--display">
								    <h6 className="font-w50 text-black"> Virtual VLP (Volume Liquidity Provider) Reward</h6>
									<p className="mt-2">Volume-Based Rewards: The VLP Reward system is designed to reward users based on their refer liquid amount volume. This passive income stream benefits active users by giving virtual VLP amount upto 70% of their refer liquid amount volume and .</p>
									<p className="link text-primary "><b>Get VLP</b></p>
								</div>
							</Link>
							<div className="card--border">
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-2 col-md-12"></div>
				<div className="col-xl-4 col-md-12">
					<div className="card-container">
						<div className="card">
						    <Link href="/liquidity">
								<div className="card--display">
								    <h6 className="font-w50 text-black"> High LP (Liquidity Provider) Reward</h6>
									<p className="mt-2">Boost Your Earnings by Providing Liquidity: Users who contribute to the liquidity pools of selected trading pairs on our platform will earn LP Rewards. By adding your assets to these pools, you help facilitate smoother trades and, in return, earn a portion of the trading fees generated every 60 minutes.</p>
									<p className="link text-primary "><b>Provide Liquidity</b></p>
								</div>
							</Link>
							<div className="card--border">
							</div>
						</div>
					</div>
				</div>
				
				<div className="col-xl-4 col-md-12">
					<div className="card-container">
						<div className="card">
						    <Link href="/">
								<div className="card--display">
								    <h6 className="font-w50 text-black">Join the InflivExchange Community</h6>
									<p className="mt-2">Our Community Rewards program is more than just an incentive system; it's a way for us to give back to our users and empower them to grow with us. By participating in these reward schemes, you're not only enhancing your own financial portfolio but also contributing to the strength and liquidity of the InflivExchange ecosystem.</p>
								</div>
							</Link>
							<div className="card--border">
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-2 col-md-12"></div>
				<div className="col-md-12">
					<p className="text-center">Dive into the world of cryptocurrency trading with InflivExchange, and take advantage of these rewarding opportunities today. Whether you're earning through Liquidity Provision, Holding, Trading, or Referrals, there's a place for you in our community.</p>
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
							{faqData?.map((f,k)=>{
								return <li className="accordion-item" key={k}>
									<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> {f.question}</a>
									<p className="accordion-content">{f.answer}</p>
								</li>
							})}
							
						</ul>
					</div>
				</div>
			</div>
		</div>
	</section>
	<Modal show={stmodel}  centered  backdrop="static" >
			<Modal.Body className="pb-2">
				<div className="row pb-3 sthead">
					<div className="col-xl-11">
						<div className="font-w50">Complete mandatory step to continue
						</div>
					</div>
					<div className="col-xl-1">
						<div className="text-center cursor-pointer" onClick={()=>setShowPromoMdl(false)}><i className="fa fa-close"></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t35 stborder">
					<div className="col-xl-10">
						<div className="font-w50 text-info"><Link href="/kyc">KYC Verification
						</Link></div>
					</div>
					<div className="col-xl-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.kycStatus == 1 ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t35 stborder">
					<div className="col-xl-10">
						<div className="font-w50  text-info"><Link href="/profile">My State</Link>
						</div>
					</div>
					<div className="col-xl-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle"+(authData?.state ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t35 stborder">
					<div className="col-xl-10">
						<div className="font-w50  text-info"><Link href="/profile">Bank A/C Verification</Link>
						</div>
					</div>
					<div className="col-xl-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle"+(authData?.bankVerify ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t35 stborder">
					<div className="col-xl-10">
						<div className="font-w50 text-info"><Link href="/profile">Whitelist Crypto Address</Link>
						</div>
					</div>
					<div className="col-xl-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.whitelistCrypto ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t35 stborder">
					<div className="col-xl-10">
						<div className="font-w50  text-info"><Link href="/profile">Set Primary Wallet Address</Link>
						</div>
					</div>
					<div className="col-xl-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.whitePrimaryAdd ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t35 align-items-center">
					<div className="col-xl-10">
						<div className="font-w50  text-info"><Link href="/profile">Set a Withdrawal Password</Link>
						</div>
					</div>
					<div className="col-xl-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.isSetWithPin ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   
			</Modal.Body>
        </Modal>

    </>
  )
}
