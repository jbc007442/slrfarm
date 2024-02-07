import { useEffect } from "react"
import $ from 'jquery'
export default function Swap() {
    return (
		<>
        <div className="content-body">
			<div className="container-fluid pt-0">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h2 className="font-w600 title mb-2 me-auto ">Transaction History</h2>
				</div>
				<div className="row">
					<div className="col-xl-12">
						<div className="table-responsive table-hover fs-14">
							<table className="table display mb-4 dataTablesCard short-one card-table text-black" id="example6">
								<thead>
									<tr>
										<th></th>
										<th>Transaction ID</th>
										<th>Date</th>
										<th>From</th>
										<th>To</th>
										<th>Coin</th>
										<th>Amount</th>
										<th>Note</th>
										<th>Status</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td className="pr-0">
											<span className="bg-danger ic-icon">
												<svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
													<path d="M7.99954 10.4687L21.1821 23.6513C21.7435 24.2127 22.6537 24.2127 23.2151 23.6513C23.7765 23.0899 23.7765 22.1798 23.2151 21.6184L10.0325 8.43582L13.4612 8.4441L13.4612 8.44409C14.2551 8.44598 14.9002 7.80394 14.9021 7.01004C14.904 6.21593 14.2617 5.57098 13.468 5.56905L13.4668 6.06905L13.468 5.56905L6.55703 5.55234L6.54969 5.55232L6.54737 5.55239C5.75771 5.55578 5.11953 6.19662 5.11616 6.98358L5.1161 6.98585L5.11612 6.99333L5.13282 13.9043L5.13282 13.9043C5.13475 14.6982 5.77979 15.3403 6.57378 15.3384C7.36769 15.3365 8.00975 14.6914 8.00787 13.8975L8.00787 13.8975L7.99954 10.4687Z" fill="white" stroke="white"/>
												</svg>
											</span>
										</td>
										<td>#12415346563475</td>
										<td>2/5/2020 06:24 AM</td>
										<td>Marquezz</td>
										<td>
											<div className="d-flex align-items-center">
												<img src="images/table/Untitled-1.jpg"  className="rounded-circle me-2 width36 height36" alt=""/>
												<span>Samuel</span>
											</div>
										</td>
										<td className="wspace-no">
											<svg className="me-1" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M12.001 0C5.37358 0 0.000976562 5.3726 0.000976562 12C0.000976562 18.6274 5.37358 24 12.001 24C18.6284 24 24.001 18.6274 24.001 12C23.9934 5.37574 18.6252 0.00758581 12.001 0ZM16.2867 18.0001H9.42964C8.95618 18.0001 8.57244 17.6164 8.57244 17.1429C8.57244 17.1024 8.57532 17.0618 8.58107 17.0216L9.22613 12.5054L7.9232 12.8313C7.85519 12.8486 7.78535 12.8572 7.71524 12.8572C7.24178 12.8567 6.85857 12.4727 6.85883 11.9992C6.85935 11.6063 7.12669 11.2642 7.50781 11.1684L9.48771 10.6735L10.2952 5.0213C10.3622 4.55254 10.7964 4.22714 11.2652 4.2941C11.7339 4.36107 12.0593 4.79529 11.9923 5.26404L11.2835 10.2247L14.3646 9.4543C14.8232 9.33737 15.2896 9.61439 15.4062 10.0729C15.5232 10.5315 15.2461 10.9979 14.7876 11.1148C14.785 11.1153 14.7824 11.1161 14.7797 11.1166L11.0214 12.0562L10.4174 16.2857H16.2867C16.7602 16.2857 17.1439 16.6695 17.1439 17.1429C17.1439 17.6161 16.7602 18.0001 16.2867 18.0001Z" fill="#374C98"/>
											</svg>
											<span className="text-black">Bitcoin</span>
										</td>
										<td>
											<span className="text-black font-w600">+$5,553</span>
										</td>
										<td>
											<p className="mb-0 wspace-no">Lorem ipsum dol..<a href="javascript:void(0);" className="text-secondary">More</a></p>
										</td>
										<td>
											<a href="javascript:void(0);" className="btn-link text-danger float-right">CANCELED</a>
										</td>
									</tr>
								</tbody>
							</table>
						</div>	
					</div>
				</div>
			</div>
		</div></>	 
    )
}