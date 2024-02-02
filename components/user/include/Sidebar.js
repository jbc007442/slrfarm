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
							<li><a href="index.html">Dashboard Light</a></li>
							<li><a href="index-2.html">Dashboard Dark</a></li>
							<li><a href="my-wallets.html">Wallet</a></li>
							<li><a href="tranasactions.html">Transactions</a></li>
							<li><a href="coin-details.html">Coin Details</a></li>
							<li><a href="portofolio.html">Portofolio</a></li>
							<li><a href="market-capital.html">Market Capital</a></li>
						</ul>

                    </li>
					<li className="nav-label">Apps</li>
                    <li><a className="has-arrow ai-icon" href="javascript:void()" aria-expanded="false">
						<i className="flaticon-077-menu-1"></i>
							<span className="nav-text">Apps</span>
						</a>
                        <ul aria-expanded="false">
                            <li><a href="app-profile.html">Profile</a></li>
							<li><a href="post-details.html">Post Details</a></li>
							<li><a href="page-chat.html">Chat<span className="badge badge-xs badge-danger">New</span></a></li>
							<li><a className="has-arrow" href="javascript:void(0);" aria-expanded="false">Project<span className="badge badge-xs badge-danger">New</span></a>
                                <ul aria-expanded="false">
                                    <li><a href="project-list.html">Project List</a></li>
                                    <li><a href="project-card.html">Project Card</a></li>
                                </ul>
                            </li>
							<li><a className="has-arrow" href="javascript:void(0);" aria-expanded="false">User<span className="badge badge-xs badge-danger">New</span></a>
                                <ul aria-expanded="false">
                                    <li><a href="user-list-datatable.html">User List</a></li>
                                    <li><a href="user-list-column.html">User Card</a></li>
                                </ul>
                            </li>
							<li><a className="has-arrow" href="javascript:void(0);" aria-expanded="false">Contact<span className="badge badge-xs badge-danger">New</span></a>
                                <ul aria-expanded="false">
                                    <li><a href="contact-list.html">Contact List</a></li>
                                    <li><a href="contact-card.html">Contact Card</a></li>
                                </ul>
                            </li>
                            <li><a className="has-arrow" href="javascript:void()" aria-expanded="false">Email</a>
                                <ul aria-expanded="false">
                                    <li><a href="email-compose.html">Compose</a></li>
                                    <li><a href="email-inbox.html">Inbox</a></li>
                                    <li><a href="email-read.html">Read</a></li>
                                </ul>
                            </li>
                            <li><a href="app-calender.html">Calendar</a></li>
							<li><a className="has-arrow" href="javascript:void()" aria-expanded="false">Shop</a>
                                <ul aria-expanded="false">
                                    <li><a href="ecom-product-grid.html">Product Grid</a></li>
									<li><a href="ecom-product-list.html">Product List</a></li>
									<li><a href="ecom-product-detail.html">Product Details</a></li>
									<li><a href="ecom-product-order.html">Order</a></li>
									<li><a href="ecom-checkout.html">Checkout</a></li>
									<li><a href="ecom-invoice.html">Invoice</a></li>
									<li><a href="ecom-customers.html">Customers</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>
					
                    <li><a className="has-arrow ai-icon" href="javascript:void()" aria-expanded="false">
							<i className="flaticon-061-puzzle"></i>
							<span className="nav-text">Charts</span>
						</a>
                        <ul aria-expanded="false">
                            <li><a href="chart-flot.html">Flot</a></li>
                            <li><a href="chart-morris.html">Morris</a></li>
                            <li><a href="chart-chartjs.html">Chartjs</a></li>
                            <li><a href="chart-chartist.html">Chartist</a></li>
                            <li><a href="chart-sparkline.html">Sparkline</a></li>
                            <li><a href="chart-peity.html">Peity</a></li>
                        </ul>
                    </li>
                </ul>
			</div>
        </div>
</>
}
export default Sidebar