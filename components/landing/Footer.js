import { checkEmail } from "@/utils/comman"
import { useState } from "react"
import toast, { Toaster } from "react-hot-toast"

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
        <section className="footer-area">
		<div className="footer-top-wrapper section-padding">
			<div className="container">
				<div className="row">
					<div className="col-lg-4 col-md-6">
						<div className="footer-about">	
							<a className="footer-logo" href="#">
								<img src="/assets/logo/logo.png" className="white-logo" alt="logo"/>
							</a>
							<p>Infliv is India's most secure peer liquid crypto exchange with satisfied customers buy-sell USDT at the best prices, also users can contribute to the liquidity pool to earn rewards.</p>
							<ul className="footer-social-icon">
							<li><a target="_blank" href="https://t.me/inflivexchange"><i className="fa fa-telegram"></i></a>
								</li>
								<li><a target="_blank" href="https://www.facebook.com/profile.php?id=61560458518242"><i className="fa fa-facebook-f"></i></a>
								</li>
								<li><a target="_blank" href="https://www.youtube.com/@InflivExchange"><i className="fa fa-youtube"></i></a>
								</li>
								<li><a target="_blank" href="https://x.com/inflivexchange"><i className="fa fa-twitter"></i></a>
								</li>
								
								
							</ul>
						</div>
					</div>
					<div className="col-lg-3 offset-lg-1 col-md-6">
						<div className="footer-list">
							<h5 className="title">Company</h5>
							<ul>
								<li><a href="#">Blog</a></li>
								<li><a target="_blank" href={"/assets/terms-condition.pdf"}>Term Of Use</a></li>
								<li><a target="_blank" href={"/assets/privacy-policy.pdf"}>Privacy Policy</a></li>
								<li><a target="_blank" href={"/assets/kyc-condition.pdf"}>KYC & PMLA Policy</a></li>
							</ul>
						</div>
					</div>
					<div className="col-lg-4 col-md-6">
						<div className="footer-list">
							<h5 className="title">Contact Us</h5>
							<ul className="footer-contact-info">
								<li><i className="fa fa-envelope-o"></i> <a href="mailto:care@infliv.in">care@infliv.in</a></li>
								<li><i className="fa fa-home"></i> 8/8, 2nd Floor, Dakshin Gangotri, Supela, Bhilai, Chhattisgarh 490023, INDIA</li>
							</ul>
							<div className="newsletter-box">
									<div className="input-box">
										<input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email Address"/>
										<button className="submit-btn" disabled={subLoader} onClick={()=>subscribeEmail()}>{subLoader ? <i className="fa fa-spin spinner-border mr-1"></i> : ''} Subscribe</button>
									</div>
								
							</div>
						</div>
					</div>
					<div className="col-md-12 mt-4">
						<p className="text-white-50">
						<span className="text-warning">Disclaimer:</span> Cryptocurrency are subject to highly risky investment ideas, here always made security, market, technical, hack and legal risks. Do it at your own risk and never invest more money you can't afford to lose, the prices fluctuate on market demand and supply, Infliv does not guarantee any returns. Use Infliv's services at your own risk.
						</p>
					</div>
				</div>
			</div>
		</div>
		<div className="container">
			<div className="footer-bottom-wrapper">
				<div className="row">
					<div className="col-md-12">
						<div className="footer-content text-center">
							<div className="footer-copyright-text">
								<p>Company@ 2024, Infliv Technology Pvt. Ltd. All Rights Reserved.</p>
								<p className="monoepo">CIN: U62099CT2024PTC015961 | GSTIN: 22AAHCI5739A1ZX</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div className="skew-bg"></div>
	</section>
	<div className="back-to-top active">
		<i className="fa fa-caret-up"></i>
		<i className="fa fa-caret-up"></i>
	</div>
    </>
 }