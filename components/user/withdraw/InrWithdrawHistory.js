
import { useEffect,useContext, useState } from "react"
import { dateconvert, filterdate,getAuth} from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import Link from "next/link";

const InrWithdrawHistory = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [dLoader,setdLoader] = useState(true)
    const [withList,setWithList] = useState([])
	const [withdrawHisLoader,setWithdrawHisLoader] = useState(false)
	const [withPinSt,setWithPinSt] = useState(false)
	const [totalPage, setTotalPage] = useState(0);  
	const [status, setStatus] = useState(''); 
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]); 
    const getWithdrawHistory = async(page) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"inr-withdraw-list", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			page,
			status,
			sdate:filterdate(dateRange[0],0),
			edate:filterdate(dateRange[1],1),
			limit:process.env.PAGELIMIT
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setWithdrawHisLoader(false)
		  setdLoader(false)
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
    
    const handlePageClick = (event) => {
        getWithdrawHistory(event.selected)
        console.log(event)
    };
    const searchdata = () =>{
        setWithdrawHisLoader(true)
        getWithdrawHistory(0)
    }
    useEffect(()=>{
		if(props.getInrWithlist){
			getWithdrawHistory(0)
		}
	},[props.getInrWithlist])
    return <>
    {dLoader ? 
				<div className="preDataLoader h-300"><i class="fa fa-spin spinner-border"></i></div>
				:<>
                <div className="row">
                    <div className="col-md-5 col-sm-5 col-xl-3">
                        <div className="form-group">
                            <label className="mb-1"><strong>Date</strong></label>
                            <div>
                            <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 col-sm-4 col-xl-2">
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
                    <div className="col-md-2 col-md-3 col-sm-3 col-xl-2 mb-3">
                        <button className='btn click-btn btn-common ser-btn' disabled={withdrawHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(withdrawHisLoader ? 'fa fa-spin spinner-border mx-1' : 'fa fa-search')}></i> Search</button>
                    </div>
				</div>
                <div className="earbox">
                    <div className="table-responsive">
                        <table className="table display mb-0 cus-tbl  card-table">
                            {withList.length > 0 ? 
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
											<span>Amount</span>
											<div><h5 className="mb-0 pt-1 font-w50 text-black">₹{d.amount}</h5></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Fees</span>
											<div><h5 className="mb-0 pt-1 font-w50 text-black">₹{d.fees}</h5></div>
										</div>
									</td>
                                    <td>
										<div className="w-maxcontent">
											<span>Total Amount</span>
											<div><h5 className="mb-0 pt-1 font-w50 text-black">₹{d.amountWithFee}</h5></div>
										</div>
									</td>
									<td>
                                        <div className="w-maxcontent">
                                            <span>Remark</span>
                                            <div><h5 className="mb-0 pt-1 font-w50 text-black">{d.remark}</h5></div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="w-maxcontent">
                                            <span>System Remark</span>
                                            <div><h5 className="mb-0 pt-1 font-w50 text-black">{d.systemRemark}</h5></div>
                                        </div>
                                    </td>
									<td>
										<div className="w-maxcontent">
											<span>Status</span>
											<div><span className={'text-'+(d.status == 0 ? 'warning' : (d.status == 1 ? 'success' : 'danger'))}>{d.status == 0 ? 'Pending' : (d.status == 1 ? 'Approved' : 'Rejected')}</span></div>
										</div>
									</td>
                                    <td className="text-right">
                                    {d.invoiceUrl ?
                                    <a download={true} href={"/invoices/withdraw/"+d.invoiceUrl}><span className="badge light badge-info"><i className="fa fa-download"></i></span></a>	
                                    :''}
                                </td>
									
							</tr>
							})}
                                </tbody>
                            :''}
                            {withList.length <= 0 ?
                                <><thead>
                                    <tr className="text-center">
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Fees</th>
                                        <th>Total Amount</th>
                                        <th>Remark</th>
                                        <th>System Remark</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colSpan={7} className="col-md-12 pb-3 pt-3 text-center">
                                            <img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
                                            <p><b className="text-black">History Not Found</b></p>
                                        </td>
                                    </tr>
                                </tbody></>
                            :''}
                            
                            
                        </table>
                    </div>
                </div>
        {withList.length > 0 ? 
                    <ReactPaginate
                        breakLabel="..."
                        nextLabel=">"
                        onPageChange={handlePageClick}
                        pageRangeDisplayed={process.env.PAGELIMIT}
                        pageCount={totalPage}
                        previousLabel="<"
                        renderOnZeroPageCount={null}
                        containerClassName="float-end mt-4 pagination pagination-sm pagination-gutter pagination-primary"
                        pageClassName="page-item"
                        pageLinkClassName="page-link"
                        previousLinkClassName="page-link"
                        nextLinkClassName="page-link"
                        activeClassName="active"
                        previousClassName="page-item page-indicator"
                        nextClassName="page-item page-indicator"
                        />
                :''}</>}
    </>
 }
 export default InrWithdrawHistory