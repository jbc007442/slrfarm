import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert,dateconverttime, filterdate } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import copy from 'copy-text-to-clipboard';
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import Link from "next/link";
export default function DepositHistory() {
	const {setPageLoader,setIsLogout} = useContext(ContextData)
	const [depositList,setDepositList] = useState([])
	const [depositLoader,setDepositLoader] = useState(false)
	const [page, setPage] = useState(0);  
	const [totalPage, setTotalPage] = useState(0);  
	const [type, setType] = useState(''); 
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
	
	const getDepositHistory = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"deposit-history", {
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
		  setDepositLoader(false)
		  setPageLoader(false)
		  setDepositList(response.data?.depositData || [])
		  setTotalPage(response.data.totalPage)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	  useEffect(()=>{
		getDepositHistory()
	  },[page])
	 
	  const handlePageClick = (event) => {
		setPage(event.selected)
		console.log(event)
	  };
	  const searchdata = () =>{
		setDepositLoader(true)
		if(page > 0){
		  setPage(0)
		}else{
		  getDepositHistory()
		}
	  }
	  const copyAddress = () =>{
        copy(process.env.MOTHER_WALLET)
        toast.success("Address copied")
    }
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
				<div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h4 className="font-w600 title mb-2 me-auto">Deposit History</h4>
				</div>
				<div className="mb-3">
					<p className="mb-1 deposit-warning">
						<span className="text-warning">
							<i className="fa fa-info-circle"></i> If you don't deposit from the <Link href="/profile"><b className="text-warning">whitelisted</b></Link> address to <b>{process.env.MOTHER_WALLET}</b>, the deposit may not be recognized.
						</span>
					</p>
				</div>
				<div className="card">
					<div className="card-header pb-2 d-block border-0">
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
							<div className="col-md-2 mb-3">
								<button className='btn click-btn btn-common ser-btn' disabled={depositLoader} onClick={()=>searchdata()}><i className={'p-1 '+(depositLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
							<div className="col-md-5 mother-wallet">
								<div>
									<span className="badge badge-outline-success">Deposit Address : {process.env.MOTHER_WALLET} <i className="fa fa-copy cursor-pointer pl-3" onClick={()=>copyAddress()}></i></span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12">
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
							{depositList.map((d,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span>Date</span>
											<div className="text-dark"><b>{dateconvert(d.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Token</span>
											<div><h5 className="mb-0 pt-1 font-w50 text-black">{d.type == 0 ? 'IFV' : 'USDT'}</h5></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Amount</span>
											<div><h5 className="mb-0 pt-1 font-w50 text-black">{d.amount} {d.type == 0 ? 'IFV' : 'USDT'}</h5></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Address</span>
											<div><Link href={process.env.EXPURL+"address/"+d.address} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.address.substr(0,5)+'.....'+d.address.substr(-5)}</b></Link></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Hash</span>
											<div><Link href={process.env.EXPURL+"tx/"+d.hash} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.hash.substr(0,5)+'.....'+d.hash.substr(-5)}</b></Link></div>
										</div>
									</td>
									
							</tr>
							})}
							{depositList.length <= 0 ?
								<tr>
									<td colSpan={6} className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">Deposit History Not Found</b></p>
									</td>
								</tr>
							:''}
							</tbody>
						</table>
					</div>
				</div>
				{depositList.length > 0 ? 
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
		</>	 
    )
}