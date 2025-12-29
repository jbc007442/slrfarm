'use client'
import { checkEmail } from "@/utils/comman"
import { useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import Image from 'next/image';
import Link from "next/link";
export default function Footer() {
	const [email, setEmail] = useState('')
	const [subLoader, setSubLoader] = useState(false)
	const subscribeEmail = async () => {
		if (subLoader) { return false }
		if (!email || email == '') {
			toast.error("Enter Email")
			return false
		}
		if (!checkEmail(email)) {
			toast.error("Invalid Email")
			return false
		}
		setSubLoader(true)
		let response = await fetch(process.env.API_URL + "subscribe-email", {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				email: email
			})
		});
		if (response.status == 200) {
			setSubLoader(false)
			response = await response.json()
			setEmail('')
			toast.success("Your email has been subscribe successfully")
		} else {
			setSubLoader(false)
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			} else {
				toast.error(response.message)
			}
		}
	}
	return <>
		<footer className="container-fluid custom-section footer-section">
			<div className="footer-inner">
				<div className="row">
					<div className="col-lg-4 col-md-6 col-sm-6  wow fadeInUp" data-wow-delay="0.8s">
						<div>
							<Image src="/assets/images/logo/footer-logo.png" alt="Footer Logo" width={95} height={28} /> {/* Adjust width/height as needed */}
							<p className="footer-des">Infliv is India's most secure peer liquid crypto
								exchange with satisfied customers buy-sell USDT
								at the best prices, also users can contribute to the
								liquidity pool to earn rewards.</p>
						</div>
						<div className='row mt-20'>
							<div className='col-md-12 footer-mainbox'>
								<div className='footer-socialbox'>
									<Image src="/assets/images/twitter.png" alt="twitter" width={20} height={20} />
								</div>
								<div className='footer-socialbox'>
									<Image src="/assets/images/github.png" alt="github" width={20} height={20} />
								</div>
								<div className='footer-socialbox'>
									<Image src="/assets/images/linkedin.png" alt='linkedin' width={20} height={20} />
								</div>
								<div className='footer-socialbox'>
									<Image src="/assets/images/youtube.png" alt='youtube' width={20} height={20} />
								</div>
							</div>
						</div>
					</div>

					<div className="col-lg-3 col-md-6 col-sm-6 wow fadeInUp offset-lg-1 " data-wow-delay="0.9s">
						<div>

							{/* Footer Links Start */}
							<div className="footer-links">
								<h3 className='footer-link-title'>Company</h3>
								<ul className="list-inline mb-0">
									<li><Link href="/assets/terms-condition.pdf" target="_blank" className='footer-lnk'>Blog</Link></li>
									<li><Link href="/assets/terms-condition.pdf" target="_blank" className='footer-lnk'>Term Of Use</Link></li>
									<li><Link href="/assets/privacy-policy.pdf" target="_blank" className='footer-lnk'>Privacy Policy</Link></li>
									<li><Link href="/assets/kyc-condition.pdf" target="_blank" className='footer-lnk'>KYC & PMLA Policy</Link></li>

								</ul>
							</div>
							{/* Footer Links End */}
						</div>
					</div>

					<div className="col-lg-4 mb-0 wow fadeInUp" data-wow-delay="1s">
						{/* Footer Links Start */}
						<div className="footer-links">
							<h3 className='footer-link-title'>Our Location</h3>
							<p className='footer-lnk'>care@infliv.in</p>
							<p className='footer-lnk'>
								8/8, 2nd Floor, Dakshin Gangotri, Supela, Bhilai, Chhattisgarh 490023, INDIA
							</p>
						</div>
						<div className="footer-links footer-privacy-policy mt-4">
							<div className="contact-box">
								<div className="contact-email-box">
									<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="contact-email-input footer-contact-input" placeholder="Enter your email" />
									<button disabled={subLoader} onClick={() => subscribeEmail()} className="register-btn">{subLoader ? <i className="fa fa-spin spinner-border mr-1"></i> : ''} Subscribe <Image width={20} height={20} alt='arrow' src="/assets/images/arrow.png" /></button>
								</div>
							</div>
						</div>
						{/* Footer Links End */}
					</div>
					<div className="col-lg-12 wow fadeInUp footer-disclaimer" data-wow-delay="1.2s"><div><span className="text-warning">Disclaimer:</span> Cryptocurrency are subject to highly risky investment ideas, here always made security, market, technical, hack and legal risks. Do it at your own risk and never invest more money you can't afford to lose, the prices fluctuate on market demand and supply, Infliv does not guarantee any returns. Use Infliv's services at your own risk.</div></div>
					<div className="col-lg-12 wow fadeInUp mb-0" data-wow-delay="1.3s">
						{/* Footer Copyright Text Start */}
						<div className="footer-copyright-text">
							<p>Company@ 2024, Infliv Technology Pvt. Ltd. All Rights Reserved.</p>
						</div>
						{/* Footer Copyright Text End */}
					</div>
				</div>
			</div>
		</footer>
	</>
}