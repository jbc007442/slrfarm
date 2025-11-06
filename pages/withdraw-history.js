import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert, filterdate, isValidWalletAddress } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import IfvWithdrawRequest from "@/components/user/withdraw/IfvWithdrawRequest";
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
    useEffect(()=>{
        if(authData?.isSetWithPin){
            setWithPinSt(authData?.isSetWithPin)
        }else{
            setWithPinSt(false)
        }
    },[authData])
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
	  const [walletData,setWalletData] = useState()
	  const getWalletData = async() =>{
        let authTkn = getAuth()
        let response = await fetch(`${process.env.API_URL}get-wallet-data`,{
            method:"POST",
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body: JSON.stringify({
                a:1
            })
          })
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                toast.error(response.message)
            }
        }else{
            
            setPageLoader(false)
            response = await response.json()
            console.log({authData})
            setUserData({username:authData?.username, mobile:response?.data?.userMobile})
            setWalletData({depositPrimaryAdd:response?.data?.depositPrimaryAdd,
                usdtWithFee:response?.data?.usdtWithFee,
                usdtWithRule:response?.data?.usdtWithRule,
                minIfvWithAmt:response?.data?.minIfvWithAmt,
                ifvWithFee:response?.data?.ifvWithFee,
                ifvUsdtPrice:response?.data?.ifvUsdtPrice,
                ifvWithRule:response?.data?.ifvWithRule
            })
            setBankData(response?.data?.bankData)
            setMarketPrice({usdt:response?.data?.askpriceInr,ifv:response?.data?.ifvInrPrice})
            
        }
    }
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
				<div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h4 className="font-w600 title mb-2 me-auto">Withdraw History</h4>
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
								<button className='btn click-btn btn-common ser-btn' disabled={withdrawHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(withdrawHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
							<div className="col-md-3 text-right mb-3">
								<IfvWithdrawRequest withFee = {walletData?.ifvWithFee} ifvUsdtPrice={walletData?.ifvUsdtPrice} ifvWithRule={walletData?.ifvWithRule} refreshWithHis = {()=>searchdata()}/>
 							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12">
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
							{withList.map((d,k)=>{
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
											<div>{d.hash ? <Link href={process.env.EXPURL+"tx/"+d.hash} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.hash.substr(0,5)+'.....'+d.hash.substr(-5)}</b></Link> : '-' }</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Status</span>
											<div><span className={'text-'+(d.status == 0 ? 'warning' : (d.status == 1 ? 'success' : 'danger'))}>{d.status == 0 ? 'Pending' : (d.status == 1 ? 'Approved' : 'Rejected')}</span></div>
										</div>
									</td>
									
							</tr>
							})}
							{withList.length <= 0 ?
								<tr>
									<td colSpan={6} className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">Withdraw History Not Found</b></p>
									</td>
								</tr>
							:''}
							</tbody>
						</table>
					</div>
				</div>
				{withList.length > 0 ? 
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