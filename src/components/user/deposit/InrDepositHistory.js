
import { useEffect,useContext, useState } from "react"
import { dateconvert, filterdate,getAuth} from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import Link from "next/link";
import { Pagination } from "@/components/includes/Pagination";

const InrDepositHistory = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [dLoader,setdLoader] = useState(true)
    const [depositList,setDepositList] = useState([])
	const [depositLoader,setDepositLoader] = useState(false)
	const [totalPage, setTotalPage] = useState(0);  
	const [status, setStatus] = useState('');  
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
    const getDepositHistory = async(page) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"inr-deposit-list", {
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
		  setDepositLoader(false)
		  setDepositList(response.data?.depositData || [])
		  setTotalPage(response.data.totalPage)
          setdLoader(false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
    
    const handlePageClick = (event) => {
        getDepositHistory(event.selected)
      
    };
    const searchdata = () =>{
        setDepositLoader(true)
        getDepositHistory(0)
    }
    useEffect(()=>{
		if(props.getInrDeplist){
			getDepositHistory(0)
		}
	},[props.getInrDeplist])
    return <>
    {dLoader ? 
				<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
                <div className="row">
                    <div className="col-md-3">
                        <div className="form-group">
                            <label className="mb-1"><strong>Date</strong></label>
                            <div>
                            <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateformat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
                            </div>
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
                        <button className='btn-default btn-highlighted ser-btn' disabled={depositLoader} onClick={()=>searchdata()}><i className={'p-1 '+(depositLoader ? 'fa fa-spin spinner-border mx-1' : 'fa fa-search')}></i> Search</button>
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table display mb-0 cus-tbl  card-table">
                        {depositList.length > 0 ? 
                            <tbody>
                                {depositList.map((d,k)=>{
                                    return <tr key={k}>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Date</div>
                                                <div className="details"><b>{dateconvert(d.date)}</b></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Transaction Id</div>
                                                <div className="details"><span>{d.utr_transactionId}</span></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Amount</div>
                                                <div className="details"><span>₹{d.amount}</span></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Payment Mode</div>
                                                <div className="details"><span>{d.modeOfPayment}</span></div>
                                            </div>
                                        </td>
                                        {/* <td>
                                            <div className="w-maxcontent">
                                                <span>Remark</span>
                                                <div><h5 className="mb-0 pt-1 font-w50  ">{d.remark}</h5></div>
                                            </div>
                                        </td> */}
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">System Remark</div>
                                                <div className="details"><span>{d.systemRemark}</span></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Status</div>
                                                <div className="details"><span className={'text-'+(d.status == 0 ? 'warning' : (d.status == 1 ? 'success' : 'danger'))}>{d.status == 0 ? 'Pending' : (d.status == 1 ? 'Approved' : 'Rejected')}</span></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Transaction On</div>
                                                <div className="details"><b>{d.transactionOn ? dateconvert(d.transactionOn) : '-'}</b></div>
                                            </div>
                                        </td>
                                        
                                </tr>
                                })}
                            </tbody>
                        :''}
                        {depositList.length <= 0 ?
                            <>
                            <tbody>
                                <tr>
                                    <td colSpan={8} className="col-md-12 pb-3 pt-3 text-center">
                                        <img src="/assets/images/nodata.png" className="nodataimg"/>
                                        <p><b className=" ">History Not Found</b></p>
                                    </td>
                                </tr>
                            </tbody></>
                        :''}
                        
                        
                    </table>
                </div>
        {depositList.length > 0 ? 
                   <Pagination
                        handlePageClick={handlePageClick}
                        totalPage={totalPage}
                        pageRangeDisplayed={process.env.PAGELIMIT}
                        />
                :''}</>}
    </>
 }
 export default InrDepositHistory