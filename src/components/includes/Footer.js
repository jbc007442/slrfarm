'use client'
import { checkEmail } from "@/utils/comman"
import { useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import Image from 'next/image';
import Link from "next/link";
export default function Footer(){
	const [email,setEmail] = useState('')
	const [subLoader,setSubLoader] = useState(false)
	const subscribeEmail = async() =>{
        if(subLoader){return false}
		if(!email || email == ''){
			toast.error("Enter Email")
           return false
		}
		if(!checkEmail(email)){
			toast.error("Invalid Email")
			return false
		}
		setSubLoader(true)
		let response = await fetch(process.env.API_URL+"subscribe-email", {
			method: 'POST',
			headers:{'content-type': 'application/json'},
			body:JSON.stringify({
				email:email
			})
		});
		if(response.status == 200){
			setSubLoader(false)
			response = await response.json()
			setEmail('')
			toast.success("Your email has been subscribe successfully")
		}else{
			setSubLoader(false)
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				toast.error(response.message)
			}
		}
	}
    return <>
	    <Toaster/>
		<footer className="main-footer">
		<div className="container">
			<div className="row">
				<div className="col-lg-4 col-md-4 wow fadeInUp" data-wow-delay="0.8s">
					<div className="about-footer">
						<div className="footer-logo">
							<Image src="/assets/images/logo/logo.png" alt="Footer Logo" width={150} height={50} /> {/* Adjust width/height as needed */}
						</div>
						<p className="mt-2">Infliv is India&apos;s most secure peer liquid crypto exchange with satisfied customers buy-sell USDT at the best prices, also users can contribute to the liquidity pool to earn rewards.</p>
					</div>
				</div>

				<div className="col-lg-3 col-md-8 wow fadeInUp offset-lg-1 " data-wow-delay="0.9s">
					<div>

					{/* Footer Links Start */}
					<div className="footer-links">
						<h3 className="wow fadeInUp" data-wow-delay="1.3s">Company</h3>
						<ul className="list-inline">
							<li><img alt="tick" loading="lazy" width="20" height="20" decoding="async" data-nimg="1" className="img-fluid"  src="/assets/images/landing/tick.svg"/> <Link href="/assets/terms-condition.pdf" target="_blank">Term Of Use</Link></li>
							<li><img alt="tick" loading="lazy" width="20" height="20" decoding="async" data-nimg="1" className="img-fluid"  src="/assets/images/landing/tick.svg"/> <Link href="/assets/privacy-policy.pdf" target="_blank">Privacy Policy</Link></li>
							<li><img alt="tick" loading="lazy" width="20" height="20" decoding="async" data-nimg="1" className="img-fluid"  src="/assets/images/landing/tick.svg"/> <Link href="/assets/kyc-condition.pdf" target="_blank">KYC Condition</Link></li>

						</ul>
					</div>
					{/* Footer Links End */}
					</div>
				</div>

				<div className="col-lg-4 wow fadeInUp" data-wow-delay="1.5s">
					{/* Footer Links Start */}
					<div className="footer-links">
						<h3 className="wow fadeInUp" data-wow-delay="1.3s">Our Location</h3>
						<p className="wow fadeInUp" data-wow-delay="1.4s">
						 8/8, 2nd Floor, Dakshin Gangotri, Supela, Bhilai, Chhattisgarh 490023, INDIA
						</p>
					</div>
					<div className="footer-links footer-privacy-policy mt-4">
					<h3 className="wow fadeInUp" data-wow-delay="1.6s">Subscribe Newsletter&apos;s</h3>
					{/* Footer Newsletter Form Start */}
					<div className="footer-newsletter-form">
						<div className="form-group">
							<input
							value={email}
							onChange={(e)=>setEmail(e.target.value)}
							type="email"
							name="mail"
							className="form-control"
							id="mail"
							placeholder="Enter your email"
							required
							/>
							<button onClick={()=>subscribeEmail()} className="newsletter-btn wow fadeInUp" data-wow-delay="1.8s">
							subscribe<i className="fa-regular fa-paper-plane"></i>
							</button>
						</div>
					</div>
					{/* Footer Newsletter Form End */}
					</div>
					{/* Footer Links End */}
				</div>
				<div className="col-lg-12 wow fadeInUp mt-3" data-wow-delay="1.6s"><div><span className="text-warning">Disclaimer:</span> Cryptocurrency are subject to highly risky investment ideas, here always made security, market, technical, hack and legal risks.
					 Do it at your own risk and never invest more money you can&apos;t afford to lose, the prices fluctuate on market demand and supply, Infliv does not guarantee any returns.
					  Use Infliv&apos;s services at your own risk.</div></div>
				<div className="col-lg-12 wow fadeInUp" data-wow-delay="1.7s">
					{/* Footer Copyright Text Start */}
					<div className="footer-copyright-text">
					<p>Company@ {new Date().getFullYear()}, Infliv Technology Pvt. Ltd. All Rights Reserved.</p>
					<p>CIN: U62099CT2024PTC015961 | GSTIN: 22AAHCI5739A1ZX</p>
					</div>
					{/* Footer Copyright Text End */}
				</div>
			</div>
		</div>
		</footer>
    </>
 }