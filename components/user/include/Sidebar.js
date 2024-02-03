const Sidebar = () =>{
   return  <>
   <div className="deznav">
            <div className="deznav-scroll">
				<div className="main-profile">
					<div className="image-bx">
						<img src="/assets/user/images/Untitled-1.jpg" alt=""/>
						<a href="javascript:void(0);"><i className="fa fa-cog" aria-hidden="true"></i></a>
					</div>
					<h5 className="name"><span className="font-w400">Hello,</span> Marquez</h5>
					<p className="email">marquezzzz@mail.com</p>
				</div>
				<ul className="metismenu" id="menu">
					<li className="nav-label first">Main Menu</li>
                    <li><a className="has-arrow ai-icon" href="javascript:void()" aria-expanded="false">
							<i className="flaticon-144-layout"></i>
							<span className="nav-text">Dashboard</span>
						</a>
                        <ul aria-expanded="false">
							<li><a href="/">Dashboard Light</a></li>
							<li><a href="/">Dashboard Dark</a></li>
							<li><a href="/">Wallet</a></li>
							<li><a href="/">Transactions</a></li>
							<li><a href="/">Coin Details</a></li>
							<li><a href="/">Portofolio</a></li>
							<li><a href="/">Market Capital</a></li>
						</ul>

                    </li>
					<li className="nav-label">Apps</li>
                    <li><a className="has-arrow ai-icon" href="javascript:void()" aria-expanded="false">
						<i className="flaticon-077-menu-1"></i>
							<span className="nav-text">Apps</span>
						</a>
                        <ul aria-expanded="false">
                            <li><a href="/">Profile</a></li>
							<li><a href="/">Post Details</a></li>
							<li><a href="/">Chat<span className="badge badge-xs badge-danger">New</span></a></li>
							<li><a className="has-arrow" href="javascript:void(0);" aria-expanded="false">Project<span className="badge badge-xs badge-danger">New</span></a>
                                <ul aria-expanded="false">
                                    <li><a href="/">Project List</a></li>
                                    <li><a href="/">Project Card</a></li>
                                </ul>
                            </li>
							<li><a className="has-arrow" href="javascript:void(0);" aria-expanded="false">User<span className="badge badge-xs badge-danger">New</span></a>
                                <ul aria-expanded="false">
                                    <li><a href="/">User List</a></li>
                                    <li><a href="/">User Card</a></li>
                                </ul>
                            </li>
							<li><a className="has-arrow" href="javascript:void(0);" aria-expanded="false">Contact<span className="badge badge-xs badge-danger">New</span></a>
                                <ul aria-expanded="false">
                                    <li><a href="/">Contact List</a></li>
                                    <li><a href="/">Contact Card</a></li>
                                </ul>
                            </li>
                            <li><a className="has-arrow" href="javascript:void()" aria-expanded="false">Email</a>
                                <ul aria-expanded="false">
                                    <li><a href="/">Compose</a></li>
                                    <li><a href="/">Inbox</a></li>
                                    <li><a href="/">Read</a></li>
                                </ul>
                            </li>
                            <li><a href="/">Calendar</a></li>
							<li><a className="has-arrow" href="javascript:void()" aria-expanded="false">Shop</a>
                                <ul aria-expanded="false">
                                    <li><a href="/">Product Grid</a></li>
									<li><a href="/">Product List</a></li>
									<li><a href="/">Product Details</a></li>
									<li><a href="/">Order</a></li>
									<li><a href="/">Checkout</a></li>
									<li><a href="/">Invoice</a></li>
									<li><a href="/">Customers</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>
					
                    <li><a className="has-arrow ai-icon" href="javascript:void()" aria-expanded="false">
							<i className="flaticon-061-puzzle"></i>
							<span className="nav-text">Charts</span>
						</a>
                        <ul aria-expanded="false">
                            <li><a href="/">Flot</a></li>
                            <li><a href="/">Morris</a></li>
                            <li><a href="/">Chartjs</a></li>
                            <li><a href="/">Chartist</a></li>
                            <li><a href="/">Sparkline</a></li>
                            <li><a href="/">Peity</a></li>
                        </ul>
                    </li>
                </ul>
			</div>
        </div>
</>
}
export default Sidebar