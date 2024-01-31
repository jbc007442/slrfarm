const Footer = () =>{
    return <>
        <section className="footer-area">
		<div className="footer-top-wrapper section-padding">
			<div className="container">
				<div className="row">
					<div className="col-lg-4 col-md-6">
						<div className="footer-about">	
							<a className="footer-logo" href="https://barakahit.net/html/currency/index.html#">
								<img src="/assets/logo/logo.png" className="white-logo" alt="logo"/>
							</a>
							<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
							<ul className="footer-social-icon">
								<li><a href="https://barakahit.net/html/currency/index.html#"><i className="fa fa-facebook-f"></i></a>
								</li>
								<li><a href="https://barakahit.net/html/currency/index.html#"><i className="fa fa-twitter"></i></a>
								</li>
								<li><a href="https://barakahit.net/html/currency/index.html#"><i className="fa fa-linkedin"></i></a>
								</li>
								<li><a href="https://barakahit.net/html/currency/index.html#"><i className="fa fa-youtube"></i></a>
								</li>
							</ul>
						</div>
					</div>
					<div className="col-lg-3 offset-lg-1 col-md-6">
						<div className="footer-list">
							<h5 className="title">Support</h5>
							<ul>
								<li><a href="https://barakahit.net/html/currency/index.html#">Contact Us</a></li>
								<li><a href="https://barakahit.net/html/currency/index.html#">Support Info</a></li>
								<li><a href="https://barakahit.net/html/currency/index.html#">Privacy Policy</a></li>
								<li><a href="https://barakahit.net/html/currency/index.html#">Terms of Service</a></li>
							</ul>
						</div>
					</div>
					<div className="col-lg-4 col-md-6">
						<div className="footer-list">
							<h5 className="title">Contact Us</h5>
							<ul className="footer-contact-info">
								<li><i className="fa fa-phone"></i> +707 555 111 703</li>
								<li><i className="fa fa-envelope-o"></i> <a href="mailto:contact@example.com">contact@example.com</a></li>
								<li><i className="fa fa-home"></i> 25 Leroy Pl Newburgh, New York</li>
							</ul>
							<div className="newsletter-box">
								<form action="https://barakahit.net/html/currency/index.html#">
									<div className="input-box">
										<input type="text" placeholder="Email Address"/>
										<button type="submit" className="submit-btn">Subscribe</button>
									</div>
								</form>
							</div>
						</div>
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
								<p>Currency © 2022 - Designed by Barakah Themes.</p>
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
 export default Footer