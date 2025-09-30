'use client'
import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert, filterdate, isValidWalletAddress } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import WithdrawRequest from "@/components/user/withdraw/IfvWithdrawRequest";
import Link from "next/link";
export default function WithdrawHistory() {
	const {setPageLoader,setIsLogout,authData} = useContext(ContextData)
	const [withList,setWithList] = useState([])
	const [withdrawHisLoader,setWithdrawHisLoader] = useState(false)
	const [withPinSt,setWithPinSt] = useState(false)
	const [page, setPage] = useState(0);  
	const [totalPage, setTotalPage] = useState(0);  
	const [type, setType] = useState(''); 
	const [status, setStatus] = useState(''); 
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
	
	const getWithdrawHistory = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"withdraw-history", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			page,
			type,
			status,
			sdate:filterdate(dateRange[0],0),
			edate:filterdate(dateRange[1],1),
			limit:process.env.PAGELIMIT
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setWithdrawHisLoader(false)
		  setPageLoader(false)
		  setWithList(response.data.withdrawData)
		  setWithPinSt(response.isWithPinSet)
		  setTotalPage(response.data.totalPage)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	  useEffect(()=>{
		getWithdrawHistory()
	  },[page])
	 
	  const handlePageClick = (event) => {
		setPage(event.selected)
	  };
	  const searchdata = () =>{
			setWithdrawHisLoader(true)
			if(page > 0){
			   setPage(0)
			}else{
			   getWithdrawHistory()
			}
	  }
    return (
		<>
		<Toaster position="top-right"/>
        <div className='mainPage'>
			<div className="container">
				<div className="card">
					<div className="row">
						<div className="col-lg-12">
							<div className="section-title section-title-center">
							<h3 className="wow fadeInUp text-grediant"  data-wow-delay="0.2s">Withdraw History</h3>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-3">
							<div className="form-group">
								<label className="mb-1"><strong>Date</strong></label>
								<div>
								<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
								</div>
							</div>
						</div>
						<div className="col-md-2">
							<div className="form-group">
								<label className="mb-1"><strong>Token</strong></label>
								<select className='form-control' value={type} onChange={(e)=>setType(e.target.value)}>
									<option value="">All</option>
									<option value="0">IFV</option>
									<option value="1">USDT</option>
								</select>
							</div>
						</div>
						<div className="col-md-2">
							<div className="form-group">
								<label className="mb-1"><strong>Status</strong></label>
								<select className='form-control' value={status} onChange={(e)=>setStatus(e.target.value)}>
									<option value="">All</option>
									<option value="0">Pending</option>
									<option value="1">Approved</option>
									<option value="2">Rejected</option>
								</select>
							</div>
						</div>
						<div className="col-md-2 mb-3">
							<button className='btn-default btn-highlighted ser-btn' disabled={withdrawHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(withdrawHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
						</div>
						<div className="col-md-3 text-right mb-3 mt-3">
							<WithdrawRequest isWithPinSet={withPinSt} refreshWithHis = {()=>searchdata()}/>
						</div>
					</div>
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
							{withList.map((d,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span>Date</span>
											<div className="tblrowdate"><b>{dateconvert(d.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Token</span>
											<div className=" pt-1 "><span className=" text-primary"><b>{d.type == 0 ? 'IFV' : 'USDT'}</b></span></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Amount</span>
											<div><h5 className=" pt-1 tblamount">{d.amount} {d.type == 0 ? 'IFV' : 'USDT'}</h5></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Address</span>
											<div className="pt-1"><Link href={process.env.EXPURL+"address/"+d.address} className=" text-primary" target="_blank"><b>{d.address.substr(0,5)+'.....'+d.address.substr(-5)}</b></Link></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Hash</span>
											<div  className="pt-1">{d.hash ? <Link href={process.env.EXPURL+"tx/"+d.hash} className="text-primary" target="_blank"><b>{d.hash.substr(0,5)+'.....'+d.hash.substr(-5)}</b></Link> : '-' }</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Status</span>
											<div className="pt-1"><span className={'text-'+(d.status == 0 ? 'warning' : (d.status == 1 ? 'success' : 'danger'))}>{d.status == 0 ? 'Pending' : (d.status == 1 ? 'Approved' : 'Rejected')}</span></div>
										</div>
									</td>
									
							</tr>
							})}
							{withList.length <= 0 ?
								<tr>
									<td colSpan={6} className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/images/nodata.png" className="nodataimg"/>
										<p><b>Withdraw History Not Found</b></p>
									</td>
								</tr>
							:''}
							</tbody>
						</table>
					</div>
				</div>
				{withList.length > 0 ? 
						<div className="col-xl-12 page-pagination">
							<ReactPaginate
								breakLabel="..."
								nextLabel=">"
								onPageChange={handlePageClick}
								pageRangeDisplayed={process.env.PAGELIMIT}
								pageCount={totalPage}
								previousLabel="<"
								renderOnZeroPageCount={null}
								activeClassName="active"
								containerClassName="pagination "
								/>
						</div>:''}
				
			</div>
		</div>
		</>	 
    )
}