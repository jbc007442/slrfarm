import { useContext, useEffect, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, dateconvert, filterdate, toFloat } from "@/utils/comman"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import Modal from 'react-bootstrap/Modal';
export default function Trade() {
	const {setPageLoader,setIsLogout} = useContext(ContextData)
	const swapTypes = ['INR-USDT','USDT-INR']
	const [swapListLoader,setSwapListLoader] = useState(true)
	const [showMdl,setShowMdl] = useState(false)
	const [orderDetails,setOrderDetails] = useState({})
	// Swap history

	const [swapList,setSwapList] = useState([])
	const [swapHisLoader,setSwapHisLoader] = useState(false)
	const [totalPage, setTotalPage] = useState(0);  
	const [type, setType] = useState(''); 
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
	
	 const getSwapHistory = async(page) =>{
		setSwapListLoader(true)
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-swaplist", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			page,
			type,
			sdate:filterdate(dateRange[0],0),
			edate:filterdate(dateRange[1],1),
			limit:process.env.PAGELIMIT
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setPageLoader(false)
		  setSwapHisLoader(false)
		  setSwapList(response.data.swapData)
		  setTotalPage(response.data.totalPage)
		  setSwapListLoader(false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	 
	  const handlePageClick = (event) => {
		getSwapHistory(event.selected)
	  };
	  const searchdata = () =>{
		setSwapHisLoader(true)
		getSwapHistory(0)
	  }
    useEffect(()=>{
		getSwapHistory(0)
	},[])

	
	const handleOrderModel = (t,k=-1) =>{
		setOrderDetails(t && k != -1 ? swapList[k] : {})
		setShowMdl(t)
	}
    return (
		<>
        <div className="content-body">
			<div className="container-fluid">
				<div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h4 className="font-w600 title mb-2 me-auto">My Trade History</h4>
				</div>
				<div className="card">
					<div className="card-header pb-2 d-block border-0">
						<div className="row">
							<div className="col-md-5 col-sm-5 col-xl-3">
								<div className="form-group">
									<label className="mb-1"><strong>Date</strong></label>
									<div>
									<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
									</div>
								</div>
							</div>
							<div className="col-md-3 col-sm-4 col-xl-2">
							<div className="form-group">
									<label className="mb-1"><strong>Type</strong></label>
									<select className='form-control' value={type} onChange={(e)=>setType(e.target.value)}>
									<option value="">All</option>
									{swapTypes.map((s,k)=>{
										return <option value={s}>{s.toUpperCase()}</option>
									})}
									
									</select>
								</div>
							</div>
							<div className="col-md-2 col-md-3 col-sm-3 col-xl-2 mb-3">
								<button className='btn click-btn btn-common ser-btn' disabled={swapHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(swapHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12">
				    {swapListLoader ? 
					<div className="preDataLoader h-300"><i class="fa fa-spin spinner-border"></i></div>
						: 
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
							{swapList.map((s,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span>Date</span>
											<div className="text-dark"><b>{dateconvert(s.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Swap For</span>
											<div className={s.sellTicker == 'INR' ? 'text-success' : 'text-danger'}><b>{s.sellTicker == 'INR' ? 'Buy' : 'Sell'}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Amount (USDT)</span>
											<div className="d-flex align-items-center">
												<div className="project-media">
													<img src={"/assets/user/images/USDT.png"} className="w-25px h-25px" alt=""/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.sellTicker == 'INR' ? s.buyAmount : s.sellAmount} USDT</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Price (INR)</span>
											<div className="d-flex align-items-center">
												<div className="project-media">
													<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.inrPrice} INR</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Trade Total</span>
											<div className="d-flex align-items-center">
												<div className="project-media">
													<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.sellTicker == 'INR' ? parseFloat(s.sellAmount) : toFloat(parseFloat(s.buyAmount) + parseFloat(s.fee) + parseFloat(s.gst) + parseFloat(s.tds))} INR</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="text-right w-maxcontent">
										<button className="btn btn-sm btn-dark" onClick={()=>handleOrderModel(true,k)}><i className="fa fa-list me-1"></i> Order Details</button>
										<a download={true} href={"/invoices/swap/"+s.invoiceUrl} className="ml-11"><span className="btn btn-sm light btn-info"><i className="fa fa-download"></i></span></a>	

										</div>
									</td>
							</tr>
							})}
							{swapList.length <= 0 ?
								<tr>
									<td colSpan={6} className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">Trade History Not Found</b></p>
									</td>
								</tr>
							:''}
							</tbody>
						</table>
					</div>
                    }
				</div>
				{swapList.length > 0 ? 
						<div className="col-xl-12">
							<ReactPaginate
								breakLabel="..."
								nextLabel=">"
								onPageChange={handlePageClick}
								pageRangeDisplayed={process.env.PAGELIMIT}
								pageCount={totalPage}
								previousLabel="<"
								renderOnZeroPageCount={null}
								containerClassName="float-end pagination pagination-sm pagination-gutter pagination-primary"
								pageClassName="page-item"
								pageLinkClassName="page-link"
								previousLinkClassName="page-link"
								nextLinkClassName="page-link"
								activeClassName="active"
								previousClassName="page-item page-indicator"
								nextClassName="page-item page-indicator"
								/>
						</div>:''}
				
			</div>
		</div>
		<Modal show={showMdl} centered onHide={()=>handleOrderModel(false)}>
			<Modal.Header closeButton>
                 <h5>Order Details</h5>
			</Modal.Header>
			<Modal.Body>
				<div className="col-md-12">
					<table className="table orderdetail">
					    <tr className={"badge-"+(orderDetails.sellTicker == 'INR' ? 'success' : 'danger')+" light"}>
							<th>{orderDetails.pair}</th>
							<td className="text-end">{orderDetails.sellTicker == 'INR' ? 'Buy' : 'Sell'}</td>
						</tr>
						<tr>
							<th>Placed On</th>
							<td className="text-end">{dateconvert(orderDetails.date)}</td>
						</tr>
						<tr>
							<th>Swap Amount</th>
							<td className="text-end">{orderDetails.sellTicker == 'INR' ? orderDetails.buyAmount : orderDetails.sellAmount} {orderDetails.sellTicker == 'INR' ? orderDetails.buyTicker : orderDetails.sellTicker}</td>
						</tr>
						<tr>
							<th>Price</th>
							<td className="text-end">₹{orderDetails.inrPrice}</td>
						</tr>
						<tr>
							<th>Trade Total</th>
							<td className="text-end font-w900">₹{orderDetails.sellTicker == 'INR' ? orderDetails.sellAmount : toFloat(parseFloat(orderDetails.buyAmount) + parseFloat(orderDetails.fee) + parseFloat(orderDetails.gst) + parseFloat(orderDetails.tds))}</td>
						</tr>
					</table>
					<hr/>
					<table className="table orderdetail mb-0">
						<tr>
							<th>Fee</th>
							<td className="text-end">₹{orderDetails.fee}</td>
						</tr>
						<tr>
							<th>GST</th>
							<td className="text-end">₹{orderDetails.gst}</td>
						</tr>
						{orderDetails.tds ?
						<tr>
							<th>TDS</th>
							<td  className="text-end">₹{orderDetails.tds}</td>
						</tr>:''}
					</table>
			   </div>
			   
			</Modal.Body>
        </Modal>
		</>	 
    )
}