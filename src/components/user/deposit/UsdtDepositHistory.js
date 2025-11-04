import { useEffect,useContext, useState } from "react"
import { dateconvert, filterdate,getAuth} from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import Link from "next/link";
import { Pagination } from "@/components/includes/Pagination";

const UsdtDepositHistory = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [dLoader,setdLoader] = useState(true)
    const [depositList,setDepositList] = useState([])
	const [depositLoader,setDepositLoader] = useState(false)
	const [totalPage, setTotalPage] = useState(0);  
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
    const getDepositHistory = async(page) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"deposit-history", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			page,
			type:'1',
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
		if(props.getUsdtDeplist){
			getDepositHistory(0)
		}
	},[props.getUsdtDeplist])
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
                                                <div className="heading">Amount</div>
                                                <div className="details"><span>{d.amount} USDT</span></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Address</div>
                                                <div className="details"><Link href={process.env.EXPURL+"address/"+d.address} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.address.substr(0,5)+'.....'+d.address.substr(-5)}</b></Link></div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="w-maxcontent">
                                                <div className="heading">Hash</div>
                                                <div className="details"><Link href={process.env.EXPURL+"tx/"+d.hash} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.hash.substr(0,5)+'.....'+d.hash.substr(-5)}</b></Link></div>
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
                                    <td colSpan={4} className="col-md-12 pb-3 pt-3 text-center">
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
 export default UsdtDepositHistory